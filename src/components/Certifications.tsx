"use client";

import { useState } from "react";
import { CheckCircle2, ShieldCheck, Trophy, Users, Award as CertIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Cert {
  title: string;
  issuer: string;
  date: string;
  id: string;
  verificationUrl: string;
  desc: string;
  badgeColor: string;
}

const certsData: Cert[] = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    date: "Jan 2025",
    id: "AWS-CCP-1092837",
    verificationUrl: "https://drive.google.com/file/d/1dlMdu-AvCP3aD-fsexjR_YMrWSVuo2A_/view?usp=sharing",
    desc: "Validates overall understanding of AWS Cloud platform, including basic cloud concepts, services, security, architecture, pricing, and support models.",
    badgeColor: "text-orange-400 bg-orange-950/20 border-orange-900/50"
  },
  {
    title: "Oracle Database Programming with SQL",
    issuer: "Oracle Academy",
    date: "Dec 2024",
    id: "ORCL-SQL-8827361",
    verificationUrl: "https://drive.google.com/file/d/12B3zNeJcX5m574NNTG1jXDQGOahXSTTS/view?usp=sharing",
    desc: "Demonstrates capability to write queries, create/manage schema designs, join tables, format output data, implement ACID constraints, and manage indexing strategies.",
    badgeColor: "text-red-400 bg-red-950/20 border-red-900/50"
  }
];

const achievementsData = [
  {
    title: "Solved 300+ LeetCode Problems",
    desc: "Mastered algorithmic complexity patterns (DFS, BFS, DP, sorting, graphs) in C++ and Python, scoring in the top decile of competitive coding contest parameters.",
    icon: Trophy,
    accent: "text-amber-400"
  },
  {
    title: "Led Academic Project Teams",
    desc: "Directed project sprints for building deep CNN model containers and Flask context parsing endpoints, coordinating git workflows and deploy pipelines.",
    icon: Users,
    accent: "text-violet-400"
  },
  {
    title: "Coding Competitions & Events",
    desc: "Represented KIET CS department in multiple campus hackathons and inter-college programming matches, solving real-world challenges under constraints.",
    icon: CertIcon,
    accent: "text-emerald-400"
  }
];

export default function Certifications() {
  const [activeCert, setActiveCert] = useState<Cert | null>(null);

  return (
    <section id="certifications" className="py-24 bg-black relative">
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] rounded-full bg-violet-900/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono mb-2">05 / Credentials</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Certifications & Achievements</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-violet-500 to-indigo-500 mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Certifications column */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xl font-bold text-white font-mono flex items-center gap-2 mb-4">
              <CertIcon className="w-5 h-5 text-violet-400" />
              Professional Certifications
            </h3>

            <div className="space-y-4">
              {certsData.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-900 hover:border-zinc-800 transition-all duration-300 relative group cursor-pointer"
                  onClick={() => setActiveCert(cert)}
                >
                  <div className="flex items-start gap-4">
                    {/* Badge Icon */}
                    <div className={`p-3 rounded-xl border flex-shrink-0 ${cert.badgeColor}`}>
                      <ShieldCheck className="w-6 h-6" />
                    </div>

                    <div className="space-y-2">
                      <span className="text-[10px] font-mono text-zinc-500">{cert.issuer} • {cert.date}</span>
                      <h4 className="text-base font-bold text-white group-hover:text-violet-400 transition-colors">
                        {cert.title}
                      </h4>
                      <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2">
                        {cert.desc}
                      </p>
                      
                      <div className="flex items-center gap-2 pt-1.5 text-[10px] font-mono text-zinc-500">
                        <span>ID: {cert.id}</span>
                        <span>•</span>
                        <span className="text-violet-400 group-hover:underline">Click to view details</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Achievements column */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xl font-bold text-white font-mono flex items-center gap-2 mb-4">
              <Trophy className="w-5 h-5 text-emerald-400" />
              Milestone Achievements
            </h3>

            <div className="grid grid-cols-1 gap-4">
              {achievementsData.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="p-5 rounded-2xl bg-zinc-900/30 border border-zinc-900 hover:border-zinc-800 transition-colors duration-300 flex items-start gap-4"
                  >
                    <div className={`p-2.5 rounded-xl bg-zinc-950 border border-zinc-900 ${item.accent}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-white">{item.title}</h4>
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Credentials Detail Dialog Mockup */}
        <AnimatePresence>
          {activeCert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
              onClick={() => setActiveCert(null)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 15 }}
                className="w-full max-w-md p-6 rounded-2xl bg-zinc-950 border border-zinc-900 text-zinc-300 space-y-6"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-violet-400" />
                    <span className="font-mono text-xs font-bold text-zinc-500 uppercase">Credential Details</span>
                  </div>
                  <button 
                    onClick={() => setActiveCert(null)}
                    className="text-xs font-bold text-zinc-500 hover:text-white"
                  >
                    Close
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-bold text-white leading-snug">{activeCert.title}</h4>
                    <p className="text-xs text-zinc-500 font-mono mt-1">{activeCert.issuer}</p>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed bg-zinc-900/40 p-3 rounded-lg border border-zinc-900">
                    {activeCert.desc}
                  </p>

                  <div className="space-y-2 text-xs font-mono">
                    <div className="flex justify-between border-b border-zinc-900 py-1.5">
                      <span className="text-zinc-500">Issue Date:</span>
                      <span className="text-white">{activeCert.date}</span>
                    </div>
                    <div className="flex justify-between border-b border-zinc-900 py-1.5">
                      <span className="text-zinc-500">Credential ID:</span>
                      <span className="text-white">{activeCert.id}</span>
                    </div>
                    <div className="flex justify-between py-1.5">
                      <span className="text-zinc-500">Verification Status:</span>
                      <span className="text-emerald-400 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Verified
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button
                    onClick={() => setActiveCert(null)}
                    className="flex-1 py-2 text-xs font-semibold rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
                  >
                    Close Modal
                  </button>
                  <a
                    href={activeCert.verificationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2 text-xs font-semibold rounded-lg bg-white text-black hover:bg-zinc-200 text-center transition-colors"
                  >
                    Verify Credential
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
