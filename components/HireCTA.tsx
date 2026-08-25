"use client";

import { FaEnvelope, FaPaperPlane } from "react-icons/fa";

export default function HireCTA() {
  return (
    <section
      id="hire"
      className="py-20 bg-slate-950 text-white border-y border-cyan-500/20"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <div>
          <p className="uppercase tracking-[5px] text-sm font-bold text-cyan-300">
            Available for Projects
          </p>

          <h2 className="text-4xl md:text-5xl font-black mt-4">
            Need a clean website or useful web feature?
          </h2>

          <p className="mt-5 max-w-2xl text-gray-300 leading-8">
            I can help turn your idea into a responsive, professional web
            experience that is easy for visitors and clients to understand.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-7 py-4 font-bold text-black hover:bg-cyan-400 transition"
          >
            <FaPaperPlane />
            Start a Project
          </a>

          <a
            href="mailto:ozoikevictor@gmail.com"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-500/40 px-7 py-4 font-bold text-cyan-200 hover:bg-cyan-500 hover:text-black transition"
          >
            <FaEnvelope />
            Email Victor
          </a>
        </div>
      </div>
    </section>
  );
}
