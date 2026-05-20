"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Bot, Globe, MessageSquare, Sparkles } from "lucide-react";
import SectionHeader from "./SectionHeader";

type Category = "All" | "AI Agents" | "Chatbots" | "Web Apps" | "AI Websites";

const projects: {
  title: string;
  category: Exclude<Category, "All">;
  desc: string;
  tags: string[];
  gradient: string;
  icon: typeof Bot;
}[] = [
  {
    title: "AgentFlow — Sales Outreach AI",
    category: "AI Agents",
    desc: "Autonomous sales agent that researches leads, drafts outreach, and books meetings — powered by LangGraph + Claude.",
    tags: ["LangGraph", "Claude", "Next.js"],
    gradient: "from-purple-500/40 to-fuchsia-500/30",
    icon: Bot,
  },
  {
    title: "Nexora Support Bot",
    category: "Chatbots",
    desc: "RAG-powered support chatbot deflecting 70% of tier-1 tickets for a SaaS company with 50k+ users.",
    tags: ["RAG", "Pinecone", "OpenAI"],
    gradient: "from-cyan-500/40 to-blue-500/30",
    icon: MessageSquare,
  },
  {
    title: "Lumen — AI Real Estate Platform",
    category: "AI Websites",
    desc: "Personalized property recommendations and AI-generated listing descriptions for a modern real estate brand.",
    tags: ["Next.js", "Vercel AI", "PostgreSQL"],
    gradient: "from-emerald-500/40 to-cyan-500/30",
    icon: Sparkles,
  },
  {
    title: "Pulse Analytics Dashboard",
    category: "Web Apps",
    desc: "Real-time business analytics platform with role-based access, custom reports, and AI-generated insights.",
    tags: ["React 19", "Node", "ClickHouse"],
    gradient: "from-violet-500/40 to-pink-500/30",
    icon: Globe,
  },
  {
    title: "Helix Research Agent",
    category: "AI Agents",
    desc: "Multi-step research agent that browses, summarizes, and produces investor-ready reports from a single prompt.",
    tags: ["Agentic AI", "Tools", "Streaming"],
    gradient: "from-indigo-500/40 to-purple-500/30",
    icon: Bot,
  },
  {
    title: "BrewMate Ordering Bot",
    category: "Chatbots",
    desc: "WhatsApp ordering assistant for a coffee chain — handles menu, payments, and pickup scheduling end-to-end.",
    tags: ["Twilio", "OpenAI", "Stripe"],
    gradient: "from-amber-500/40 to-rose-500/30",
    icon: MessageSquare,
  },
];

const categories: Category[] = [
  "All",
  "AI Agents",
  "Chatbots",
  "AI Websites",
  "Web Apps",
];

export default function Projects() {
  const [active, setActive] = useState<Category>("All");
  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="section relative">
      <div className="container-x">
        <SectionHeader
          eyebrow="Our Work"
          title="Projects that"
          highlight="moved the needle"
          description="A snapshot of what we've shipped — from AI agents to full-stack web platforms."
        />

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                active === c
                  ? "bg-gradient-to-r from-purple-500 to-cyan-500 text-white shadow-lg shadow-purple-500/30"
                  : "glass text-zinc-300 hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.article
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group relative glass glass-hover rounded-3xl overflow-hidden"
              >
                {/* Visual header */}
                <div
                  className={`relative h-44 bg-gradient-to-br ${p.gradient} overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-grid opacity-40" />
                  <div className="absolute inset-0 grid place-items-center">
                    <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-md grid place-items-center group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                      <p.icon size={36} className="text-white" />
                    </div>
                  </div>
                  <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.2em] text-white/90 px-2.5 py-1 rounded-full bg-black/30 backdrop-blur">
                    {p.category}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold leading-tight">
                      {p.title}
                    </h3>
                    <ArrowUpRight
                      size={20}
                      className="text-zinc-500 group-hover:text-cyan-300 group-hover:-translate-y-1 group-hover:translate-x-1 transition-all shrink-0"
                    />
                  </div>
                  <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                    {p.desc}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs text-zinc-400 px-2.5 py-1 rounded-full border border-white/10"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
