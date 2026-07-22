"use client";

import dynamic from "next/dynamic";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const ScrollProgress = dynamic(() => import("@/components/ScrollProgress"), {
  ssr: false,
});

export default function Home() {
  return (
    <main className="relative">
      <ScrollProgress />
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Skills />
      <Portfolio />
      <Testimonials />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
}
