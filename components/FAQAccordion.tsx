"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <div
            key={index}
            className={`rounded-2xl border transition-all duration-300 ${
              isOpen
                ? "bg-white border-indigo-200 shadow-lg"
                : "bg-slate-50 border-slate-200 hover:border-slate-300"
            }`}
          >
            <button
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="w-full flex items-center justify-between p-5 lg:p-6 text-left"
              aria-expanded={isOpen}
            >
              <span
                className={`font-semibold pr-4 ${
                  isOpen ? "text-indigo-900" : "text-slate-900"
                }`}
              >
                {item.question}
              </span>
              <span
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isOpen
                    ? "bg-indigo-100 text-indigo-600 rotate-180"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                <ChevronDown size={18} />
              </span>
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ${
                isOpen ? "max-h-96" : "max-h-0"
              }`}
            >
              <div className="px-5 lg:px-6 pb-5 lg:pb-6">
                <p className="text-slate-600 leading-relaxed">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
