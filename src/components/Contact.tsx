"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { useSiteData } from "@/hooks/useSiteData";
import { Mail, Phone, MapPin, Send, Globe, AtSign, MessageCircle, ExternalLink, CheckCircle } from "lucide-react";

const defaultContact = {
  email: "huzailanasari8@gmail.com", phone: "03282789887", whatsapp: "+15551234567",
  linkedin: "https://www.linkedin.com/in/zain-ansari-1361722b7/", behance: "", instagram: "",
  location: "Karachi Pakistan",
};

export default function Contact() {
  const contact = useSiteData("contact", defaultContact);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitted(true);
    try {
      const res = await fetch("https://formsubmit.co/ajax/huzailanasari8@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: formData.subject || "Portfolio Contact",
          message: formData.message,
        }),
      });
      if (!res.ok) throw new Error("Failed to send");
      setTimeout(() => { setSubmitted(false); setFormData({ name: "", email: "", subject: "", message: "" }); }, 3000);
    } catch {
      setSubmitted(false);
      setError("Message send nahi hua. Dobara try karo ya email karo: huzailanasari8@gmail.com");
    }
  };

  return (
    <section id="contact" className="relative py-32">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6 }} className="text-center mb-20">
          <span className="inline-block px-4 py-2 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-sm font-medium mb-4">Contact</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">Let&apos;s Work <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">Together</span></h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="lg:col-span-2 space-y-6">
            {[
              { icon: <Mail size={22} />, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
              { icon: <Phone size={22} />, label: "Phone", value: contact.phone, href: `tel:${contact.phone}` },
              { icon: <MapPin size={22} />, label: "Location", value: contact.location, href: "#" },
            ].map((item, i) => (
              <motion.a key={i} href={item.href} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 p-5 rounded-2xl bg-white/50 dark:bg-white/5 backdrop-blur-sm border border-white/20 dark:border-white/10 hover:border-purple-500/30 transition-all duration-300 group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center text-purple-500 group-hover:scale-110 transition-transform">{item.icon}</div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">{item.label}</p>
                  <p className="text-gray-900 dark:text-white font-medium">{item.value}</p>
                </div>
              </motion.a>
            ))}

            <div className="pt-6">
              <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-4 uppercase tracking-wider">Follow Me</p>
              <div className="flex gap-3">
                {[
                  { icon: <Globe size={20} />, href: contact.linkedin, label: "LinkedIn" },
                  { icon: <AtSign size={20} />, href: contact.instagram, label: "Instagram" },
                  { icon: <ExternalLink size={20} />, href: contact.behance, label: "Behance" },
                  { icon: <MessageCircle size={20} />, href: `https://wa.me/${contact.whatsapp}`, label: "WhatsApp" },
                ].map((social, i) => (
                  <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}
                    className="w-12 h-12 rounded-xl bg-white/50 dark:bg-white/5 border border-white/20 dark:border-white/10 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gradient-to-br hover:from-purple-500 hover:to-pink-500 hover:text-white hover:border-transparent transition-all duration-300">
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="p-8 rounded-3xl bg-white/50 dark:bg-white/5 backdrop-blur-sm border border-white/20 dark:border-white/10">
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Your Name</label>
                  <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required className="w-full px-5 py-3.5 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all" placeholder="John Doe" /></div>
                <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email Address</label>
                  <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required className="w-full px-5 py-3.5 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all" placeholder="john@example.com" /></div>
              </div>
              <div className="mb-6"><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Subject</label>
                <input type="text" value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} required className="w-full px-5 py-3.5 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all" placeholder="Project inquiry" /></div>
              <div className="mb-6"><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Message</label>
                <textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} required rows={5} className="w-full px-5 py-3.5 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all resize-none" placeholder="Tell me about your project..." /></div>
              {error && <p className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm">{error}</p>}
              <button type="submit" disabled={submitted}
                className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/25 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                {submitted ? <><CheckCircle size={20} /> Message Sent!</> : <><Send size={20} /> Send Message</>}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
