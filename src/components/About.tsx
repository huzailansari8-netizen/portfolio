"use client";

import { motion } from "framer-motion";
import { useSiteData } from "@/hooks/useSiteData";
import { Download, Calendar, Award, Heart, Lightbulb, Compass } from "lucide-react";

const defaultAbout = {
  aboutText: "I'm a passionate graphic designer with over 8 years of experience crafting visual identities that resonate.",
  journeyText: "My design journey began with a deep fascination for visual storytelling.",
  philosophyText: "Great design is born at the intersection of aesthetics and strategy.",
  processText: "My creative process starts with deep listening — understanding your vision, goals, and audience.",
  yearsExperience: 8, projectsDone: 250, happyClients: 120, awards: 50,
};

export default function About() {
  const about = useSiteData("about", defaultAbout);

  const downloadCv = () => {
    const cvFile = localStorage.getItem("portfolio-cvFile");
    const cvName = localStorage.getItem("portfolio-cvName");
    if (!cvFile) { alert("No CV uploaded yet. Please upload from the admin panel."); return; }
    const link = document.createElement("a");
    link.href = cvFile;
    link.download = cvName || "CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6 }} className="text-center mb-20">
          <span className="inline-block px-4 py-2 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-sm font-medium mb-4">About Me</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">Crafting Visual Stories That <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">Inspire</span></h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="space-y-8">
              <div className="p-8 rounded-3xl bg-white/50 dark:bg-white/5 backdrop-blur-sm border border-white/20 dark:border-white/10">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center"><Heart size={20} className="text-purple-500" /></div> Who I Am</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{about.aboutText}</p>
              </div>
              <div className="p-8 rounded-3xl bg-white/50 dark:bg-white/5 backdrop-blur-sm border border-white/20 dark:border-white/10">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-pink-500/20 flex items-center justify-center"><Compass size={20} className="text-pink-500" /></div> My Journey</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{about.journeyText}</p>
              </div>
              <div className="p-8 rounded-3xl bg-white/50 dark:bg-white/5 backdrop-blur-sm border border-white/20 dark:border-white/10">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center"><Lightbulb size={20} className="text-orange-500" /></div> Design Philosophy</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{about.philosophyText}</p>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}>
            <div className="space-y-8">
              <div className="p-8 rounded-3xl bg-white/50 dark:bg-white/5 backdrop-blur-sm border border-white/20 dark:border-white/10">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center"><Award size={20} className="text-green-500" /></div> Creative Process</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{about.processText}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: <Calendar size={24} />, value: `${about.yearsExperience}+`, label: "Years Experience" },
                  { icon: <Award size={24} />, value: `${about.projectsDone}+`, label: "Projects Done" },
                  { icon: <Heart size={24} />, value: `${about.happyClients}+`, label: "Happy Clients" },
                  { icon: <Lightbulb size={24} />, value: `${about.awards}+`, label: "Awards Won" },
                ].map((stat, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                    className="p-6 rounded-2xl bg-white/50 dark:bg-white/5 backdrop-blur-sm border border-white/20 dark:border-white/10 text-center hover:scale-105 transition-transform duration-300">
                    <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-500">{stat.icon}</div>
                    <div className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">{stat.value}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
              <button onClick={downloadCv} className="w-full px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/25 hover:scale-[1.02] flex items-center justify-center gap-2">
                <Download size={20} /> Download CV
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
