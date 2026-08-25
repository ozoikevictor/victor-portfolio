"use client";

import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

const faqs = [
  {
    question: "What type of websites can Victor build?",
    answer:
      "Victor can build portfolio websites, business websites, landing pages, dashboards, learning platforms, and practical web features.",
  },
  {
    question: "Can Victor improve an existing website?",
    answer:
      "Yes. Victor can improve page structure, design consistency, navigation, project presentation, responsiveness, and contact flows.",
  },
  {
    question: "Does Victor work with responsive design?",
    answer:
      "Yes. The goal is for every page to look clean and usable on phones, tablets, and desktop screens.",
  },
  {
    question: "How can I discuss a project with Victor?",
    answer:
      "Use the contact form or email Victor directly at ozoikevictor@gmail.com with your project idea and timeline.",
  },
];

export default function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="faq"
      className="py-24 bg-slate-50 text-slate-950 dark:bg-gray-950 dark:text-white"
    >
      <div className="max-w-4xl mx-auto px-6">
        <p className="text-cyan-500 dark:text-cyan-400 text-center uppercase tracking-[6px] font-semibold">
          FAQ
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-center mt-4">
          Questions Clients Ask
        </h2>

        <div className="mt-14 space-y-4">
          {faqs.map((faq, index) => {
            const open = active === index;

            return (
              <div
                key={faq.question}
                className="rounded-2xl border border-cyan-500/20 bg-white dark:bg-gray-900 overflow-hidden"
              >
                <button
                  onClick={() => setActive(open ? -1 : index)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left"
                >
                  <span className="font-bold text-lg">{faq.question}</span>
                  <FiChevronDown
                    className={`text-cyan-500 transition ${open ? "rotate-180" : ""}`}
                    size={24}
                  />
                </button>

                {open && (
                  <p className="px-6 pb-6 text-slate-600 dark:text-gray-400 leading-7">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
