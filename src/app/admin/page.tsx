"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Project, Category } from "@/types";
import { defaultProjects } from "@/data/projects";
import { compressImage } from "@/lib/imageUtils";
import { notifyDataChange } from "@/hooks/useSiteData";
import { getPortfolioData, savePortfolioData } from "@/lib/firebaseService";
import {
  LayoutDashboard, FolderPlus, Edit3, Trash2, Save,
  X, Plus, LogOut, Image as ImageIcon,
  Check, AlertCircle, User, Briefcase, Star,
  Wrench, MessageSquare, Type, Settings, Eye, FileText, Upload,
} from "lucide-react";
import Link from "next/link";

const categories: Category[] = [
  "Logos", "Branding", "Social Media", "Posters", "Flyers",
  "Product Mockups", "Packaging", "UI/UX", "Motion Graphics",
  "Photo Manipulation", "Thumbnails",
];

const defaultSiteData = {
  hero: {
    name: "Zain",
    headline1: "Graphic",
    headline2: "Designer &",
    headline3: "Creative Visual",
    headline4: "Artist",
    subtitle: "Premium graphic design portfolio. Transforming ideas into stunning visual experiences.",
    available: true,
  },
  about: {
    aboutText: "I'm a passionate graphic designer with over 8 years of experience crafting visual identities that resonate.",
    journeyText: "My design journey began with a deep fascination for visual storytelling.",
    philosophyText: "Great design is born at the intersection of aesthetics and strategy.",
    processText: "My creative process starts with deep listening — understanding your vision, goals, and audience.",
    yearsExperience: 8,
    projectsDone: 250,
    happyClients: 120,
    awards: 50,
  },
  contact: {
    email: "hello@zain.com",
    phone: "+1 (555) 123-4567",
    whatsapp: "+15551234567",
    linkedin: "https://linkedin.com/in/yourprofile",
    behance: "https://behance.net/yourprofile",
    instagram: "https://instagram.com/yourprofile",
    location: "New York, NY",
  },
  services: [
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
  ],
  skills: [
    { name: "Adobe Photoshop", level: 95 },
    { name: "Adobe Illustrator", level: 92 },
    { name: "Adobe After Effects", level: 85 },
    { name: "Adobe XD", level: 88 },
    { name: "Figma", level: 90 },
    { name: "Canva", level: 80 },
  ],
  testimonials: [
    { id: "1", name: "Sarah Johnson", role: "CEO", company: "Luxe Fashion", content: "Working with Zain was an absolute game-changer for our brand.", rating: 5 },
    { id: "2", name: "Michael Chen", role: "Marketing Director", company: "TechVentures", content: "Incredible ability to translate complex ideas into stunning visuals.", rating: 5 },
  ],
  experiences: [
    { id: "1", title: "Senior Graphic Designer", company: "Creative Agency", period: "2022 - Present", description: "Leading design projects for Fortune 500 clients." },
    { id: "2", title: "Graphic Designer", company: "Digital Marketing Agency", period: "2020 - 2022", description: "Created comprehensive brand identities for diverse clients." },
  ],
  navLinks: ["Home", "About", "Services", "Skills", "Portfolio", "Testimonials", "Experience", "Contact"],
  metaTitle: "Zain | Graphic Designer & Visual Artist",
  metaDescription: "Premium graphic design portfolio. Transforming ideas into stunning visual experiences.",
};

function loadSection(key: string, fallback: unknown) {
  if (typeof window === "undefined") return fallback;
  const saved = localStorage.getItem(`portfolio-${key}`);
  if (saved) {
    try { return JSON.parse(saved); } catch { return fallback; }
  }
  return fallback;
}

