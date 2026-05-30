"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, ContactInput } from "@/lib/validation/contact";
import { submitContactForm } from "@/app/actions/contact";
import { useState } from "react";
import { toast } from "sonner";
import { 
  Send, RefreshCw, Terminal, Mail, Code2, 
  Download, AlertCircle 
} from "lucide-react";
import { Github, Linkedin } from "@/components/icons";
import confetti from "canvas-confetti";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      honeypot: ""
    }
  });

  const onSubmit = async (data: ContactInput) => {
    setIsSubmitting(true);
    try {
      const response = await submitContactForm(data);
      if (response.success) {
        toast.success("Message Transmitted", {
          description: response.message
        });
        reset();
        
        // Trigger celebratory confetti explosion
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 },
          colors: ["#8b5cf6", "#6366f1", "#10b981", "#ffffff"]
        });
      } else {
        toast.error("Submission Failed", {
          description: response.message
        });
      }
    } catch (error) {
      const err = error as Error;
      toast.error("Unexpected Error", {
        description: err.message || "Something went wrong. Please try again."
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    {
      name: "Email",
      url: "mailto:preetsagar1002@gmail.com",
      value: "preetsagar1002@gmail.com",
      icon: Mail,
      color: "text-red-400 border-red-950/40 hover:border-red-500/50 bg-red-950/5"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/preet1002/",
      value: "linkedin.com/in/preetsagar",
      icon: Linkedin,
      color: "text-blue-400 border-blue-950/40 hover:border-blue-500/50 bg-blue-950/5"
    },
    {
      name: "GitHub",
      url: "https://github.com/Preet1002",
      value: "github.com/preetsagar",
      icon: Github,
      color: "text-violet-400 border-violet-950/40 hover:border-violet-500/50 bg-violet-950/5"
    },
    {
      name: "LeetCode",
      url: "https://leetcode.com/u/Preet1002/",
      value: "leetcode.com/preetsagar",
      icon: Code2,
      color: "text-amber-400 border-amber-950/40 hover:border-amber-500/50 bg-amber-950/5"
    }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
      {/* Social Info Column */}
      <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
        <div className="space-y-4">
          <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Let&apos;s Build Something Intelligent
          </h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            If you are looking for an engineer to optimize backend pipelines, train CNN models, develop context-aware RAG interfaces, or tackle algorithmic problem spaces, feel free to connect!
          </p>
        </div>

        {/* Social Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {socialLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className={`p-4 rounded-2xl border transition-all duration-300 group flex items-start gap-3 ${link.color}`}
              >
                <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div className="truncate">
                  <span className="block text-[10px] uppercase font-bold text-zinc-500 font-mono group-hover:text-zinc-300 transition-colors">
                    {link.name}
                  </span>
                  <span className="text-xs text-zinc-300 group-hover:text-white transition-colors truncate block mt-0.5">
                    {link.value}
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        {/* Resume Download CTA */}
        <div className="p-5 rounded-2xl border border-zinc-900 bg-zinc-950 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-500 font-bold">
              Document Artifact
            </span>
            <h4 className="text-xs font-bold text-white">Full Professional Resume</h4>
          </div>

          <a
            href="https://github.com/Preet1002/Resume"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              confetti({
                particleCount: 50,
                spread: 40,
                colors: ["#10b981", "#ffffff"]
              });
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-white text-black hover:bg-zinc-200 rounded-xl transition-all duration-300"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Resume PDF</span>
          </a>
        </div>
      </div>

      {/* Form Column */}
      <div className="lg:col-span-7 rounded-2xl border border-zinc-900 bg-zinc-950 p-6 sm:p-8 flex flex-col justify-between shadow-[0_0_40px_rgba(0,0,0,0.5)]">
        <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <div className="p-1 bg-zinc-900 border border-zinc-800 rounded">
              <Terminal className="w-4 h-4 text-violet-400" />
            </div>
            <span className="font-mono text-xs uppercase text-zinc-400 font-bold tracking-wide">
              Secure Message Portal
            </span>
          </div>
          <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 flex-1 flex flex-col justify-between">
          {/* Honeypot Spam Prevention field - hidden from screen but readable by bots */}
          <div className="absolute opacity-0 -z-50 pointer-events-none w-0 h-0 overflow-hidden">
            <label htmlFor="honeypot">Leave this field blank</label>
            <input
              id="honeypot"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register("honeypot")}
            />
          </div>

          {/* Name and Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-[10px] font-bold text-zinc-500 uppercase font-mono">
                Your Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="John Doe"
                aria-invalid={errors.name ? "true" : "false"}
                className={`w-full text-xs bg-zinc-900/60 border focus:border-zinc-700 outline-none rounded-xl p-3 text-zinc-300 transition-colors ${
                  errors.name ? "border-red-950/60 focus:border-red-500" : "border-zinc-900"
                }`}
                {...register("name")}
              />
              {errors.name && (
                <p className="text-[10px] text-red-400 font-mono mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="email" className="text-[10px] font-bold text-zinc-500 uppercase font-mono">
                Your Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="john@example.com"
                aria-invalid={errors.email ? "true" : "false"}
                className={`w-full text-xs bg-zinc-900/60 border focus:border-zinc-700 outline-none rounded-xl p-3 text-zinc-300 transition-colors ${
                  errors.email ? "border-red-950/60 focus:border-red-500" : "border-zinc-900"
                }`}
                {...register("email")}
              />
              {errors.email && (
                <p className="text-[10px] text-red-400 font-mono mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          {/* Subject */}
          <div className="space-y-1.5">
            <label htmlFor="subject" className="text-[10px] font-bold text-zinc-500 uppercase font-mono">
              Subject
            </label>
            <input
              id="subject"
              type="text"
              placeholder="Collaboration opportunity..."
              aria-invalid={errors.subject ? "true" : "false"}
              className={`w-full text-xs bg-zinc-900/60 border focus:border-zinc-700 outline-none rounded-xl p-3 text-zinc-300 transition-colors ${
                errors.subject ? "border-red-950/60 focus:border-red-500" : "border-zinc-900"
              }`}
              {...register("subject")}
            />
            {errors.subject && (
              <p className="text-[10px] text-red-400 font-mono mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.subject.message}
              </p>
            )}
          </div>

          {/* Message Content */}
          <div className="space-y-1.5 flex-1 flex flex-col">
            <label htmlFor="message" className="text-[10px] font-bold text-zinc-500 uppercase font-mono">
              Message Description
            </label>
            <textarea
              id="message"
              placeholder="Hi Preet, I would love to connect to discuss..."
              aria-invalid={errors.message ? "true" : "false"}
              rows={5}
              className={`w-full flex-1 text-xs bg-zinc-900/60 border focus:border-zinc-700 outline-none rounded-xl p-3 text-zinc-300 transition-colors resize-none min-h-[120px] ${
                errors.message ? "border-red-950/60 focus:border-red-500" : "border-zinc-900"
              }`}
              {...register("message")}
            />
            {errors.message && (
              <p className="text-[10px] text-red-400 font-mono mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.message.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 bg-white text-black font-semibold rounded-xl text-xs uppercase hover:bg-zinc-200 transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] disabled:opacity-50 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Transmitting Signals...</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Send Secure Message</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
