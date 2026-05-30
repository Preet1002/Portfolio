"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Download, Send, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const words = [
  "Retrieval-Augmented Generation (RAG)",
  "Machine Learning Architectures",
  "Scalable Backend Systems",
  "High Performance APIs",
  "Cloud Infrastructures",
];

export default function Hero() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullText = words[currentWordIndex];

    if (isDeleting) {
      // Deleting text
      timer = setTimeout(() => {
        setDisplayedText((prev) => prev.slice(0, -1));
        setTypingSpeed(40);
      }, typingSpeed);
    } else {
      // Typing text
      timer = setTimeout(() => {
        setDisplayedText((prev) => currentFullText.slice(0, prev.length + 1));
        setTypingSpeed(100);
      }, typingSpeed);
    }

    // Handlers for switching typing/deleting states
    if (!isDeleting && displayedText === currentFullText) {
      // Pause at full text before deleting
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, 2500);
    } else if (isDeleting && displayedText === "") {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
      setTypingSpeed(150);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentWordIndex, typingSpeed]);

  const handleScrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden bg-black"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-violet-600/10 blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] rounded-full bg-emerald-600/5 blur-[120px] pointer-events-none z-0" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none z-0" />

      <div className="relative max-w-5xl mx-auto px-6 flex flex-col items-center text-center z-10">
        
        {/* Intro Chip */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-violet-300 mb-6 cursor-default hover:border-violet-500/50 transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Computer Science Undergraduate</span>
        </motion.div>

        {/* Large Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]"
        >
          Building Intelligent Systems <br />
          with <span className="gradient-text-purple">AI</span> and <span className="gradient-text-silver">Scalable Backend</span>
        </motion.h1>

        {/* Sub-header / Personal Branding */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-2xl font-mono text-zinc-300 tracking-wide mb-4"
        >
          <span className="text-violet-400 font-semibold">Preet Sagar</span>
          <span className="mx-3 text-zinc-600">•</span>
          <span>AI Engineer</span>
          <span className="mx-2 text-zinc-600">|</span>
          <span>Backend Developer</span>
          <span className="mx-2 text-zinc-600">|</span>
          <span>Problem Solver</span>
        </motion.div>

        {/* Short introduction */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-zinc-400 text-base md:text-lg max-w-2xl mb-8 leading-relaxed"
        >
          Computer Science student passionate about developing AI-powered applications, backend systems, and scalable software solutions.
        </motion.p>

        {/* Dynamic Typing Subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="h-8 font-mono text-sm md:text-base text-zinc-500 mb-12"
        >
          Focusing on:{" "}
          <span className="text-emerald-400 font-semibold border-r-2 border-emerald-400 pr-1 animate-pulse">
            {displayedText}
          </span>
        </motion.div>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <button
            onClick={() => handleScrollTo("#projects")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-black bg-white rounded-xl hover:bg-zinc-200 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:scale-[1.02]"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => handleScrollTo("#contact")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-zinc-900 border border-zinc-800 rounded-xl hover:border-zinc-700 hover:bg-zinc-950 transition-all duration-300 hover:scale-[1.02]"
          >
            <span>Contact Me</span>
            <Send className="w-4 h-4 text-zinc-400" />
          </button>

          <a
            href="https://github.com/Preet1002/Resume"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-zinc-400 hover:text-white transition-colors duration-300"
          >
            <Download className="w-4 h-4" />
            <span>Download Resume</span>
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block"
        >
          <button
            onClick={() => handleScrollTo("#about")}
            className="flex flex-col items-center gap-2 text-zinc-600 hover:text-zinc-400 transition-colors"
          >
            <span className="text-xs uppercase tracking-widest font-mono">Scroll to explore</span>
            <div className="w-6 h-10 border-2 border-zinc-800 rounded-full p-1 flex justify-center">
              <motion.div
                animate={{
                  y: [0, 12, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-1.5 h-1.5 bg-violet-500 rounded-full"
              />
            </div>
          </button>
        </motion.div>

      </div>
    </section>
  );
}
