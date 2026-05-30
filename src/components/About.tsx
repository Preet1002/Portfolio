"use client";

import { Award, BookOpen, Calendar, Cpu, GraduationCap, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const timelineEvents = [
  {
    year: "2023 - Present",
    title: "B.Tech in Computer Science & Engineering",
    institution: "KIET Group of Institutions",
    description: "Deepening knowledge in core Computer Science concepts including Data Structures & Algorithms, Object-Oriented Programming, Database Systems, and System Design. Maintaining high academic standing while actively leading technical projects.",
    icon: GraduationCap,
    color: "from-violet-500 to-indigo-500",
  },
  {
    year: "2025",
    title: "AWS & Oracle Certifications",
    institution: "Amazon Web Services / Oracle Academy",
    description: "Expanded expertise in cloud systems and databases. Achieved AWS Certified Cloud Practitioner (demonstrating cloud competency) and Oracle Database Programming with SQL Certified status.",
    icon: Award,
    color: "from-amber-500 to-orange-500",
  },
  {
    year: "2024",
    title: "Full-Stack AI & Backend Engineering Projects",
    institution: "Independent Development",
    description: "Began building real-world applications. Created a context-aware Retrieval-Augmented Generation (RAG) system with Flask, a DeepFake CNN detection tool using Docker, and a high-performance Stock Exchange matching engine in FastAPI.",
    icon: Cpu,
    color: "from-emerald-500 to-teal-500",
  },
  {
    year: "2023",
    title: "Foundation of Problem-Solving",
    institution: "Coding Profiles & DSA",
    description: "Ignited a strong passion for competitive programming and software engineering. Solved over 300+ algorithmic problems on LeetCode in C++ and Python, focusing on optimizing execution complexity and data structure efficiencies.",
    icon: BookOpen,
    color: "from-rose-500 to-pink-500",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-black relative">
      {/* Background Gradients */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-violet-900/5 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col mb-16">
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono mb-2">01 / Profile</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">About Me</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-violet-500 to-indigo-500 mt-4 rounded-full" />
        </div>

        {/* Profile Card & Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
          
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col items-center lg:items-start"
          >
            {/* Styled Portrait Avatar Frame */}
            <div className="relative group w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden glassmorphism p-2 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-violet-500/10 via-transparent to-emerald-500/10 opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Dynamic Mock Avatar */}
              <div className="w-full h-full rounded-xl bg-zinc-950 flex flex-col items-center justify-center border border-zinc-800 relative z-10">
                <span className="font-mono text-5xl md:text-6xl text-violet-400 font-bold group-hover:scale-110 transition-transform duration-300">
                  {"<PS />"}
                </span>
                <span className="mt-4 font-mono text-zinc-500 text-xs">Preet Sagar</span>
              </div>

              {/* Glowing Ambient Backdrop */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-violet-600 to-emerald-500 opacity-20 blur-xl group-hover:opacity-45 transition duration-500 -z-10" />
            </div>

            <div className="mt-6 flex flex-col gap-2 font-mono text-xs text-zinc-400">
              <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-violet-400" /> Ghaziabad, UP, India</span>
              <span className="flex items-center gap-2"><GraduationCap className="w-4 h-4 text-emerald-400" /> KIET Group of Institutions</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-zinc-300"
          >
            <h3 className="text-xl md:text-2xl font-semibold text-white">
              Aspiring AI Engineer & Backend Developer
            </h3>
            
            <p className="leading-relaxed">
              I am a B.Tech Computer Science student at <strong className="text-white">KIET Group of Institutions</strong>. I specialize in developing intelligence-driven applications, system backends, and robust cloud pipelines. My primary focus lies at the intersection of AI capabilities and low-latency system architectures.
            </p>

            <p className="leading-relaxed">
              Driven by a deep interest in <strong className="text-violet-400">Retrieval-Augmented Generation (RAG)</strong>, <strong className="text-violet-400">Machine Learning</strong>, and <strong className="text-emerald-400">System Design</strong>, I aim to build services that make AI models highly responsive, production-ready, and contextual. I have a strong problem-solving foundation, backed by active programming practice and verified database & cloud credentials.
            </p>

            {/* Micro Highlights Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700/50 transition-colors">
                <span className="block text-2xl font-extrabold text-white">300+</span>
                <span className="text-xs text-zinc-500 font-mono uppercase tracking-wider">LeetCode Solved</span>
              </div>
              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700/50 transition-colors">
                <span className="block text-2xl font-extrabold text-white">2+</span>
                <span className="text-xs text-zinc-500 font-mono uppercase tracking-wider">Cloud/SQL Certs</span>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Timeline Journey Title */}
        <div className="text-center mb-16">
          <h3 className="text-xl md:text-3xl font-bold text-white tracking-tight">Academic & Professional Journey</h3>
          <p className="text-sm text-zinc-500 font-mono mt-2">Interactive roadmap of education and achievements</p>
        </div>

        {/* Timeline Content */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-zinc-800 -translate-x-1/2" />

          {/* Timeline Cards */}
          <div className="space-y-12">
            {timelineEvents.map((event, idx) => {
              const Icon = event.icon;
              const isEven = idx % 2 === 0;

              return (
                <div key={idx} className="relative flex flex-col md:flex-row items-start md:items-center">
                  
                  {/* Left / Right Card Container */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? "md:pr-12 md:text-right" : "md:pl-12 md:order-2"}`}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700/50 transition-all duration-300 relative group"
                    >
                      {/* Accent glow on hover */}
                      <div className={`absolute inset-0 bg-gradient-to-r ${event.color} opacity-0 group-hover:opacity-[0.03] rounded-2xl transition-opacity duration-300`} />

                      {/* Year badge */}
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono bg-zinc-950 border border-zinc-800 text-zinc-400 mb-3">
                        <Calendar className="w-3 h-3 text-violet-400" />
                        {event.year}
                      </span>

                      {/* Title & Organization */}
                      <h4 className="text-lg font-bold text-white mb-1 group-hover:text-violet-400 transition-colors">
                        {event.title}
                      </h4>
                      <h5 className="text-xs font-mono text-zinc-500 mb-3">{event.institution}</h5>

                      {/* Description */}
                      <p className="text-sm text-zinc-400 leading-relaxed">{event.description}</p>
                    </motion.div>
                  </div>

                  {/* Center Node Icon */}
                  <div className="absolute left-4 md:left-1/2 top-1 md:top-auto -translate-x-1/2 flex items-center justify-center z-10">
                    <motion.div
                      initial={{ scale: 0.5 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 300, damping: 20, delay: idx * 0.1 }}
                      className="w-10 h-10 rounded-full bg-zinc-950 border-2 border-zinc-800 flex items-center justify-center text-zinc-400 hover:border-violet-500 hover:text-white transition-colors cursor-pointer shadow-[0_0_15px_rgba(0,0,0,0.8)]"
                    >
                      <Icon className="w-5 h-5 text-violet-400" />
                    </motion.div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
