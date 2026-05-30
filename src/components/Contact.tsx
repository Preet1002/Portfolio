"use client";

import ContactForm from "@/components/contact/contact-form";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-zinc-950/40 relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-violet-900/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono mb-2">06 / Collaboration</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Get In Touch</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-violet-500 to-indigo-500 mt-4 rounded-full" />
        </div>

        <ContactForm />

      </div>
    </section>
  );
}
