"use client";

import { Heart } from "lucide-react";
import { useSiteData } from "@/hooks/useSiteData";

export default function Footer() {
  const hero = useSiteData("hero", { name: "Zain" });

  return (
    <footer className="relative py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-orange-400 bg-clip-text text-transparent">
            {(hero.name || "Zain").toUpperCase()}
          </div>

          <p className="text-gray-500 dark:text-gray-400 text-sm flex items-center gap-1">
            Made with <Heart size={14} className="text-pink-500 fill-pink-500" /> by {hero.name || "Zain"}
          </p>

          <div className="flex gap-6">
            {["LinkedIn", "Behance", "Instagram"].map((link) => (
              <a key={link} href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-purple-500 transition-colors duration-300">
                {link}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="text-sm text-gray-400 dark:text-gray-500">
            &copy; {new Date().getFullYear()} {hero.name || "Zain"}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
