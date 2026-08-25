"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

export default function Projects() {
  const projects = [
    {
      title: "Victor Portfolio",
      category: "Personal Brand Website",
      image: "/images/portfolio.jpg",
      description:
        "A professional developer portfolio built to present Victor's skills, projects, contact details, and AI assistant in one polished experience.",
      tech: ["Next.js", "React", "Tailwind CSS", "Gemini AI"],
      github: "https://github.com/ozoikevictor",
      demo: "https://github.com/ozoikevictor",
    },
    {
      title: "CampusCode",
      category: "Learning Platform",
      image: "/images/campuscode-cover.jpg",
      description:
        "A student-focused coding platform concept for courses, learning paths, practice projects, and simple progress tracking.",
      tech: ["Next.js", "TypeScript", "Firebase"],
      github: "https://github.com/ozoikevictor",
      demo: "https://github.com/ozoikevictor",
    },
    {
      title: "CRISPRUN",
      category: "Ongoing Full Stack Web App",
      image: "/images/crisprun-cover-2.jpg",
      description:
        "An ongoing software project focused on building, testing, and improving real product features over time.",
      tech: ["React", "Node.js", "MongoDB"],
      github: "https://github.com/ozoikevictor",
      demo: "https://github.com/ozoikevictor",
    },
    {
      title: "VENDORAQ",
      category: "Ongoing Buying & Selling Platform",
      image: "/images/portfolio.jpg",
      description:
        "An ongoing buying-and-selling platform for listing, discovering, and trading products online through a simple e-commerce style experience.",
      tech: ["Next.js", "React", "E-commerce", "Responsive UI"],
      github: "https://github.com/ozoikevictor",
      demo: "https://sellmate-ng.vercel.app/",
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen bg-slate-100 text-slate-950 dark:bg-[#0B1120] dark:text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-cyan-500 dark:text-cyan-400 text-center uppercase tracking-[6px]">
          My Work
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-center mt-4">
          Featured Projects
        </h2>

        <p className="mt-5 max-w-2xl mx-auto text-center text-slate-600 dark:text-gray-400">
          Selected projects and product ideas that show how I design, build,
          and improve real web experiences.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              viewport={{ once: true }}
              className="group bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-gray-800 hover:border-cyan-400 transition duration-300 shadow-sm hover:shadow-[0_20px_50px_rgba(6,182,212,0.18)]"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={project.image}
                  alt={`${project.title} project preview`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-xs uppercase tracking-[3px] text-cyan-300">
                    {project.category}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-white">
                    {project.title}
                  </h3>
                </div>
              </div>

              <div className="p-6">
                <p className="text-slate-600 dark:text-gray-400 leading-7">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/10 px-3 py-1 rounded-full text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3 mt-7">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-4 py-3 text-sm font-bold text-black hover:bg-cyan-400 transition"
                  >
                    <FaExternalLinkAlt />
                    Visit Site
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-500/50 px-4 py-3 text-sm font-bold text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500 hover:text-black transition"
                  >
                    <FaGithub />
                    GitHub Repo
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
