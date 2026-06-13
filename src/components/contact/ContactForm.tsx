"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    requestType: "general",
    subject: "",
    message: ""
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setFormData({
        name: "",
        email: "",
        requestType: "general",
        subject: "",
        message: ""
      });
      setSent(false);
    }, 3000);
  };

  const inputs = [
    { id: "name", label: "Full Name", type: "text", placeholder: "e.g. John Doe", required: true },
    { id: "email", label: "Email Address", type: "email", placeholder: "e.g. john@example.com", required: true },
    { id: "subject", label: "Subject", type: "text", placeholder: "How can we assist you?", required: true }
  ];

  return (
    <div className="bg-stone-50 border border-stone-100 rounded-3xl p-8 lg:p-12 shadow-xs">
      <h3 
        className="text-stone-900 text-[22px] font-normal tracking-tight mb-8"
        style={{ fontFamily: "var(--font-sans), sans-serif" }}
      >
        Send An Inquiry
      </h3>

      <form onSubmit={handleSubmit} className="flex flex-col gap-8">
        {/* Render standard text inputs */}
        {inputs.map((input) => (
          <div key={input.id} className="relative">
            <label 
              className={cn(
                "block text-[11px] font-semibold tracking-wide uppercase transition-all duration-300 mb-2",
                focusedField === input.id ? "text-stone-900" : "text-stone-400"
              )}
            >
              {input.label}
            </label>
            <input
              type={input.type}
              required={input.required}
              placeholder={input.placeholder}
              value={(formData as any)[input.id]}
              onFocus={() => setFocusedField(input.id)}
              onBlur={() => setFocusedField(null)}
              onChange={(e) => setFormData({ ...formData, [input.id]: e.target.value })}
              className="w-full bg-transparent border-b border-stone-200 py-3 text-[14px] text-stone-900 font-light placeholder:text-stone-300 focus:outline-none focus:border-stone-900 transition-colors"
            />
          </div>
        ))}

        {/* Custom Styled Select Dropdown */}
        <div className="relative">
          <label className="block text-[11px] font-semibold tracking-wide uppercase text-stone-400 mb-2">
            Inquiry Category
          </label>
          <div className="relative">
            <select
              value={formData.requestType}
              onChange={(e) => setFormData({ ...formData, requestType: e.target.value })}
              className="w-full bg-transparent border-b border-stone-200 py-3 pr-8 text-[14px] text-stone-900 font-light focus:outline-none focus:border-stone-900 transition-colors appearance-none cursor-pointer"
            >
              <option value="general">General Inquiries</option>
              <option value="reservation">Room Booking & Suites</option>
              <option value="events">Events & Weddings</option>
              <option value="spa">Wellness & Spa Rituals</option>
            </select>
            <span className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400 text-xs">
              ▼
            </span>
          </div>
        </div>

        {/* Text Area */}
        <div className="relative">
          <label 
            className={cn(
              "block text-[11px] font-semibold tracking-wide uppercase transition-all duration-300 mb-2",
              focusedField === "message" ? "text-stone-900" : "text-stone-400"
            )}
          >
            Message
          </label>
          <textarea
            rows={4}
            required
            placeholder="Please detail your request here..."
            value={formData.message}
            onFocus={() => setFocusedField("message")}
            onBlur={() => setFocusedField(null)}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full bg-transparent border-b border-stone-200 py-3 text-[14px] text-stone-900 font-light placeholder:text-stone-300 focus:outline-none focus:border-stone-900 transition-colors resize-none"
          />
        </div>

        {/* Submit button with smooth transition */}
        <button
          type="submit"
          disabled={sent}
          className={cn(
            "w-full py-4 rounded-full text-[15px] font-medium text-center transition-all duration-500 shadow-md",
            sent 
              ? "bg-emerald-600 text-white shadow-emerald-100" 
              : "bg-stone-950 text-white hover:bg-stone-800 hover:shadow-lg hover:shadow-stone-200"
          )}
        >
          {sent ? "Inquiry Dispatched Successfully" : "Send Inquiry"}
        </button>
      </form>
    </div>
  );
}
