"use client";

import { useRouter } from "next/navigation";

interface LanguageSelectorProps {
  currentLang: string;
  languages: { code: string; name: string }[];
}

export default function LanguageSelector({ currentLang, languages }: LanguageSelectorProps) {
  const router = useRouter();

  // A curated list of popular languages to show as fallback,
  // but we prefer the live API list.
  const popularCodes = ["en", "fr", "es", "de", "it", "ja", "zh", "ar", "pt", "ru"];
  const displayLanguages = languages.length > 0 
    ? languages.filter(l => popularCodes.includes(l.code) || l.code === currentLang)
    : [
        { code: "en", name: "English" },
        { code: "fr", name: "French" },
        { code: "es", name: "Spanish" },
        { code: "de", name: "German" },
        { code: "it", name: "Italian" },
        { code: "ja", name: "Japanese" },
        { code: "zh", name: "Chinese" },
        { code: "ar", name: "Arabic" },
      ];

  const handleChange = (code: string) => {
    if (code === "en") {
      router.push(window.location.pathname);
    } else {
      router.push(`?lang=${code}`);
    }
  };

  return (
    <div className="flex items-center gap-2.5 bg-stone-50 border border-stone-200/60 py-2 px-4.5 rounded-full w-fit">
      <span className="text-[11px] text-stone-400 font-light uppercase tracking-wider">
        Translate Stays:
      </span>
      <select
        value={currentLang}
        onChange={(e) => handleChange(e.target.value)}
        className="bg-transparent text-[12px] text-stone-850 font-normal focus:outline-none cursor-pointer"
      >
        <option value="en">English (default)</option>
        {displayLanguages
          .filter(l => l.code !== "en")
          .map((lang) => (
            <option key={lang.code} value={lang.code} className="text-stone-900">
              {lang.name}
            </option>
          ))}
      </select>
    </div>
  );
}
