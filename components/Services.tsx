"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaGithub,
  FaFigma,
  FaDatabase,
  FaCode,
} from "react-icons/fa";

export default function Services() {
  const [spins, setSpins] = useState<number[]>(Array(6).fill(0));

  const handleIconClick = (index: number) => {
    setSpins((prev) => {
      const next = [...prev];
      next[index] += 360;
      return next;
    });
  };

  const services = [
    {
      icon: <FaReact size={50} />,
      title: "Frontend Development",
      desc: "Building responsive and interactive user interfaces using React, Next.js, HTML, CSS and Tailwind CSS.",
    },
    {
      icon: <FaNodeJs size={50} />,
      title: "Backend Development",
      desc: "Developing scalable server-side applications and REST APIs with Node.js and Express.",
    },
    {
      icon: <FaDatabase size={50} />,
      title: "Database Management",
      desc: "Designing and managing databases using MongoDB, MySQL and Firebase.",
    },
    {
      icon: <FaGithub size={50} />,
      title: "Git & GitHub",
      desc: "Version control, collaboration and project management using Git and GitHub.",
    },
    {
      icon: <FaFigma size={50} />,
      title: "UI/UX Design",
      desc: "Creating modern, clean and user-friendly designs before development.",
    },
    {
      icon: <FaCode size={50} />,
      title: "Clean Code",
      desc: "Writing maintainable, reusable and efficient code following industry best practices.",
    },
  ];

  return (
    <section
      id="services"
      className="relative min-h-screen bg-white text-slate-950 dark:bg-gray-950 dark:text-white py-24 overflow-hidden"
    >
      {/* Background layer */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />
        <div className="animate-float-slow absolute -top-24 left-1/4 w-[420px] h-[420px] rounded-full bg-cyan-500/15 blur-[130px]" />
        <div className="animate-float-slow-reverse absolute bottom-0 -right-24 w-[400px] h-[400px] rounded-full bg-blue-600/15 blur-[120px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-transparent to-gray-950" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="text-cyan-400 uppercase tracking-[6px] text-center font-semibold text-sm">
            MY SERVICES
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-center mt-4">
            What I Do
          </h2>

          <div className="w-16 h-1 bg-cyan-500 rounded-full mx-auto mt-6" />

          <p className="text-slate-600 dark:text-gray-400 text-center mt-6 max-w-3xl mx-auto">
            I build modern web applications from frontend to backend,
            create beautiful user interfaces, manage databases and use
            GitHub for professional software development.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="bg-slate-50 dark:bg-gray-900/60 backdrop-blur-sm rounded-2xl p-8 border border-cyan-500/20 hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300"
            >
              <motion.button
                type="button"
                onClick={() => handleIconClick(index)}
                animate={{ rotateY: spins[index] }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="text-cyan-400 mb-6 cursor-pointer inline-block"
                aria-label={`${service.title} icon, click to spin`}
                style={{ transformStyle: "preserve-3d" }}
              >
                {service.icon}
              </motion.button>

              <h3 className="text-2xl font-bold mb-4">
                {service.title}
              </h3>

              <p className="text-slate-600 dark:text-gray-400 leading-7">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
