"use client";

import { motion } from "framer-motion";
import { FaComments, FaDraftingCompass, FaCode, FaRocket } from "react-icons/fa";

const steps = [
  {
    icon: FaComments,
    title: "Discuss the Goal",
    text: "I first understand the website purpose, target users, pages, features, and the result the client wants.",
  },
  {
    icon: FaDraftingCompass,
    title: "Plan the Experience",
    text: "I organize the layout, content, sections, user flow, and design direction before development starts.",
  },
  {
    icon: FaCode,
    title: "Build and Test",
    text: "I develop the interface, connect required features, test responsiveness, and fix issues across screen sizes.",
  },
  {
    icon: FaRocket,
    title: "Launch and Improve",
    text: "I prepare the project for deployment, review final details, and improve the site based on feedback.",
  },
];

export default function WorkProcess() {
  return (
    <section
      id="process"
      className="py-24 bg-white text-slate-950 dark:bg-gray-950 dark:text-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-cyan-500 dark:text-cyan-400 text-center uppercase tracking-[6px] font-semibold">
          Process
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-center mt-4">
          How I Work
        </h2>

        <p className="mt-5 max-w-2xl mx-auto text-center text-slate-600 dark:text-gray-400">
          A simple, organized process helps every project move from idea to a
          clean, working product.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative rounded-2xl border border-cyan-500/20 bg-slate-50 dark:bg-gray-900 p-7"
            >
              <span className="absolute right-6 top-6 text-4xl font-black text-cyan-500/10">
                0{index + 1}
              </span>

              <div className="w-14 h-14 rounded-2xl bg-cyan-500/15 text-cyan-500 dark:text-cyan-400 flex items-center justify-center">
                <Icon size={26} />
              </div>

              <h3 className="text-xl font-bold mt-7">{title}</h3>
              <p className="text-slate-600 dark:text-gray-400 leading-7 mt-3">
                {text}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
