"use client";

import { motion } from "framer-motion";
import {
  Bot,
  Clock,
  Code2,
  MessageSquareCode,
  Palette,
  Smartphone,
  Sparkles,
} from "lucide-react";
import SectionHeader from "./SectionHeader";

const services = [
  {
    icon: Bot,
    title: "Agentic AI Engineering",
    desc: "Production-grade autonomous agents using LangGraph, OpenAI, and Claude — built to act, plan, and integrate with your tools.",
    tag: "AI",
    delivery: "Delivered in 4–6 weeks",
  },
  {
    icon: MessageSquareCode,
    title: "AI Chatbots & Assistants",
    desc: "Custom chatbots with RAG, memory, and multi-channel support — for sales, support, and internal automation.",
    tag: "AI",
    delivery: "Live in 2–3 weeks",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Websites",
    desc: "Intelligent web experiences with personalization, content generation, and smart search baked right in.",
    tag: "AI · Web",
    delivery: "MVP in 3–4 weeks",
  },
  {
    icon: Code2,
    title: "Full-Stack Development",
    desc: "End-to-end Next.js, React, and Node apps — clean architecture, fast performance, production-ready from day one.",
    tag: "Engineering",
    delivery: "Shipped in 4–8 weeks",
  },
  {
    icon: Palette,
    title: "UI / UX Engineering",
    desc: "Pixel-precise interfaces with motion, accessibility, and a design system that scales with your product.",
    tag: "Design",
    delivery: "Design in 1–2 weeks",
  },
  {
    icon: Smartphone,
    title: "Software & Mobile Apps",
    desc: "Cross-platform software and apps — from MVPs to enterprise-grade systems, shipped fast and built to last.",
    tag: "Engineering",
    delivery: "Beta in 6–8 weeks",
  },
];

export default function Services() {
  return (
    <section id="services" className="section relative" data-reveal="">
      <div className="container-x">
        <SectionHeader
          eyebrow="What We Do"
          title="Services that"
          highlight="ship outcomes"
          description="From AI agents to full-stack platforms — we cover the entire product lifecycle, so you ship faster with one team."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative glass glass-hover rounded-3xl p-7 overflow-hidden"
            >
              {/* Gradient hover bg */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at 50% 0%, rgba(139,92,246,0.15), transparent 60%)",
                }}
              />

              <div className="relative">
                <div className="flex items-start justify-between mb-5">
                  <div
                    className="w-14 h-14 rounded-2xl grid place-items-center group-hover:scale-110 transition-transform duration-500"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(139,92,246,0.25), rgba(6,182,212,0.25))",
                      border: "1px solid rgba(139,92,246,0.3)",
                    }}
                  >
                    <s.icon size={24} className="text-cyan-300" />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 px-2 py-1 rounded-full border border-white/10">
                    {s.tag}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{s.desc}</p>

                {/* Delivery hint — quiet, sits under a hairline so it reads as
                    metadata rather than competing with the description. */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-zinc-500">
                  <Clock size={13} className="text-cyan-300/70" aria-hidden="true" />
                  <span>{s.delivery}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
