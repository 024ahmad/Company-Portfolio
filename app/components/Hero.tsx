"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Bot, Code2, Zap } from "lucide-react";
import StatCounter, { StatStatic } from "./StatCounter";

function scrollToContact(e: React.MouseEvent<HTMLAnchorElement>) {
  const target = document.getElementById("contact");
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  // Update the URL hash without the default jump.
  history.replaceState(null, "", "#contact");
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24"
    >
      {/* Animated grid */}
      <div className="absolute inset-0 bg-grid" />

      {/* Floating orbs */}
      <div
        className="orb animate-pulse-glow"
        style={{
          width: 500,
          height: 500,
          background: "#8b5cf6",
          top: "-100px",
          left: "-100px",
        }}
      />
      <div
        className="orb animate-float-slow"
        style={{
          width: 400,
          height: 400,
          background: "#06b6d4",
          bottom: "-50px",
          right: "-50px",
          animationDelay: "2s",
        }}
      />
      <div
        className="orb animate-float"
        style={{
          width: 300,
          height: 300,
          background: "#10b981",
          top: "40%",
          right: "20%",
          opacity: 0.3,
        }}
      />

      {/* Floating tech badges (3D feel) */}
      <FloatingBadge
        icon={<Code2 size={18} />}
        label="Fullstack"
        className="left-[8%] top-[28%] hidden lg:flex"
        delay={0.4}
      />
      <FloatingBadge
        icon={<Bot size={18} />}
        label="Agentic AI"
        className="right-[10%] top-[22%] hidden lg:flex"
        delay={0.6}
      />
      <FloatingBadge
        icon={<Zap size={18} />}
        label="AI Chatbots"
        className="left-[12%] bottom-[20%] hidden lg:flex"
        delay={0.8}
      />
      <FloatingBadge
        icon={<Sparkles size={18} />}
        label="UI/UX"
        className="right-[8%] bottom-[24%] hidden lg:flex"
        delay={1.0}
      />

      <div className="container-x relative z-10 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-sm text-zinc-300">
            Available for new projects — 2026
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05]"
        >
          We build <span className="gradient-text">AI-powered</span>
          <br />
          digital products
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-zinc-400 leading-relaxed"
        >
          DevSphere Solution is a next-gen startup crafting agentic AI systems,
          intelligent chatbots, and full-stack web applications for forward-thinking
          businesses.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#contact"
            onClick={scrollToContact}
            className="btn-primary group"
          >
            Book Free Strategy Call
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
          <a href="#projects" className="btn-secondary">
            View our work
          </a>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
        >
          <StatCounter value={10} suffix="+" label="Projects Delivered" />
          <StatCounter value={8} suffix="+" label="Happy Clients" />
          <StatCounter value={5} suffix="+" label="AI Systems Built" />
          <StatStatic value="24/7" label="Support" />
        </motion.div>
      </div>
    </section>
  );
}

function FloatingBadge({
  icon,
  label,
  className,
  delay,
}: {
  icon: React.ReactNode;
  label: string;
  className?: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay }}
      className={`absolute z-10 ${className}`}
    >
      <div className="glass rounded-2xl px-4 py-3 flex items-center gap-2 animate-float">
        <span className="text-cyan-400">{icon}</span>
        <span className="text-sm font-medium text-white">{label}</span>
      </div>
    </motion.div>
  );
}
