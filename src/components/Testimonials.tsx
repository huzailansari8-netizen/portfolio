"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useSiteData } from "@/hooks/useSiteData";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const defaultTestimonials = [
  { id: "1", name: "Sarah Johnson", role: "CEO", company: "Luxe Fashion", content: "Working with Zain was an absolute game-changer for our brand.", rating: 5 },
  { id: "2", name: "Michael Chen", role: "Marketing Director", company: "TechVentures", content: "Incredible ability to translate complex ideas into stunning visuals.", rating: 5 },
];

export default function Testimonials() {
  const testimonials = useSiteData("testimonials", defaultTestimonials);
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isAutoPlaying || testimonials.length === 0) return;
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isAutoPlaying, testimonials.length]);

  const clamped = Math.min(current, Math.max(0, testimonials.length - 1));

  if (testimonials.length === 0) return null;

  const next = () => { setCurrent((prev) => (prev + 1) % testimonials.length); setIsAutoPlaying(false); };
  const prev = () => { setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length); setIsAutoPlaying(false); };

  return (
    <section id="testimonials" className="relative py-32">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6 }} className="text-center mb-20">
          <span className="inline-block px-4 py-2 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-sm font-medium mb-4">Testimonials</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">What Clients <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">Say</span></h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <motion.div key={clamped} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}
              className="p-10 rounded-3xl bg-white/50 dark:bg-white/5 backdrop-blur-sm border border-white/20 dark:border-white/10">
              <Quote size={48} className="text-purple-500/20 mb-6" />
              <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-8 italic">&ldquo;{testimonials[clamped].content}&rdquo;</p>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg">{testimonials[clamped].name.charAt(0)}</div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white">{testimonials[clamped].name}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{testimonials[clamped].role}, {testimonials[clamped].company}</p>
                </div>
                <div className="ml-auto flex gap-1">
                  {Array.from({ length: testimonials[clamped].rating }).map((_, i) => (
                    <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
              </div>
            </motion.div>

            <div className="flex items-center justify-center gap-4 mt-8">
              <button onClick={prev} className="p-3 rounded-full bg-white/50 dark:bg-white/5 border border-white/20 dark:border-white/10 hover:bg-white/80 dark:hover:bg-white/10 transition-all"><ChevronLeft size={20} className="text-gray-600 dark:text-gray-400" /></button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button key={i} onClick={() => { setCurrent(i); setIsAutoPlaying(false); }}
                    className={`h-2 rounded-full transition-all duration-300 ${i === clamped ? "w-8 bg-gradient-to-r from-purple-500 to-pink-500" : "w-2 bg-gray-300 dark:bg-gray-600"}`} />
                ))}
              </div>
              <button onClick={next} className="p-3 rounded-full bg-white/50 dark:bg-white/5 border border-white/20 dark:border-white/10 hover:bg-white/80 dark:hover:bg-white/10 transition-all"><ChevronRight size={20} className="text-gray-600 dark:text-gray-400" /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
