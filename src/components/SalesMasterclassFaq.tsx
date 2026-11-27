"use client";

import { useState } from "react";
import { ChevronDown, ExternalLink } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
  hasRegistrationLink?: boolean;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "1. Do I need previous sales experience?",
    answer:
      "No. The masterclass is designed for people with and without previous sales experience. It will introduce you to sales and help you understand how your existing skills can apply to sales roles.",
  },
  {
    question: "2. Is this masterclass only for people working in technology?",
    answer:
      "No. Although it is designed with people in technology and corporate environments in mind, entrepreneurs, graduates, job seekers and other professionals are welcome.",
  },
  {
    question: "3. Will I learn how to sell products and services?",
    answer:
      "Yes. The session will cover practical sales concepts, communicating value, understanding customer needs and approaching sales conversations.",
  },
  {
    question: "4. Will I get a job after attending?",
    answer:
      "The masterclass does not guarantee employment. However, top performers get an internship offer as part of the programme's opportunity pathway.",
  },
  {
    question: "5. Is the masterclass physical or virtual?",
    answer: "It is a live virtual masterclass hosted on Google Meet.",
  },
  {
    question: "6. How much does registration cost?",
    answer: "The registration fee is ₦10,000 for the two-hour session.",
  },
  {
    question: "7. How do I register?",
    answer:
      "Visit https://nestuge.com/salesmasterclass, complete the registration process and reserve your seat.",
    hasRegistrationLink: true,
  },
  {
    question: "8. Can I attend from outside Nigeria?",
    answer:
      "Yes. The masterclass is conducted online, making it accessible to participants in Nigeria and other locations.",
  },
];

export default function SalesMasterclassFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="space-y-3.5">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
              isOpen
                ? "bg-white border-electric-blue/40 shadow-md shadow-blue-900/5"
                : "bg-white border-gray-200/90 hover:border-blue-200 shadow-2xs"
            }`}
          >
            <button
              type="button"
              onClick={() => toggleItem(idx)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${idx}`}
              className="w-full px-5 sm:px-7 py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue focus-visible:ring-inset"
            >
              <span className="font-extrabold text-base sm:text-lg text-navy-900 leading-snug">
                {item.question}
              </span>
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                  isOpen
                    ? "bg-electric-blue text-white rotate-180"
                    : "bg-blue-50 text-electric-blue"
                }`}
              >
                <ChevronDown size={18} strokeWidth={2.5} />
              </span>
            </button>

            <div
              id={`faq-panel-${idx}`}
              className={`grid transition-all duration-200 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-5 sm:px-7 pb-6 pt-1 text-sm sm:text-base text-gray-700 leading-relaxed border-t border-gray-100">
                  {item.hasRegistrationLink ? (
                    <p>
                      Visit{" "}
                      <a
                        href="https://nestuge.com/salesmasterclass"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-electric-blue hover:text-magenta-600 underline underline-offset-2 break-all"
                      >
                        https://nestuge.com/salesmasterclass
                        <ExternalLink size={14} className="shrink-0" />
                      </a>
                      , complete the registration process and reserve your seat.
                    </p>
                  ) : (
                    <p>{item.answer}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
