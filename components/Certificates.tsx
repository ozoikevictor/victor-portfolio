"use client";

import { FaAward, FaExternalLinkAlt } from "react-icons/fa";

const certificates = [
  {
    title: "Software Testing Certificate",
    issuer: "Testify Academy",
    year: "2025",
    link: "/certificates/software-testing-certificate.png",
  },
  {
    title: "React and Next.js Development",
    issuer: "Portfolio and full-stack project experience",
    year: "2026",
    link: "/certificates/react-nextjs.pdf",
  },
  {
    title: "Web Development Practice",
    issuer: "Portfolio, project structure, and frontend workflows",
    year: "2026",
    link: "/certificates/ai-integration.pdf",
  },
];

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="py-24 bg-white text-slate-950 dark:bg-black dark:text-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-cyan-500 dark:text-cyan-400 text-center uppercase tracking-[6px]">
          Credentials
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-center mt-4 mb-4">
          Certifications & Learning
        </h2>

        <p className="text-center text-slate-600 dark:text-gray-400 mb-16 max-w-2xl mx-auto">
          A growing collection of certificates, learning records, and practical
          proof of the skills I use in real projects.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert) => (
            <article
              key={cert.title}
              className="group rounded-2xl border border-cyan-500/20 bg-slate-50 dark:bg-gray-900 p-8 transition-all duration-300 hover:border-cyan-400 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(6,182,212,0.18)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="w-14 h-14 rounded-2xl bg-cyan-500/15 flex items-center justify-center text-cyan-500 dark:text-cyan-400">
                  <FaAward size={28} />
                </div>

                <span className="rounded-full bg-white dark:bg-black border border-cyan-500/20 px-3 py-1 text-xs text-slate-500 dark:text-gray-400">
                {cert.year}
                </span>
              </div>

              <h3 className="text-2xl font-semibold mt-7 mb-3">
                {cert.title}
              </h3>

              <p className="text-slate-600 dark:text-gray-400 leading-7">
                {cert.issuer}
              </p>

              {cert.title === "Software Testing Certificate" && (
                <p className="mt-3 text-sm text-slate-500 dark:text-gray-500 leading-6">
                  Completed the Switch to Software Testing Program covering
                  manual testing, API/web/mobile testing, test documentation,
                  Selenium automation, and CI/CD basics.
                </p>
              )}

              <a
                href={cert.link}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-500 px-4 py-3 text-sm font-bold text-black hover:bg-cyan-400 transition"
              >
                View Certificate
                <FaExternalLinkAlt size={14} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
