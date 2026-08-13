"use client";

import { motion } from "framer-motion";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Project Collaborator",
    role: "Frontend Review",
    text: "Victor pays attention to clean layouts, responsive design, and making websites easy for users to understand.",
  },
  {
    name: "Student Team Member",
    role: "Group Project",
    text: "He learns fast, communicates clearly, and is comfortable turning ideas into working web interfaces.",
  },
  {
    name: "Practice Client",
    role: "Website Concept",
    text: "Victor focuses on practical results, modern design, and features that make a site feel useful instead of empty.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-slate-100 text-slate-950 dark:bg-[#0B1120] dark:text-white">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-cyan-500 dark:text-cyan-400 text-center uppercase tracking-[6px] font-semibold">
          Testimonials
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-center mt-4">
          What People Notice
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {testimonials.map((item, index) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-cyan-500/20 bg-white dark:bg-gray-900 p-8 shadow-sm"
            >
              <FaQuoteLeft className="text-cyan-500 dark:text-cyan-400 text-3xl" />

              <div className="flex gap-1 text-cyan-500 mt-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar key={star} />
                ))}
              </div>

              <p className="text-slate-600 dark:text-gray-400 leading-8 mt-5">
                {item.text}
              </p>

              <div className="mt-7 border-t border-slate-200 dark:border-gray-800 pt-5">
                <h3 className="font-bold">{item.name}</h3>
                <p className="text-sm text-slate-500 dark:text-gray-500 mt-1">
                  {item.role}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
