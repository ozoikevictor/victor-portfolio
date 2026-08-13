"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaUser, FaGraduationCap, FaUniversity, FaEnvelope } from "react-icons/fa";
import { HiOutlineDownload } from "react-icons/hi";

export default function About() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const skills = ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS", "MongoDB"];

  const info = [
    { icon: FaUser, label: "Name", value: "Victor Ozoike" },
    { icon: FaGraduationCap, label: "Education", value: "Computer Science" },
    { icon: FaUniversity, label: "University", value: "Caritas University" },
    { icon: FaEnvelope, label: "Email", value: "ozoikevictor@gmail.com" },
  ];

  const stats = [
    { value: "10+", label: "Projects" },
    { value: "8+", label: "Technologies" },
    { value: "100%", label: "Passion" },
  ];

  return (
    <section id="about" className="relative min-h-screen bg-white text-slate-950 dark:bg-gray-950 dark:text-white flex items-center overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.15]" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)", backgroundSize: "26px 26px" }} />
        <div className="animate-float-slow absolute -top-32 -left-24 w-[420px] h-[420px] rounded-full bg-cyan-500/20 blur-[120px]" />
        <div className="animate-float-slow-reverse absolute bottom-0 right-0 w-[480px] h-[480px] rounded-full bg-blue-600/15 blur-[130px]" />
        <div className="animate-float-slow absolute top-1/3 right-1/4 w-[280px] h-[280px] rounded-full bg-indigo-500/10 blur-[100px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950/40 via-transparent to-gray-950" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 py-20 grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="absolute -inset-2 rounded-3xl bg-cyan-500 blur-2xl opacity-30"></div>
            <Image src="/images/profile.jpg" alt="Victor Ozoike" width={900} height={1500} className="relative rounded-3xl object-cover border border-cyan-500/30 shadow-2xl w-full max-w-sm" />
            <div className="absolute -bottom-6 -right-6 bg-gray-900 border border-cyan-500/30 rounded-2xl px-6 py-4 shadow-xl">
              <p className="text-3xl font-bold text-cyan-400">2+</p>
              <p className="text-xs text-gray-400 mt-1 whitespace-nowrap">Years Experience</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-cyan-400 uppercase tracking-[4px] font-semibold text-sm">About Me</p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 leading-tight">Passionate Full Stack Developer</h2>

          <div className="w-16 h-1 bg-cyan-500 rounded-full mt-6" />

          <p className="mt-8 text-slate-700 dark:text-gray-300 leading-8">
            Hi, I&apos;m <span className="text-cyan-400 font-semibold">Victor Ozoike</span>, a Computer Science student at Caritas University who enjoys building modern, responsive, and user-friendly web applications.
          </p>

          <p className="mt-5 text-slate-600 dark:text-gray-400 leading-8">
            My goal is to become a world-class software engineer and build products that solve real-world problems.
          </p>

          <div className="flex flex-wrap gap-2 mt-6">
            {skills.map((skill) => (
              <span key={skill} className="text-xs font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-3 py-1.5">
                {skill}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-5 mt-10">
            {info.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3">
                <div className="mt-0.5 flex items-center justify-center w-9 h-9 rounded-lg bg-cyan-500/10 text-cyan-400 text-sm flex-shrink-0">
                  <Icon />
                </div>
                <div className="min-w-0">
                  <p className="text-gray-500 text-sm">{label}</p>
                  <h4 className="font-semibold truncate">{value}</h4>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4 mt-12">
            {stats.map(({ value, label }) => (
              <div key={label} className="bg-slate-50 dark:bg-gray-900/60 backdrop-blur-sm border border-cyan-500/10 p-6 rounded-2xl text-center hover:border-cyan-500/30 transition-colors duration-300">
                <h3 className="text-3xl md:text-4xl font-bold text-cyan-400">{value}</h3>
                <p className="text-gray-400 mt-2 text-sm">{label}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 mt-12">
            <a href="/Assets/cv/Victorcv.pdf" download className="inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 hover:scale-[1.02] transition-all duration-300 px-8 py-4 rounded-xl font-semibold text-black">
              <HiOutlineDownload className="text-lg" />
              Download CV
            </a>

            <button onClick={() => scrollTo("contact")} className="border border-cyan-500/40 hover:bg-cyan-500/10 hover:border-cyan-400 transition-all duration-300 px-8 py-4 rounded-xl font-semibold">
              Hire Me
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
