import { Testimonial, Experience, Service, Skill, SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "Zain",
  title: "Graphic Designer & Visual Artist",
  description:
    "Transforming ideas into stunning visual experiences. Premium graphic design services for brands that want to stand out.",
  email: "hello@creativestudio.com",
  phone: "+1 (555) 123-4567",
  whatsapp: "+15551234567",
  linkedin: "https://linkedin.com/in/yourprofile",
  behance: "https://behance.net/yourprofile",
  instagram: "https://instagram.com/yourprofile",
  location: "New York, NY",
  yearsOfExperience: 8,
  projectsCompleted: 250,
  happyClients: 120,
  aboutText:
    "I'm a passionate graphic designer with over 8 years of experience crafting visual identities that resonate. My approach combines strategic thinking with artistic execution to create designs that not only look beautiful but drive results.",
  journeyText:
    "My design journey began with a deep fascination for visual storytelling. Over the years, I've collaborated with startups, agencies, and Fortune 500 companies, honing my skills in brand identity, digital design, and creative direction.",
  philosophyText:
    "Great design is born at the intersection of aesthetics and strategy. Every pixel, color, and typeface should serve a purpose. I believe in creating work that transcends trends and builds lasting connections between brands and their audiences.",
  processText:
    "My creative process starts with deep listening — understanding your vision, goals, and audience. I then explore concepts through research and sketching, refining until we arrive at a solution that perfectly captures your brand's essence. Every project receives meticulous attention to detail and a commitment to excellence.",
};

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    role: "CEO",
    company: "Luxe Fashion House",
    content:
      "Working with this designer was an absolute game-changer for our brand. The attention to detail and creative vision exceeded our expectations. Our rebrand led to a 40% increase in brand recognition.",
    avatar: "/uploads/avatar-1.jpg",
    rating: 5,
  },
  {
    id: "2",
    name: "Michael Chen",
    role: "Marketing Director",
    company: "TechVentures Inc.",
    content:
      "Incredible ability to translate complex ideas into stunning visuals. The brand identity created for us perfectly captures our innovative spirit. Highly recommended for any serious brand.",
    avatar: "/uploads/avatar-2.jpg",
    rating: 5,
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    role: "Founder",
    company: "Bloom Beauty",
    content:
      "The packaging design elevated our product to luxury status. Sales increased by 60% after the redesign. The collaborative process was smooth and the results were outstanding.",
    avatar: "/uploads/avatar-3.jpg",
    rating: 5,
  },
  {
    id: "4",
    name: "David Kim",
    role: "Creative Director",
    company: "Pulse Media",
    content:
      "A true creative professional who understands both aesthetics and business. The social media campaigns designed for us consistently outperformed our benchmarks. A valuable creative partner.",
    avatar: "/uploads/avatar-4.jpg",
    rating: 5,
  },
];

export const experiences: Experience[] = [
  {
    id: "1",
    title: "Senior Graphic Designer",
    company: "Creative agency Studio",
    period: "2022 - Present",
    description:
      "Leading design projects for Fortune 500 clients. Directing brand identity campaigns and mentoring junior designers.",
    icon: "briefcase",
  },
  {
    id: "2",
    title: "Graphic Designer",
    company: "Digital Marketing Agency",
    period: "2020 - 2022",
    description:
      "Created comprehensive brand identities and marketing collateral for diverse clients across multiple industries.",
    icon: "palette",
  },
  {
    id: "3",
    title: "Freelance Designer",
    company: "Self-Employed",
    period: "2018 - 2020",
    description:
      "Built a client base working with startups and small businesses. Specialized in logo design, social media graphics, and print materials.",
    icon: "laptop",
  },
  {
    id: "4",
    title: "Junior Designer",
    company: "Design House Inc.",
    period: "2016 - 2018",
    description:
      "Started professional career working on branding projects. Learned fundamentals of client relations and design systems.",
    icon: "graduation-cap",
  },
];

export const services: Service[] = [
  {
    id: "1",
    title: "Logo Design",
    description:
      "Custom logo designs that capture your brand's essence and leave lasting impressions. From concept to final files.",
    icon: "hexagon",
  },
  {
    id: "2",
    title: "Brand Identity",
    description:
      "Comprehensive brand systems including logos, color palettes, typography, and brand guidelines for cohesive visual identity.",
    icon: "layers",
  },
  {
    id: "3",
    title: "Social Media Design",
    description:
      "Eye-catching social media graphics, templates, and campaign visuals that boost engagement and brand presence.",
    icon: "share2",
  },
  {
    id: "4",
    title: "Poster Design",
    description:
      "Striking poster designs for events, products, and promotions. Bold typography meets compelling visual storytelling.",
    icon: "image",
  },
  {
    id: "5",
    title: "Flyer Design",
    description:
      "Professional flyer designs that communicate your message effectively. Print-ready files optimized for impact.",
    icon: "fileText",
  },
  {
    id: "6",
    title: "Banner Design",
    description:
      "Web and print banner designs that capture attention and drive clicks. Optimized for all platforms and formats.",
    icon: "monitor",
  },
  {
    id: "7",
    title: "Product Mockups",
    description:
      "Photorealistic product mockups that bring your designs to life. Perfect for presentations and e-commerce.",
    icon: "box",
  },
  {
    id: "8",
    title: "Packaging Design",
    description:
      "Premium packaging designs that stand out on shelves. From concept to print-ready dielines and artwork.",
    icon: "package",
  },
  {
    id: "9",
    title: "Business Cards",
    description:
      "Memorable business card designs with premium finishes. Designed to make meaningful first impressions.",
    icon: "creditCard",
  },
  {
    id: "10",
    title: "UI/UX Design",
    description:
      "User-centered interface design for web and mobile. Intuitive, beautiful, and conversion-focused experiences.",
    icon: "smartphone",
  },
  {
    id: "11",
    title: "Motion Graphics",
    description:
      "Dynamic animations and video content that tell your story. Logo reveals, explainer videos, and social content.",
    icon: "play",
  },
  {
    id: "12",
    title: "Photo Editing",
    description:
      "Professional photo retouching, manipulation, and compositing. Transform ordinary images into extraordinary visuals.",
    icon: "camera",
  },
];

export const skills: Skill[] = [
  { name: "Adobe Photoshop", level: 95, icon: "photoshop" },
  { name: "Adobe Illustrator", level: 92, icon: "illustrator" },
  { name: "Adobe After Effects", level: 85, icon: "aftereffects" },
  { name: "Adobe XD", level: 88, icon: "xd" },
  { name: "Figma", level: 90, icon: "figma" },
  { name: "Canva", level: 80, icon: "canva" },
];
