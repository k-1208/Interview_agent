"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

interface FormSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export default function FormSection({
  title,
  children,
  defaultOpen = true,
}: FormSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg mb-3">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-5 py-3 text-left cursor-pointer hover:bg-[#1f1f1f] transition-colors"
      >
        <h2 className="text-sm font-medium text-gray-100">{title}</h2>
        <ChevronDown
          size={18}
          className={`text-gray-400 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      {isOpen && <div className="px-5 pb-5">{children}</div>}
    </div>
  );
}
