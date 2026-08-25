"use client";

import { FaEnvelope, FaPaperPlane } from "react-icons/fa";

export default function HireCTA() {
  return (
    <section
      id="hire"
      className="py-20 bg-cyan-500 text-black"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <div>
          <p className="uppercase tracking-[5px] text-sm font-bold text-black/70">
            Available for Projects
          </p>

          <h2 className="text-4xl md:text-5xl font-black mt-4">
            Need a clean website or AI-powered feature?
          </h2>

          <p className="mt-5 max-w-2xl text-black/75 leading-8">
            I can help turn your idea into a responsive, professional web
            experience that is easy for visitors and clients to understand.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-black px-7 py-4 font-bold text-white hover:bg-gray-900 transition"
          >
            <FaPaperPlane />
            Start a Project
          </a>

          <a
            href="mailto:ozoikevictor@gmail.com"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-black/30 px-7 py-4 font-bold hover:bg-black hover:text-white transition"
          >
            <FaEnvelope />
            Email Victor
          </a>
        </div>
      </div>
    </section>
  );
}
