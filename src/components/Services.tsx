"use client";

import { motion } from "framer-motion";
import { useSiteData } from "@/hooks/useSiteData";
import {
  Hexagon, Layers, Share2, ImageIcon, FileText, Monitor,
  Box, Package, CreditCard, Smartphone, Play, Camera,
} from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  hexagon: <Hexagon size={28} />, layers: <Layers size={28} />, share2: <Share2 size={28} />,
  image: <ImageIcon size={28} />, fileText: <FileText size={28} />, monitor: <Monitor size={28} />,
  box: <Box size={28} />, package: <Package size={28} />, creditCard: <CreditCard size={28} />,
  smartphone: <Smartphone size={28} />, play: <Play size={28} />, camera: <Camera size={28} />,
};

const defaultServices = [
  { id: "1", title: "Logo Design", description: "Custom logo designs that capture your brand's essence." },
  { id: "2", title: "Brand Identity", description: "Comprehensive brand systems for cohesive visual identity." },
  { id: "3", title: "Social Media Design", description: "Eye-catching social media graphics and campaign visuals." },
  { id: "4", title: "Poster Design", description: "Striking poster designs for events and promotions." },
  { id: "5", title: "Flyer Design", description: "Professional flyer designs that communicate effectively." },
  { id: "6", title: "Banner Design", description: "Web and print banner designs that capture attention." },
  { id: "7", title: "Product Mockups", description: "Photorealistic product mockups that bring designs to life." },
  { id: "8", title: "Packaging Design", description: "Premium packaging designs that stand out on shelves." },
  { id: "9", title: "Business Cards", description: "Memorable business card designs with premium finishes." },
  { id: "10", title: "UI/UX Design", description: "User-centered interface design for web and mobile." },
  { id: "11", title: "Motion Graphics", description: "Dynamic animations and video content that tell your story." },
  { id: "12", title: "Photo Editing", description: "Professional photo retouching, manipulation, and compositing." },
];

const serviceIcons = ["hexagon", "layers", "share2", "image", "fileText", "monitor", "box", "package", "creditCard", "smartphone", "play", "camera"];

export default function Services() {
  const services = useSiteData("services", defaultServices);

  return (
    <section id="services" className="relative py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6 }} className="text-center mb-20">
          <span className="inline-block px-4 py-2 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-sm font-medium mb-4">What I Offer</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">Premium <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">Design Services</span></h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">From concept to creation, I deliver design solutions that elevate your brand</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div key={service.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05, duration: 0.5 }} whileHover={{ y: -8, scale: 1.02 }}
              className="group p-8 rounded-3xl bg-white/50 dark:bg-white/5 backdrop-blur-sm border border-white/20 dark:border-white/10 hover:border-purple-500/30 transition-all duration-500 cursor-pointer">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center text-purple-500 mb-6 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-purple-500 group-hover:to-pink-500 group-hover:text-white transition-all duration-500">
                {iconMap[serviceIcons[i % serviceIcons.length]] || <Hexagon size={28} />}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{service.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
