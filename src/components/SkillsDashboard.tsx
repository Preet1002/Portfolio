"use client";

import { useState } from "react";
import { Search, Code2, Brain, Database, Wrench, HelpCircle, Terminal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Skill {
  name: string;
  level: number; // percentage
  category: "programming" | "ml" | "backend" | "tools" | "concepts";
  description: string;
}

const skillsData: Skill[] = [
  // Programming
  { name: "C++", level: 90, category: "programming", description: "Core language for solving algorithms and matching engine development." },
  { name: "Python", level: 88, category: "programming", description: "Primary scripting tool for deep learning pipelines, RAG, and microservices." },
  { name: "JavaScript", level: 80, category: "programming", description: "Used for creating frontend visual dashboards and asynchronous scriptings." },

  // Machine Learning
  { name: "TensorFlow", level: 78, category: "ml", description: "Developing, training, and building deep CNN models for image/video classification." },
  { name: "Scikit-learn", level: 82, category: "ml", description: "Regression, clustering, classifier models, and feature extraction." },
  { name: "Pandas", level: 85, category: "ml", description: "Data wrangling, cleansing, aggregations, and frame operations." },
  { name: "NumPy", level: 88, category: "ml", description: "Matrix calculations, mathematical array processes, and neural nodes." },
  { name: "Computer Vision", level: 75, category: "ml", description: "OpenCV operations, video keyframe extractions, and facial landmark mappings." },

  // Backend & Databases
  { name: "FastAPI", level: 86, category: "backend", description: "Asynchronous backend APIs with auto-generated Swagger documentation." },
  { name: "Flask", level: 84, category: "backend", description: "Micro-framework used for RAG inference gates and system integrations." },
  { name: "MySQL", level: 80, category: "backend", description: "Relational schema layouts, query writing, indexing, and transaction safety." },
  { name: "REST APIs", level: 90, category: "backend", description: "Standard architecture, serialization formats, validation, and endpoint design." },

  // Tools
  { name: "Docker", level: 80, category: "tools", description: "Containerizing backend environments and ML model execution containers." },
  { name: "Git", level: 85, category: "tools", description: "Distributed code versioning, repository merging, and branching flow." },
  { name: "Jupyter Notebook", level: 90, category: "tools", description: "Interactive prototyping, model testing, and data exploratory reports." },
  { name: "VS Code", level: 92, category: "tools", description: "Primary IDE optimized with custom extensions for python, compiler, and web." },

  // Concepts
  { name: "Data Structures & Algorithms", level: 88, category: "concepts", description: "Sorting, trees, dynamic programming, vectors, and graph search layouts." },
  { name: "Object-Oriented Programming", level: 85, category: "concepts", description: "Classes, abstraction, polymorphism, encapsulation, and inheritance paradigms." },
  { name: "CNNs", level: 80, category: "concepts", description: "Convolution grids, pooling layers, activations, and keyframe scans." },
  { name: "System Design", level: 78, category: "concepts", description: "Load balancers, architectural diagrams, REST configurations, and caching rules." }
];

const categories = [
  { id: "all", name: "All Skills", icon: Terminal },
  { id: "programming", name: "Programming", icon: Code2 },
  { id: "ml", name: "Machine Learning", icon: Brain },
  { id: "backend", name: "Backend & DBs", icon: Database },
  { id: "tools", name: "Tools", icon: Wrench },
  { id: "concepts", name: "Concepts", icon: HelpCircle }
];

export default function SkillsDashboard() {
  const [selectedCat, setSelectedCat] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredSkill, setHoveredSkill] = useState<Skill | null>(null);

  // Filter skills
  const filteredSkills = skillsData.filter((skill) => {
    const matchesCategory = selectedCat === "all" || skill.category === selectedCat;
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          skill.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="skills" className="py-24 bg-black relative">
      <div className="absolute top-1/3 left-10 w-[300px] h-[300px] rounded-full bg-emerald-900/5 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col mb-16">
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono mb-2">03 / Capabilities</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Technical Skills</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-violet-500 to-indigo-500 mt-4 rounded-full" />
        </div>

        {/* Search & Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 border-b border-zinc-900 pb-8">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1.5 max-w-full overflow-x-auto no-scrollbar py-1">
            {categories.map((cat) => {
              const CatIcon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCat(cat.id)}
                  className={`px-4 py-2 text-xs font-semibold rounded-xl border flex items-center gap-2 cursor-pointer transition-all duration-200 ${
                    selectedCat === cat.id
                      ? "bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.15)]"
                      : "bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700"
                  }`}
                >
                  <CatIcon className="w-3.5 h-3.5" />
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Search skills or concepts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs bg-zinc-950 border border-zinc-900 focus:border-zinc-700 outline-none rounded-xl text-zinc-300 transition-colors"
            />
          </div>

        </div>

        {/* Skills Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Skills Grid */}
          <div className="lg:col-span-8">
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <AnimatePresence mode="popLayout">
                {filteredSkills.map((skill, idx) => (
                  <motion.div
                    key={skill.name}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    onMouseEnter={() => setHoveredSkill(skill)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className="p-5 rounded-2xl bg-zinc-900/40 border border-zinc-900 hover:border-zinc-800 transition-all duration-300 group cursor-pointer relative"
                  >
                    {/* Progress percentage overlay glow */}
                    <div className="absolute top-4 right-4 text-xs font-mono font-bold text-zinc-500 group-hover:text-violet-400 transition-colors">
                      {skill.level}%
                    </div>

                    <h4 className="text-base font-bold text-white mb-3 flex items-center gap-2 group-hover:text-violet-400 transition-colors">
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                      {skill.name}
                    </h4>

                    {/* Progress Bar Container */}
                    <div className="h-1.5 w-full bg-zinc-950 rounded-full overflow-hidden border border-zinc-900">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: idx * 0.05 }}
                        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 group-hover:from-violet-400 group-hover:to-emerald-400 transition-all duration-300"
                      />
                    </div>

                    <p className="text-[11px] text-zinc-500 font-mono mt-3 line-clamp-1 group-hover:text-zinc-400 transition-colors">
                      {skill.description}
                    </p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {filteredSkills.length === 0 && (
              <div className="text-center font-mono text-xs text-zinc-600 py-12">
                No matching skills found for query: &quot;{searchQuery}&quot;
              </div>
            )}
          </div>

          {/* Interactive Info Sidebar */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-900 min-h-[250px] flex flex-col justify-between shadow-[0_0_30px_rgba(0,0,0,0.3)]">
              
              <div className="space-y-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 font-bold block pb-3 border-b border-zinc-900">
                  Skill Details Inspector
                </span>

                <AnimatePresence mode="wait">
                  {hoveredSkill ? (
                    <motion.div
                      key={hoveredSkill.name}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.15 }}
                      className="space-y-4"
                    >
                      <div>
                        <h4 className="text-xl font-bold text-white">{hoveredSkill.name}</h4>
                        <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-violet-400">
                          {hoveredSkill.category}
                        </span>
                      </div>

                      <p className="text-sm text-zinc-400 leading-relaxed font-sans">
                        {hoveredSkill.description}
                      </p>

                      <div className="space-y-1.5 pt-2">
                        <div className="flex justify-between text-xs font-mono text-zinc-500">
                          <span>Proficiency Quotient</span>
                          <span className="font-bold text-white">{hoveredSkill.level}%</span>
                        </div>
                        <div className="h-1 w-full bg-zinc-900 rounded-full overflow-hidden">
                          <div 
                            style={{ width: `${hoveredSkill.level}%` }}
                            className="h-full bg-gradient-to-r from-violet-500 to-emerald-400"
                          />
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-8 text-xs font-mono text-zinc-600 flex flex-col items-center gap-3"
                    >
                      <Brain className="w-10 h-10 text-zinc-800 animate-pulse" />
                      <span>Hover over a skill block on the left to inspect detailed applications.</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Extra branding note */}
              <div className="mt-8 pt-4 border-t border-zinc-900 text-[10px] font-mono text-zinc-500 leading-relaxed">
                Skill metrics reflect personal competency and practical experience across academic and engineering projects.
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
