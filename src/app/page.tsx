import ParticleBackground from "@/components/ParticleBackground";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import SkillsDashboard from "@/components/SkillsDashboard";
import LeetCodeStats from "@/components/LeetCodeStats";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import { Terminal } from "lucide-react";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* High performance particle canvas background layer */}
      <ParticleBackground />

      {/* Floating glassmorphic header navigation */}
      <Header />

      {/* Main Single Page Sections */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <SkillsDashboard />
        <LeetCodeStats />
        <Certifications />
        <Contact />
      </main>

      {/* Premium Footer */}
      <footer className="relative z-10 bg-black border-t border-zinc-900 py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo & copyright */}
          <div className="flex items-center gap-2 font-mono text-sm text-zinc-500">
            <Terminal className="w-4 h-4 text-violet-400" />
            <span>&copy; {new Date().getFullYear()} Preet Sagar. All rights reserved.</span>
          </div>

          {/* Quick links & status */}
          <div className="flex flex-col sm:flex-row items-center gap-6 text-xs font-mono text-zinc-600">
            <div className="flex items-center gap-6">
              <a href="#about" className="hover:text-zinc-400 transition-colors">About</a>
              <a href="#projects" className="hover:text-zinc-400 transition-colors">Projects</a>
              <a href="#skills" className="hover:text-zinc-400 transition-colors">Skills</a>
              <a href="#contact" className="hover:text-zinc-400 transition-colors">Contact</a>
            </div>
            
            {/* Vercel-style status dot */}
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-950 border border-zinc-900 text-zinc-500 hover:text-zinc-400 transition-colors">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>All Systems Operational</span>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}