let allData: Record<string, unknown> = {};

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<"projects" | "hero" | "about" | "services" | "skills" | "testimonials" | "experience" | "contact" | "settings" | "cv">("projects");
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const [projects, setProjects] = useState<Project[]>(defaultProjects);
  const [hero, setHero] = useState(defaultSiteData.hero);
  const [about, setAbout] = useState(defaultSiteData.about);
  const [contact, setContact] = useState(defaultSiteData.contact);
  const [services, setServices] = useState<Array<{id: string; title: string; description: string}>>(defaultSiteData.services);
  const [skills, setSkills] = useState<Array<{name: string; level: number}>>(defaultSiteData.skills);
  const [testimonials, setTestimonials] = useState<Array<{id: string; name: string; role: string; company: string; content: string; rating: number}>>(defaultSiteData.testimonials);
  const [experiences, setExperiences] = useState<Array<{id: string; title: string; company: string; period: string; description: string}>>(defaultSiteData.experiences);
  const [metaTitle, setMetaTitle] = useState(defaultSiteData.metaTitle);
  const [metaDesc, setMetaDesc] = useState(defaultSiteData.metaDescription);
  const [cvFile, setCvFile] = useState("");
  const [cvName, setCvName] = useState("");

  useEffect(() => {
    (async () => {
      const remote = await getPortfolioData();
      if (remote) {
        allData = remote;
        if (remote.projects) setProjects(remote.projects as Project[]);
        if (remote.hero) setHero(remote.hero as typeof defaultSiteData.hero);
        if (remote.about) setAbout(remote.about as typeof defaultSiteData.about);
        if (remote.contact) setContact(remote.contact as typeof defaultSiteData.contact);
        if (remote.services) setServices(remote.services as Array<{id: string; title: string; description: string}>);
        if (remote.skills) setSkills(remote.skills as Array<{name: string; level: number}>);
        if (remote.testimonials) setTestimonials(remote.testimonials as Array<{id: string; name: string; role: string; company: string; content: string; rating: number}>);
        if (remote.experiences) setExperiences(remote.experiences as Array<{id: string; title: string; company: string; period: string; description: string}>);
        if (remote.metaTitle) setMetaTitle(remote.metaTitle as string);
        if (remote.metaDesc) setMetaDesc(remote.metaDesc as string);
        if (remote.cvFile) setCvFile(remote.cvFile as string);
        if (remote.cvName) setCvName(remote.cvName as string);
      }
    })();
  }, []);

  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState<Omit<Project, "id">>({ title: "", category: "Logos", description: "", client: "", year: new Date().getFullYear().toString(), tools: [], images: [], thumbnail: "", featured: false });
  const [toolInput, setToolInput] = useState("");

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2500);
  };

  const saveAll = async (extra?: Record<string, unknown>) => {
    const payload: Record<string, unknown> = {
      projects, hero, about, contact, services, skills, testimonials, experiences, metaTitle, metaDesc, cvFile, cvName,
      ...extra,
    };
    allData = payload;
    await savePortfolioData(payload);
    notifyDataChange();
  };

  const handleSaveProjects = async (updated: Project[]) => { setProjects(updated); await saveAll({ projects: updated }); showToast("Projects saved!"); };
  const handleSaveHero = async () => { await saveAll({ hero }); showToast("Hero section saved!"); };
  const handleSaveAbout = async () => { await saveAll({ about }); showToast("About section saved!"); };
  const handleSaveContact = async () => { await saveAll({ contact }); showToast("Contact saved!"); };
  const handleSaveServices = async () => { await saveAll({ services }); showToast("Services saved!"); };
  const handleSaveSkills = async () => { await saveAll({ skills }); showToast("Skills saved!"); };
  const handleSaveTestimonials = async () => { await saveAll({ testimonials }); showToast("Testimonials saved!"); };
  const handleSaveExperiences = async () => { await saveAll({ experiences }); showToast("Experience saved!"); };
  const handleSaveMeta = async () => { await saveAll({ metaTitle, metaDesc }); showToast("SEO settings saved!"); };
  const handleSaveCv = async () => { await saveAll({ cvFile, cvName }); showToast("CV saved!"); };

  const handleCreateProject = () => {
    const newProject: Project = { ...formData, id: Date.now().toString() };
    handleSaveProjects([...projects, newProject]);
    setIsCreating(false);
    setFormData({ title: "", category: "Logos", description: "", client: "", year: new Date().getFullYear().toString(), tools: [], images: [], thumbnail: "", featured: false });
  };

  const handleUpdateProject = () => {
    if (!editingProject) return;
    handleSaveProjects(projects.map((p) => p.id === editingProject.id ? { ...formData, id: editingProject.id } : p));
    setEditingProject(null);
    setFormData({ title: "", category: "Logos", description: "", client: "", year: new Date().getFullYear().toString(), tools: [], images: [], thumbnail: "", featured: false });
  };

  const handleDeleteProject = (id: string) => {
    if (confirm("Delete this project?")) handleSaveProjects(projects.filter((p) => p.id !== id));
  };

  const startEdit = (project: Project) => {
    setEditingProject(project);
    setFormData({ title: project.title, category: project.category, description: project.description, client: project.client || "", year: project.year, tools: project.tools, images: project.images, thumbnail: project.thumbnail, featured: project.featured || false });
  };

  const addTool = () => { if (toolInput.trim()) { setFormData({ ...formData, tools: [...formData.tools, toolInput.trim()] }); setToolInput(""); } };

  const tabs = [
    { key: "projects", label: "Projects", icon: <FolderPlus size={16} /> },
    { key: "hero", label: "Hero Section", icon: <Eye size={16} /> },
    { key: "about", label: "About", icon: <User size={16} /> },
    { key: "services", label: "Services", icon: <Wrench size={16} /> },
    { key: "skills", label: "Skills", icon: <Star size={16} /> },
    { key: "testimonials", label: "Testimonials", icon: <MessageSquare size={16} /> },
    { key: "experience", label: "Experience", icon: <Briefcase size={16} /> },
    { key: "contact", label: "Contact", icon: <Type size={16} /> },
    { key: "settings", label: "SEO & Meta", icon: <Settings size={16} /> },
    { key: "cv", label: "CV / Resume", icon: <FileText size={16} /> },
  ] as const;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white">
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className={`fixed top-4 right-4 z-50 px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 text-sm font-medium ${toast.type === "success" ? "bg-green-500 text-white" : "bg-red-500 text-white"}`}>
            {toast.type === "success" ? <Check size={16} /> : <AlertCircle size={16} />}
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex">
        <aside className="w-56 min-h-screen bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 p-4 sticky top-0 h-screen overflow-y-auto">
          <h1 className="text-lg font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent mb-1">Admin Panel</h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-6">Manage Zain Portfolio</p>
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${activeTab === tab.key ? "bg-purple-500/10 text-purple-600 dark:text-purple-400" : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"}`}>
                {tab.icon} {tab.label}
              </button>
            ))}
          </nav>
          <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-800">
            <Link href="/" className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all">
              <LogOut size={16} /> Back to Site
            </Link>
          </div>
        </aside>

        <main className="flex-1 p-6 max-w-5xl">
          {/* ===== PROJECTS TAB ===== */}
          {activeTab === "projects" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Projects ({projects.length})</h2>
                <button onClick={() => { setIsCreating(true); setFormData({ title: "", category: "Logos", description: "", client: "", year: new Date().getFullYear().toString(), tools: [], images: [], thumbnail: "", featured: false }); }}
                  className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl text-sm font-medium flex items-center gap-2 hover:shadow-lg transition-all">
                  <Plus size={16} /> New Project
                </button>
              </div>

              {(isCreating || editingProject) && (
                <div className="mb-6 p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-sm">{editingProject ? "Edit Project" : "New Project"}</h3>
                    <button onClick={() => { setIsCreating(false); setEditingProject(null); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"><X size={16} /></button>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div><label className="block text-xs font-medium mb-1">Title *</label><input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500" placeholder="Project title" /></div>
                    <div><label className="block text-xs font-medium mb-1">Category</label><select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value as Category })} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500">{categories.map((c) => <option key={c} value={c}>{c}</option>)}</select></div>
                    <div className="md:col-span-2"><label className="block text-xs font-medium mb-1">Description *</label><textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={2} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500 resize-none" placeholder="Project description" /></div>
                    <div><label className="block text-xs font-medium mb-1">Client</label><input type="text" value={formData.client} onChange={(e) => setFormData({ ...formData, client: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500" placeholder="Client name" /></div>
                    <div><label className="block text-xs font-medium mb-1">Year</label><input type="text" value={formData.year} onChange={(e) => setFormData({ ...formData, year: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500" placeholder="2024" /></div>
                    <div><label className="block text-xs font-medium mb-1">Tools (comma separated)</label><input type="text" value={formData.tools.join(", ")} onChange={(e) => setFormData({ ...formData, tools: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500" placeholder="Photoshop, Illustrator" /></div>
                    <div className="flex items-center"><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={formData.featured} onChange={(e) => setFormData({ ...formData, featured: e.target.checked })} className="w-4 h-4 rounded text-purple-500" /><span className="text-sm font-medium">Featured Project</span></label></div>
                  </div>

                  {/* Thumbnail Upload */}
                  <div className="mt-4">
                    <label className="block text-xs font-medium mb-2">Thumbnail Image</label>
                    <div className="flex items-center gap-4">
                      <label className="flex-1 flex items-center justify-center gap-2 px-4 py-8 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-purple-500 transition-all cursor-pointer bg-gray-50 dark:bg-gray-800/50">
                        <input type="file" accept="image/*" className="hidden" onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                            const result = await compressImage(file);
                          setFormData({ ...formData, thumbnail: result, images: formData.images.length === 0 ? [result] : formData.images });
                        }} />
                        <ImageIcon size={20} className="text-gray-400" />
                        <span className="text-sm text-gray-500">Click to upload thumbnail</span>
                      </label>
                      {formData.thumbnail && (
                        <div className="relative w-24 h-24 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700">
                          <img src={formData.thumbnail} alt="Thumbnail" className="w-full h-full object-cover" />
                          <button onClick={() => setFormData({ ...formData, thumbnail: "" })} className="absolute top-1 right-1 p-1 bg-black/50 rounded-full text-white hover:bg-red-500 transition-colors"><X size={12} /></button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Project Images Upload */}
                  <div className="mt-4">
                    <label className="block text-xs font-medium mb-2">Project Images ({formData.images.length} uploaded)</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {formData.images.map((img, idx) => (
                        <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 group">
                          <img src={img} alt={`Project ${idx + 1}`} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                            <button onClick={() => {
                              const updated = [...formData.images];
                              updated.splice(idx, 1);
                              setFormData({ ...formData, images: updated, thumbnail: idx === 0 ? (updated[0] || "") : formData.thumbnail });
                            }} className="p-2 bg-red-500 rounded-full text-white hover:bg-red-600 transition-colors"><Trash2 size={14} /></button>
                          </div>
                          {idx === 0 && <span className="absolute top-1 left-1 px-1.5 py-0.5 bg-purple-500 text-white text-[10px] rounded font-medium">Main</span>}
                        </div>
                      ))}
                      <label className="aspect-square rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-purple-500 transition-all cursor-pointer flex flex-col items-center justify-center gap-2 bg-gray-50 dark:bg-gray-800/50">
                        <input type="file" accept="image/*" multiple className="hidden" onChange={async (e) => {
                          const files = e.target.files;
                          if (!files) return;
                          for (const file of Array.from(files)) {
                          const result = await compressImage(file);
                            setFormData((prev) => {
                              const newImages = [...prev.images, result];
                              const newThumbnail = prev.thumbnail || (prev.images.length === 0 ? result : prev.thumbnail);
                              return { ...prev, images: newImages, thumbnail: newThumbnail };
                            });
                          }
                        }} />
                        <Plus size={20} className="text-gray-400" />
                        <span className="text-[10px] text-gray-400">Add Images</span>
                      </label>
                    </div>
                    <p className="text-[10px] text-gray-400 mt-2">Click + to add multiple images. First image is the main project image.</p>
                  </div>

                  <div className="flex gap-3 mt-4 pt-4 border-t border-gray-200 dark:border-gray-800">
                    <button onClick={editingProject ? handleUpdateProject : handleCreateProject} className="px-5 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl text-sm font-medium flex items-center gap-2 hover:shadow-lg transition-all"><Save size={14} /> {editingProject ? "Update" : "Create"}</button>
                    <button onClick={() => { setIsCreating(false); setEditingProject(null); }} className="px-5 py-2 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-all">Cancel</button>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                {projects.map((project, i) => (
                  <motion.div key={project.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-purple-500/30 transition-all">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 flex-shrink-0">
                      {project.thumbnail && project.thumbnail.startsWith("data:") ? (
                        <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center"><ImageIcon size={16} className="text-gray-400" /></div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-sm truncate">{project.title}</h3>
                        {project.featured && <span className="px-1.5 py-0.5 rounded bg-orange-500/10 text-orange-500 text-[10px]">Featured</span>}
                        <span className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-500 text-[10px]">{project.images.length} imgs</span>
                      </div>
                      <p className="text-xs text-gray-500 truncate">{project.category} &bull; {project.year}</p>
                    </div>
                    <div className="flex gap-1">
                      <button onClick={() => startEdit(project)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-purple-500 transition-all"><Edit3 size={14} /></button>
                      <button onClick={() => handleDeleteProject(project.id)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-red-500 transition-all"><Trash2 size={14} /></button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* ===== HERO TAB ===== */}
          {activeTab === "hero" && (
            <div>
              <h2 className="text-xl font-bold mb-6">Hero Section</h2>
              <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div><label className="block text-xs font-medium mb-1">Your Name</label><input type="text" value={hero.name} onChange={(e) => setHero({ ...hero, name: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500" /></div>
                  <div className="flex items-center"><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={hero.available} onChange={(e) => setHero({ ...hero, available: e.target.checked })} className="w-4 h-4 rounded text-purple-500" /><span className="text-sm font-medium">Available for projects badge</span></label></div>
                </div>
                <div><label className="block text-xs font-medium mb-1">Headline Line 1</label><input type="text" value={hero.headline1} onChange={(e) => setHero({ ...hero, headline1: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500" /></div>
                <div><label className="block text-xs font-medium mb-1">Headline Line 2</label><input type="text" value={hero.headline2} onChange={(e) => setHero({ ...hero, headline2: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500" /></div>
                <div><label className="block text-xs font-medium mb-1">Headline Line 3 (gradient)</label><input type="text" value={hero.headline3} onChange={(e) => setHero({ ...hero, headline3: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500" /></div>
                <div><label className="block text-xs font-medium mb-1">Headline Line 4 (gradient)</label><input type="text" value={hero.headline4} onChange={(e) => setHero({ ...hero, headline4: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500" /></div>
                <div><label className="block text-xs font-medium mb-1">Subtitle / Description</label><textarea value={hero.subtitle} onChange={(e) => setHero({ ...hero, subtitle: e.target.value })} rows={2} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500 resize-none" /></div>
                <button onClick={handleSaveHero} className="px-5 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl text-sm font-medium flex items-center gap-2 hover:shadow-lg transition-all"><Save size={14} /> Save Hero</button>
              </div>
            </div>
          )}

          {/* ===== ABOUT TAB ===== */}
          {activeTab === "about" && (
            <div>
              <h2 className="text-xl font-bold mb-6">About Section</h2>
              <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div><label className="block text-xs font-medium mb-1">Years Experience</label><input type="number" value={about.yearsExperience} onChange={(e) => setAbout({ ...about, yearsExperience: +e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500" /></div>
                  <div><label className="block text-xs font-medium mb-1">Projects Done</label><input type="number" value={about.projectsDone} onChange={(e) => setAbout({ ...about, projectsDone: +e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500" /></div>
                  <div><label className="block text-xs font-medium mb-1">Happy Clients</label><input type="number" value={about.happyClients} onChange={(e) => setAbout({ ...about, happyClients: +e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500" /></div>
                  <div><label className="block text-xs font-medium mb-1">Awards</label><input type="number" value={about.awards} onChange={(e) => setAbout({ ...about, awards: +e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500" /></div>
                </div>
                <div><label className="block text-xs font-medium mb-1">About Text</label><textarea value={about.aboutText} onChange={(e) => setAbout({ ...about, aboutText: e.target.value })} rows={3} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500 resize-none" /></div>
                <div><label className="block text-xs font-medium mb-1">Journey Text</label><textarea value={about.journeyText} onChange={(e) => setAbout({ ...about, journeyText: e.target.value })} rows={3} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500 resize-none" /></div>
                <div><label className="block text-xs font-medium mb-1">Philosophy Text</label><textarea value={about.philosophyText} onChange={(e) => setAbout({ ...about, philosophyText: e.target.value })} rows={3} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500 resize-none" /></div>
                <div><label className="block text-xs font-medium mb-1">Process Text</label><textarea value={about.processText} onChange={(e) => setAbout({ ...about, processText: e.target.value })} rows={3} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500 resize-none" /></div>
                <button onClick={handleSaveAbout} className="px-5 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl text-sm font-medium flex items-center gap-2 hover:shadow-lg transition-all"><Save size={14} /> Save About</button>
              </div>
            </div>
          )}

          {/* ===== SERVICES TAB ===== */}
          {activeTab === "services" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Services ({services.length})</h2>
                <button onClick={() => setServices([...services, { id: Date.now().toString(), title: "New Service", description: "Service description" }])} className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl text-sm font-medium flex items-center gap-2 hover:shadow-lg transition-all"><Plus size={16} /> Add Service</button>
              </div>
              <div className="space-y-3">
                {services.map((s, i) => (
                  <div key={s.id} className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                    <div className="flex items-center gap-3">
                      <div className="flex-1"><input type="text" value={s.title} onChange={(e) => { const updated = [...services]; updated[i] = { ...s, title: e.target.value }; setServices(updated); }} className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm font-bold focus:outline-none focus:border-purple-500 mb-2" placeholder="Service title" /></div>
                      <button onClick={() => setServices(services.filter((_, idx) => idx !== i))} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-red-500"><Trash2 size={14} /></button>
                    </div>
                    <textarea value={s.description} onChange={(e) => { const updated = [...services]; updated[i] = { ...s, description: e.target.value }; setServices(updated); }} rows={2} className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs focus:outline-none focus:border-purple-500 resize-none" placeholder="Description" />
                  </div>
                ))}
              </div>
              <button onClick={handleSaveServices} className="mt-4 px-5 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl text-sm font-medium flex items-center gap-2 hover:shadow-lg transition-all"><Save size={14} /> Save Services</button>
            </div>
          )}

          {/* ===== SKILLS TAB ===== */}
          {activeTab === "skills" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Skills ({skills.length})</h2>
                <button onClick={() => setSkills([...skills, { name: "New Skill", level: 80 }])} className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl text-sm font-medium flex items-center gap-2 hover:shadow-lg transition-all"><Plus size={16} /> Add Skill</button>
              </div>
              <div className="space-y-3">
                {skills.map((s, i) => (
                  <div key={i} className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 flex items-center gap-4">
                    <input type="text" value={s.name} onChange={(e) => { const updated = [...skills]; updated[i] = { ...s, name: e.target.value }; setSkills(updated); }} className="flex-1 px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm font-medium focus:outline-none focus:border-purple-500" placeholder="Skill name" />
                    <input type="number" min={0} max={100} value={s.level} onChange={(e) => { const updated = [...skills]; updated[i] = { ...s, level: +e.target.value }; setSkills(updated); }} className="w-20 px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm text-center focus:outline-none focus:border-purple-500" />
                    <span className="text-xs text-gray-400">%</span>
                    <button onClick={() => setSkills(skills.filter((_, idx) => idx !== i))} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-red-500"><Trash2 size={14} /></button>
                  </div>
                ))}
              </div>
              <button onClick={handleSaveSkills} className="mt-4 px-5 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl text-sm font-medium flex items-center gap-2 hover:shadow-lg transition-all"><Save size={14} /> Save Skills</button>
            </div>
          )}

          {/* ===== TESTIMONIALS TAB ===== */}
          {activeTab === "testimonials" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Testimonials ({testimonials.length})</h2>
                <button onClick={() => setTestimonials([...testimonials, { id: Date.now().toString(), name: "Client Name", role: "Role", company: "Company", content: "Testimonial text...", rating: 5 }])} className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl text-sm font-medium flex items-center gap-2 hover:shadow-lg transition-all"><Plus size={16} /> Add Testimonial</button>
              </div>
              <div className="space-y-3">
                {testimonials.map((t, i) => (
                  <div key={t.id} className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                    <div className="grid md:grid-cols-3 gap-3 mb-3">
                      <input type="text" value={t.name} onChange={(e) => { const u = [...testimonials]; u[i] = { ...t, name: e.target.value }; setTestimonials(u); }} className="px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm font-medium focus:outline-none focus:border-purple-500" placeholder="Name" />
                      <input type="text" value={t.role} onChange={(e) => { const u = [...testimonials]; u[i] = { ...t, role: e.target.value }; setTestimonials(u); }} className="px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500" placeholder="Role" />
                      <input type="text" value={t.company} onChange={(e) => { const u = [...testimonials]; u[i] = { ...t, company: e.target.value }; setTestimonials(u); }} className="px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500" placeholder="Company" />
                    </div>
                    <textarea value={t.content} onChange={(e) => { const u = [...testimonials]; u[i] = { ...t, content: e.target.value }; setTestimonials(u); }} rows={2} className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs focus:outline-none focus:border-purple-500 resize-none mb-3" placeholder="Testimonial text" />
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400">Rating:</span>
                        <select value={t.rating} onChange={(e) => { const u = [...testimonials]; u[i] = { ...t, rating: +e.target.value }; setTestimonials(u); }} className="px-2 py-1 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs focus:outline-none focus:border-purple-500">
                          {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} Stars</option>)}
                        </select>
                      </div>
                      <button onClick={() => setTestimonials(testimonials.filter((_, idx) => idx !== i))} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-red-500"><Trash2 size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={handleSaveTestimonials} className="mt-4 px-5 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl text-sm font-medium flex items-center gap-2 hover:shadow-lg transition-all"><Save size={14} /> Save Testimonials</button>
            </div>
          )}

          {/* ===== EXPERIENCE TAB ===== */}
          {activeTab === "experience" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Experience ({experiences.length})</h2>
                <button onClick={() => setExperiences([...experiences, { id: Date.now().toString(), title: "Job Title", company: "Company", period: "2024 - Present", description: "Description" }])} className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl text-sm font-medium flex items-center gap-2 hover:shadow-lg transition-all"><Plus size={16} /> Add Experience</button>
              </div>
              <div className="space-y-3">
                {experiences.map((exp, i) => (
                  <div key={exp.id} className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                    <div className="grid md:grid-cols-2 gap-3 mb-3">
                      <input type="text" value={exp.title} onChange={(e) => { const u = [...experiences]; u[i] = { ...exp, title: e.target.value }; setExperiences(u); }} className="px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm font-medium focus:outline-none focus:border-purple-500" placeholder="Job title" />
                      <input type="text" value={exp.company} onChange={(e) => { const u = [...experiences]; u[i] = { ...exp, company: e.target.value }; setExperiences(u); }} className="px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500" placeholder="Company" />
                    </div>
                    <input type="text" value={exp.period} onChange={(e) => { const u = [...experiences]; u[i] = { ...exp, period: e.target.value }; setExperiences(u); }} className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs focus:outline-none focus:border-purple-500 mb-3" placeholder="2022 - Present" />
                    <textarea value={exp.description} onChange={(e) => { const u = [...experiences]; u[i] = { ...exp, description: e.target.value }; setExperiences(u); }} rows={2} className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs focus:outline-none focus:border-purple-500 resize-none mb-3" placeholder="Description" />
                    <div className="flex justify-end"><button onClick={() => setExperiences(experiences.filter((_, idx) => idx !== i))} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-red-500"><Trash2 size={14} /></button></div>
                  </div>
                ))}
              </div>
              <button onClick={handleSaveExperiences} className="mt-4 px-5 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl text-sm font-medium flex items-center gap-2 hover:shadow-lg transition-all"><Save size={14} /> Save Experience</button>
            </div>
          )}

          {/* ===== CONTACT TAB ===== */}
          {activeTab === "contact" && (
            <div>
              <h2 className="text-xl font-bold mb-6">Contact Information</h2>
              <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div><label className="block text-xs font-medium mb-1">Email</label><input type="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500" /></div>
                  <div><label className="block text-xs font-medium mb-1">Phone</label><input type="text" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500" /></div>
                  <div><label className="block text-xs font-medium mb-1">WhatsApp Number</label><input type="text" value={contact.whatsapp} onChange={(e) => setContact({ ...contact, whatsapp: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500" /></div>
                  <div><label className="block text-xs font-medium mb-1">Location</label><input type="text" value={contact.location} onChange={(e) => setContact({ ...contact, location: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500" /></div>
                  <div><label className="block text-xs font-medium mb-1">LinkedIn URL</label><input type="url" value={contact.linkedin} onChange={(e) => setContact({ ...contact, linkedin: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500" /></div>
                  <div><label className="block text-xs font-medium mb-1">Behance URL</label><input type="url" value={contact.behance} onChange={(e) => setContact({ ...contact, behance: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500" /></div>
                  <div><label className="block text-xs font-medium mb-1">Instagram URL</label><input type="url" value={contact.instagram} onChange={(e) => setContact({ ...contact, instagram: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500" /></div>
                </div>
                <button onClick={handleSaveContact} className="px-5 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl text-sm font-medium flex items-center gap-2 hover:shadow-lg transition-all"><Save size={14} /> Save Contact</button>
              </div>
            </div>
          )}

          {/* ===== SEO & META TAB ===== */}
          {activeTab === "settings" && (
            <div>
              <h2 className="text-xl font-bold mb-6">SEO & Meta Settings</h2>
              <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 space-y-4">
                <div><label className="block text-xs font-medium mb-1">Meta Title</label><input type="text" value={metaTitle} onChange={(e) => setMetaTitle(e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500" /></div>
                <div><label className="block text-xs font-medium mb-1">Meta Description</label><textarea value={metaDesc} onChange={(e) => setMetaDesc(e.target.value)} rows={3} className="w-full px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm focus:outline-none focus:border-purple-500 resize-none" /></div>
                <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800 text-xs text-gray-500">
                  <p className="font-medium mb-2">Stats Overview:</p>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div><span className="text-lg font-bold text-purple-500">{projects.length}</span><br />Projects</div>
                    <div><span className="text-lg font-bold text-pink-500">{skills.length}</span><br />Skills</div>
                    <div><span className="text-lg font-bold text-orange-500">{testimonials.length}</span><br />Testimonials</div>
                  </div>
                </div>
                <button onClick={handleSaveMeta} className="px-5 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl text-sm font-medium flex items-center gap-2 hover:shadow-lg transition-all"><Save size={14} /> Save SEO Settings</button>
              </div>
            </div>
          )}

          {activeTab === "cv" && (
            <div>
              <h2 className="text-xl font-bold mb-6">CV / Resume</h2>
              <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 space-y-4">
                <p className="text-sm text-gray-500 dark:text-gray-400">Upload your CV (PDF). Visitors will be able to download it from the &quot;Download CV&quot; button on the site.</p>
                <label className="flex items-center justify-center gap-2 px-4 py-10 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-purple-500 transition-all cursor-pointer bg-gray-50 dark:bg-gray-800/50">
                  <input type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = (ev) => {
                      setCvFile(ev.target?.result as string);
                      setCvName(file.name);
                    };
                    reader.readAsDataURL(file);
                  }} />
                  <Upload size={24} className="text-gray-400" />
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{cvName || "Click to upload CV"}</p>
                    <p className="text-xs text-gray-400 mt-1">PDF, DOC, or DOCX</p>
                  </div>
                </label>
                {cvFile && (
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                    <FileText size={20} className="text-green-500" />
                    <span className="text-sm text-green-700 dark:text-green-400 flex-1">{cvName}</span>
                    <button onClick={() => { setCvFile(""); setCvName(""); }} className="p-1 rounded-full hover:bg-green-200 dark:hover:bg-green-800 transition-colors"><X size={14} /></button>
                  </div>
                )}
                <button onClick={handleSaveCv} className="px-5 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl text-sm font-medium flex items-center gap-2 hover:shadow-lg transition-all"><Save size={14} /> Save CV</button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
