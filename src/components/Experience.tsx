"use client";

import { motion } from "framer-motion";
import { useSiteData } from "@/hooks/useSiteData";
import { Briefcase, Palette, Laptop, GraduationCap } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  briefcase: <Briefcase size={24} />, palette: <Palette size={24} />,
  laptop: <Laptop size={24} />, "graduation-cap": <GraduationCap size={24} />,
};

const defaultExperiences = [
  { id: "1", title: "Senior Graphic Designer", company: "Creative Agency", period: "2022 - Present", description: "Leading design projects for Fortune 500 clients." },
  { id: "2", title: "Graphic Designer", company: "Digital Marketing Agency", period: "2020 - 2022", description: "Created comprehensive brand identities for diverse clients." },
];

const defaultIcons = ["briefcase", "palette", "laptop", "graduation-cap"];

export default function Experience() {
  const experiences = useSiteData("experiences", defaultExperiences);

  return (
    <section id="experience" className="relative py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6 }} className="text-center mb-20">
          <span className="inline-block px-4 py-2 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-sm font-medium mb-4">Experience</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">My <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">Journey</span></h2>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-pink-500 to-orange-400 hidden md:block" />
          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <motion.div key={exp.id} initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative flex items-center ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                <div className="hidden md:block w-1/2" />
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 items-center justify-center text-white z-10 shadow-lg shadow-purple-500/25">
                  {iconMap[defaultIcons[i % defaultIcons.length]]}
                </div>
                <div className={`w-full md:w-1/2 ${i % 2 === 0 ? "md:pl-16" : "md:pr-16"}`}>
                  <div className="p-8 rounded-3xl bg-white/50 dark:bg-white/5 backdrop-blur-sm border border-white/20 dark:border-white/10 hover:border-purple-500/30 transition-all duration-300">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="md:hidden w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white">{iconMap[defaultIcons[i % defaultIcons.length]]}</div>
                      <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-medium">{exp.period}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{exp.title}</h3>
                    <p className="text-purple-500 font-medium mb-3">{exp.company}</p>
                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
