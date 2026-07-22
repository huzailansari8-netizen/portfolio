import { Testimonial, Experience, Service, Skill } from "@/types";

export const defaultSiteData = {
  hero: {
    headline1: "Hi, I'm",
    headline2: "Zain",
    subtitle: "Graphic Designer",
    description: "Transforming ideas into stunning visual experiences. Premium graphic design services for brands that want to stand out.",
    available: true,
  },
  about: {
    aboutText: "I'm a passionate graphic designer with over 2 years of experience crafting visual identities that resonate.",
    journeyText: "My journey in graphic design started with a passion for creativity and visual storytelling. Over time, I have developed strong skills in branding, social media design, logo creation, posters, product mockups, and digital marketing materials. Every project has helped me refine my creativity, attention to detail, and problem-solving abilities, allowing me to deliver designs that are both visually appealing and effective.",
    philosophyText: "I believe that great design is more than just aesthetics — it is about communication, purpose, and creating meaningful experiences. My goal is to combine creativity with strategy, ensuring every design reflects the brand's identity while leaving a lasting impression on its audience through clean, modern, and impactful visuals.",
    processText: "Every project begins with understanding the client's goals, target audience, and brand identity. I then research, brainstorm ideas, and create concepts before refining the best solution. Through careful attention to typography, color, layout, and visual balance, I deliver polished designs that are creative, functional, and tailored to achieve the client's objectives.",
    yearsExperience: 2,
    projectsDone: 15,
    happyClients: 15,
    awards: 3,
  },
  contact: {
    email: "huzailanasari8@gmail.com",
    phone: "03282789887",
    whatsapp: "+15551234567",
    linkedin: "https://www.linkedin.com/in/zain-ansari-1361722b7/",
    behance: "",
    instagram: "",
    location: "Karachi Pakistan",
  },
  metaTitle: "Zain - Graphic Designer & Visual Artist",
  metaDescription: "Transforming ideas into stunning visual experiences. Premium graphic design services for brands that want to stand out.",
  services: [
    { id: "1", title: "Logo Design", description: "Custom logo designs that capture your brand's essence." },
    { id: "2", title: "Brand Identity", description: "Comprehensive brand systems for cohesive visual identity." },
    { id: "4", title: "Poster Design", description: "Striking poster designs for events and promotions." },
    { id: "5", title: "Flyer Design", description: "Professional flyer designs that communicate effectively." },
    { id: "6", title: "Banner Design", description: "Web and print banner designs that capture attention." },
    { id: "9", title: "Business Cards", description: "Memorable business card designs with premium finishes." },
    { id: "10", title: "UI/UX Design", description: "User-centered interface design for web and mobile." },
    { id: "11", title: "Motion Graphics", description: "Dynamic animations and video content that tell your story." },
  ] as Array<{ id: string; title: string; description: string }>,
  skills: [
    { name: "Adobe Photoshop", level: 95 },
    { name: "Adobe Illustrator", level: 92 },
    { name: "Figma", level: 90 },
    { name: "Adobe After Effects", level: 85 },
    { name: "Canva", level: 80 },
  ] as Array<{ name: string; level: number }>,
  testimonials: [] as Array<{ id: string; name: string; role: string; company: string; content: string; rating: number }>,
  experiences: [
    { id: "1", title: "Jr Graphic Designer", company: "Creative Agency", period: "2022 - Present", description: "" },
    { id: "2", title: "Graphic Designer", company: "Digital Marketing Agency", period: "2022", description: "" },
  ] as Array<{ id: string; title: string; company: string; period: string; description: string }>,
};
