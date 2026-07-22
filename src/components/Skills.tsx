"use client";

import { motion } from "framer-motion";
import { useSiteData } from "@/hooks/useSiteData";

const defaultSkills = [
  { name: "Adobe Photoshop", level: 95 },
  { name: "Adobe Illustrator", level: 92 },
  { name: "Adobe After Effects", level: 85 },
  { name: "Adobe XD", level: 88 },
  { name: "Figma", level: 90 },
  { name: "Canva", level: 80 },
];

export default function Skills() {
  const skills = useSiteData("skills", defaultSkills);

  return (
    <section id="skills" className="relative py-32">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6 }} className="text-center mb-20">
          <span className="inline-block px-4 py-2 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-sm font-medium mb-4">My Skills</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">Tools I <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">Master</span></h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {skills.map((skill, i) => (
            <motion.div key={skill.name} initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}>
              <div className="p-6 rounded-2xl bg-white/50 dark:bg-white/5 backdrop-blur-sm border border-white/20 dark:border-white/10 hover:border-purple-500/30 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                      <div className="w-5 h-5 rounded bg-gradient-to-br from-purple-500 to-pink-500" />
                    </div>
                    <span className="font-semibold text-gray-900 dark:text-white">{skill.name}</span>
                  </div>
                  <span className="text-sm font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">{skill.level}%</span>
                </div>
                <div className="h-3 rounded-full bg-gray-200 dark:bg-gray-700/50 overflow-hidden">
                  <motion.div initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} viewport={{ once: true }} transition={{ duration: 1.5, delay: 0.3 + i * 0.1, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 relative">
                    <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse" />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid grid-cols-3 md:grid-cols-6 gap-6 max-w-3xl mx-auto">
          {skills.map((skill) => (
            <motion.div key={skill.name} whileHover={{ scale: 1.1, y: -5 }}
              className="p-4 rounded-2xl bg-white/50 dark:bg-white/5 backdrop-blur-sm border border-white/20 dark:border-white/10 flex items-center justify-center aspect-square hover:border-purple-500/30 transition-all duration-300">
              <span className="text-xs font-bold text-gray-500 dark:text-gray-400 text-center leading-tight">{skill.name.split(" ").pop()}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
