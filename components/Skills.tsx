"use client";

import { motion } from "framer-motion";

export default function Skills() {
  const skills = [
    { name: "HTML", level: 95 },
    { name: "CSS", level: 90 },
    { name: "JavaScript", level: 90 },
    { name: "TypeScript", level: 80 },
    { name: "React", level: 88 },
    { name: "Next.js", level: 85 },
    { name: "Node.js", level: 82 },
    { name: "Git & GitHub", level: 85 },
  ];

  return (
    <section
      id="skills"
      className="relative min-h-screen bg-slate-50 text-slate-950 dark:bg-gray-950 dark:text-white py-24 overflow-hidden"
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
        <div className="animate-float-slow absolute -top-24 right-1/4 w-[420px] h-[420px] rounded-full bg-cyan-500/15 blur-[130px]" />
        <div className="animate-float-slow-reverse absolute bottom-0 -left-24 w-[380px] h-[380px] rounded-full bg-blue-600/15 blur-[120px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-transparent to-gray-950" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="uppercase tracking-[8px] text-cyan-400 font-semibold text-sm">
            My Skills
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold">
            Technologies I Work With
          </h2>

          <div className="w-16 h-1 bg-cyan-500 rounded-full mx-auto mt-6" />

          <p className="mt-6 text-slate-600 dark:text-gray-400 max-w-2xl mx-auto">
            I build responsive websites, modern web applications and
            full-stack solutions using today&apos;s most popular technologies.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mt-16">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-900/60 backdrop-blur-sm rounded-2xl p-6 border border-slate-200 dark:border-gray-800 hover:border-cyan-400/60 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-semibold text-lg">{skill.name}</h3>
                <span className="text-cyan-400 font-medium">{skill.level}%</span>
              </div>

              <div className="w-full h-2.5 bg-slate-200 dark:bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: index * 0.08 + 0.2, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-400 rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
