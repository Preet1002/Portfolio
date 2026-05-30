"use client";

import { useState, useEffect } from "react";
import { Award, CheckCircle2, Code2, ExternalLink, GitCommit, Globe, Zap } from "lucide-react";
import { Github } from "@/components/icons";
import { motion } from "framer-motion";

export default function LeetCodeStats() {
  const [stats, setStats] = useState({
    leetcode: {
      solved: 313,
      easy: 109,
      easyTotal: 946,
      medium: 168,
      mediumTotal: 2061,
      hard: 36,
      hardTotal: 937,
      contestRating: 1453,
      contestPercentile: "Top 61.32%",
      streak: 102
    },
    github: {
      repos: 10,
      followers: 5
    }
  });

  useEffect(() => {
    async function loadStats() {
      try {
        const res = await fetch("/api/stats");
        if (res.ok) {
          const data = await res.json();
          setStats(prev => ({
            leetcode: {
              ...prev.leetcode,
              solved: data.leetcode.solved,
              easy: data.leetcode.easy,
              easyTotal: data.leetcode.easyTotal,
              medium: data.leetcode.medium,
              mediumTotal: data.leetcode.mediumTotal,
              hard: data.leetcode.hard,
              hardTotal: data.leetcode.hardTotal,
            },
            github: {
              repos: data.github.repos,
              followers: data.github.followers
            }
          }));
        }
      } catch (e) {
        console.error("Error loading profile stats:", e);
      }
    }
    loadStats();
  }, []);

  const leetcodeStats = stats.leetcode;
  const githubStats = stats.github;

  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const totalSolved = leetcodeStats.solved || 1;
  const easyCount = leetcodeStats.easy;
  const mediumCount = leetcodeStats.medium;
  const hardCount = leetcodeStats.hard;

  const gap = 4;
  const easyLength = Math.max(((easyCount / totalSolved) * circumference) - gap, 0);
  const mediumLength = Math.max(((mediumCount / totalSolved) * circumference) - gap, 0);
  const hardLength = Math.max(((hardCount / totalSolved) * circumference) - gap, 0);

  const easyOffset = -2;
  const mediumOffset = -((easyCount / totalSolved) * circumference + 2);
  const hardOffset = -(((easyCount + mediumCount) / totalSolved) * circumference + 2);

  return (
    <section id="coding" className="py-24 bg-zinc-950/40 relative">
      <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-violet-900/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col mb-16">
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono mb-2">04 / Performance</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Coding Profiles & Statistics</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-violet-500 to-indigo-500 mt-4 rounded-full" />
        </div>

        {/* Outer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          
          {/* LeetCode Section Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 rounded-2xl border border-zinc-900 bg-zinc-950 p-6 flex flex-col justify-between"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="p-1 bg-zinc-900 border border-zinc-800 rounded">
                    <Code2 className="w-4 h-4 text-amber-500" />
                  </div>
                  <span className="font-mono text-xs uppercase text-zinc-400 font-bold tracking-wide">
                    LeetCode Profile Summary
                  </span>
                </div>
                <a
                  href="https://leetcode.com/u/Preet1002/" // Mock profile link
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold text-zinc-500 hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <span>Profile</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Solved metrics grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                
                {/* Radial Progress Ring Column */}
                <div className="md:col-span-5 flex flex-col items-center justify-center">
                  <div className="relative w-36 h-36">
                    {/* Ring background */}
                    <svg className="w-full h-full transform -rotate-90">
                      {/* Background track */}
                      <circle cx="72" cy="72" r="60" className="stroke-zinc-900 fill-transparent" strokeWidth="8" />
                      
                      {/* Easy Ring */}
                      {easyCount > 0 && (
                        <circle 
                          cx="72" 
                          cy="72" 
                          r="60" 
                          className="stroke-emerald-500 fill-transparent" 
                          strokeWidth="8" 
                          strokeDasharray={`${easyLength} ${circumference}`}
                          strokeDashoffset={easyOffset}
                          strokeLinecap="round"
                        />
                      )}

                      {/* Medium Ring */}
                      {mediumCount > 0 && (
                        <circle 
                          cx="72" 
                          cy="72" 
                          r="60" 
                          className="stroke-amber-500 fill-transparent" 
                          strokeWidth="8" 
                          strokeDasharray={`${mediumLength} ${circumference}`}
                          strokeDashoffset={mediumOffset}
                          strokeLinecap="round"
                        />
                      )}

                      {/* Hard Ring */}
                      {hardCount > 0 && (
                        <circle 
                          cx="72" 
                          cy="72" 
                          r="60" 
                          className="stroke-rose-500 fill-transparent" 
                          strokeWidth="8" 
                          strokeDasharray={`${hardLength} ${circumference}`}
                          strokeDashoffset={hardOffset}
                          strokeLinecap="round"
                        />
                      )}
                    </svg>
                    
                    {/* Center stats */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="text-3xl font-extrabold text-white">{leetcodeStats.solved}</span>
                      <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono font-bold">Solved</span>
                    </div>
                  </div>
                </div>

                {/* Linear details Column */}
                <div className="md:col-span-7 space-y-4">
                  
                  {/* Easy */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-emerald-400 font-semibold">Easy Problems</span>
                      <span className="text-zinc-500">{leetcodeStats.easy} / {leetcodeStats.easyTotal}</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                      <div 
                        style={{ width: `${(leetcodeStats.easy / leetcodeStats.easyTotal) * 100}%` }}
                        className="h-full bg-emerald-500"
                      />
                    </div>
                  </div>

                  {/* Medium */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-amber-400 font-semibold">Medium Problems</span>
                      <span className="text-zinc-500">{leetcodeStats.medium} / {leetcodeStats.mediumTotal}</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                      <div 
                        style={{ width: `${(leetcodeStats.medium / leetcodeStats.mediumTotal) * 100}%` }}
                        className="h-full bg-amber-500"
                      />
                    </div>
                  </div>

                  {/* Hard */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-rose-400 font-semibold">Hard Problems</span>
                      <span className="text-zinc-500">{leetcodeStats.hard} / {leetcodeStats.hardTotal}</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                      <div 
                        style={{ width: `${(leetcodeStats.hard / leetcodeStats.hardTotal) * 100}%` }}
                        className="h-full bg-rose-500"
                      />
                    </div>
                  </div>

                </div>

              </div>
            </div>

            {/* Quick Metrics Footer */}
            <div className="grid grid-cols-3 gap-4 pt-6 mt-8 border-t border-zinc-900 text-center font-mono">
              <div className="p-3 bg-zinc-900/40 rounded-xl border border-zinc-900">
                <span className="block text-lg font-bold text-white flex justify-center items-center gap-1">
                  <Zap className="w-4 h-4 text-amber-500" />
                  {leetcodeStats.streak}
                </span>
                <span className="text-[9px] text-zinc-500 uppercase font-bold">Max Streak</span>
              </div>
              <div className="p-3 bg-zinc-900/40 rounded-xl border border-zinc-900">
                <span className="block text-lg font-bold text-white flex justify-center items-center gap-1">
                  <Award className="w-4 h-4 text-violet-400" />
                  {leetcodeStats.contestRating}
                </span>
                <span className="text-[9px] text-zinc-500 uppercase font-bold">Contest Rating</span>
              </div>
              <div className="p-3 bg-zinc-900/40 rounded-xl border border-zinc-900">
                <span className="block text-lg font-bold text-white flex justify-center items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  {leetcodeStats.contestPercentile}
                </span>
                <span className="text-[9px] text-zinc-500 uppercase font-bold">Global Percentile</span>
              </div>
            </div>
          </motion.div>

          {/* GitHub Activity Section Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-5 rounded-2xl border border-zinc-900 bg-zinc-950 p-6 flex flex-col justify-between"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="p-1 bg-zinc-900 border border-zinc-800 rounded">
                    <Github className="w-4 h-4 text-violet-400" />
                  </div>
                  <span className="font-mono text-xs uppercase text-zinc-400 font-bold tracking-wide">
                    GitHub Activity Heatmap
                  </span>
                </div>
                <a
                  href="https://github.com/Preet1002" // Mock link
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold text-zinc-500 hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <span>@preetsagar</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Statistics list */}
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-zinc-900 text-xs font-mono">
                  <span className="text-zinc-500">Total Git Contributions</span>
                  <span className="font-bold text-white text-sm">300+ commits</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-zinc-900 text-xs font-mono">
                  <span className="text-zinc-500">Repositories Ingested</span>
                  <span className="font-bold text-white text-sm">{githubStats.repos} active repos</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-zinc-900 text-xs font-mono">
                  <span className="text-zinc-500">Most Used Languages</span>
                  <span className="font-bold text-white text-sm">Python, C++, JS</span>
                </div>

                <div className="pt-4 text-xs text-zinc-400 leading-relaxed">
                  Deeply active in open-source research and prototyping: committing machine learning utilities, docker templates, and microservices logic.
                </div>
              </div>
            </div>

            {/* Quick stats icon badges */}
            <div className="mt-8 flex gap-2">
              <div className="flex-1 p-3.5 rounded-xl border border-zinc-900 bg-zinc-900/20 text-center font-mono">
                <GitCommit className="w-4 h-4 text-violet-400 mx-auto mb-1.5" />
                <span className="block text-[10px] text-zinc-400 font-bold">Continuous Devs</span>
              </div>
              <div className="flex-1 p-3.5 rounded-xl border border-zinc-900 bg-zinc-900/20 text-center font-mono">
                <Globe className="w-4 h-4 text-emerald-400 mx-auto mb-1.5" />
                <span className="block text-[10px] text-zinc-400 font-bold">Deployments Ready</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
