"use client";

import { useState, useRef, useEffect } from "react";

export default function AmbientSoundtrack() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const filterNodeRef = useRef<BiquadFilterNode | null>(null);
  const intervalRef = useRef<any>(null);

  // Initialize and run Web Audio API wave simulator
  const startAudio = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      // 1. Generate brown noise (sounds deep like water/wind)
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0.0;
      
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        // Brown noise filter formula
        output[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = output[i];
        output[i] *= 3.5; // boost volume slightly before filtering
      }

      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = noiseBuffer;
      noiseSource.loop = true;

      // 2. Lowpass filter to emulate deep water swell
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 350;
      filterNodeRef.current = filter;

      // 3. Gain node for volume modulation (the waves swelling)
      const gainNode = ctx.createGain();
      gainNode.gain.value = 0.05;
      gainNodeRef.current = gainNode;

      // Connections: Source -> Filter -> Gain -> Destination
      noiseSource.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      // Start play
      noiseSource.start(0);

      // 4. Modulate waves amplitude and cutoff frequency periodically
      let time = 0;
      intervalRef.current = setInterval(() => {
        time += 0.1;
        const waveValue = (Math.sin(time * 0.4) + 1) / 2; // 0 to 1 cycle
        
        // Modulate volume between 0.02 and 0.15
        if (gainNodeRef.current && ctx.state !== "suspended") {
          gainNodeRef.current.gain.setTargetAtTime(
            0.02 + waveValue * 0.1,
            ctx.currentTime,
            0.5
          );
        }
        
        // Modulate filter cutoff between 180Hz and 400Hz
        if (filterNodeRef.current && ctx.state !== "suspended") {
          filterNodeRef.current.frequency.setTargetAtTime(
            180 + waveValue * 220,
            ctx.currentTime,
            0.8
          );
        }
      }, 100);

      setIsPlaying(true);
    } catch (err) {
      console.error("Failed to initialize Web Audio API:", err);
    }
  };

  const toggleSound = () => {
    if (!audioCtxRef.current) {
      startAudio();
      return;
    }

    if (isPlaying) {
      audioCtxRef.current.suspend();
      setIsPlaying(false);
    } else {
      audioCtxRef.current.resume();
      setIsPlaying(true);
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close();
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={toggleSound}
        className={`flex items-center gap-2.5 px-4 py-3 rounded-full border backdrop-blur-xl shadow-xl transition-all duration-500 cursor-pointer ${
          isPlaying
            ? "bg-amber-500/20 border-amber-400 text-amber-300 font-medium tracking-wide scale-105"
            : "bg-stone-900/60 border-stone-800 text-stone-400 hover:text-stone-200"
        }`}
        title="Toggle Ambient Waves soundtrack"
      >
        <span className="relative flex h-3 w-3 items-center justify-center">
          {isPlaying && (
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
          )}
          <span className={`relative inline-flex rounded-full h-2 w-2 ${isPlaying ? "bg-amber-400" : "bg-stone-500"}`}></span>
        </span>
        <span className="text-[11px] uppercase tracking-widest font-sans font-semibold">
          {isPlaying ? "Ambient Waves: On" : "Play Ambient Sound"}
        </span>
        <span className="text-xs">{isPlaying ? "🔊" : "🔈"}</span>
      </button>
    </div>
  );
}
