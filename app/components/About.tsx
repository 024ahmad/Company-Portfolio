"use client";

import { motion } from "framer-motion";
import { Target, Eye, Rocket } from "lucide-react";
import SectionHeader from "./SectionHeader";

const pillars = [
  {
    icon: Target,
    title: "Our Mission",
    text: "Empower businesses with intelligent, scalable software that turns complex problems into elegant digital experiences.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    text: "Be the go-to AI engineering partner for startups and enterprises building the next generation of agentic products.",
  },
  {
    icon: Rocket,
    title: "Our Edge",
    text: "Deep AI engineering expertise combined with battle-tested full-stack and design craft — under one roof.",
  },
];

export default function About() {
  return (
    <section id="about" className="section relative" data-reveal="">
      <div className="container-x">
        <SectionHeader
          eyebrow="About Us"
          title="A startup built for the"
          highlight="AI era"
          description="DevSphere Solution is a team of full-stack engineers, AI specialists, and product designers building production-grade AI-powered software for ambitious brands worldwide."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass glass-hover rounded-3xl p-8"
            >
              <div
                className="w-14 h-14 rounded-2xl grid place-items-center mb-5"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(139,92,246,0.2), rgba(6,182,212,0.2))",
                  border: "1px solid rgba(139,92,246,0.3)",
                }}
              >
                <p.icon size={24} className="text-cyan-300" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{p.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{p.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Founder note — single line of personality between the pillar grid
            and the tech marquee. Centered, narrow column, calm gradient bar
            on the left to make it feel like a quote without using big marks. */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 max-w-3xl mx-auto"
        >
          <div className="glass rounded-2xl p-6 md:p-7 relative overflow-hidden">
            <span
              aria-hidden="true"
              className="absolute left-0 top-4 bottom-4 w-1 rounded-full"
              style={{
                background:
                  "linear-gradient(180deg, #8b5cf6 0%, #06b6d4 50%, #10b981 100%)",
              }}
            />
            <p className="pl-4 text-zinc-300 leading-relaxed">
              <span className="text-xs uppercase tracking-[0.22em] text-zinc-500 block mb-2">
                A note from the founders
              </span>
              DevSphere was founded in 2026 with one goal: make AI engineering
              accessible for every ambitious business — without the agency
              overhead.
            </p>
          </div>
        </motion.div>

        {/* Tech stack marquee */}
        <div className="mt-20">
          <p className="text-center text-xs uppercase tracking-[0.3em] text-zinc-500 mb-6">
            Powered by a modern, AI-first stack
          </p>
          <div className="relative overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 w-24 z-10 pointer-events-none"
              style={{
                background: "linear-gradient(90deg, #05050f, transparent)",
              }}
            />
            <div
              className="absolute inset-y-0 right-0 w-24 z-10 pointer-events-none"
              style={{
                background: "linear-gradient(270deg, #05050f, transparent)",
              }}
            />
            <div className="flex gap-8 animate-marquee whitespace-nowrap">
              {[
                ...TECH,
                ...TECH,
              ].map((t, i) => (
                <span
                  key={i}
                  className="glass rounded-full px-6 py-3 text-sm text-zinc-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const TECH = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Python",
  "LangChain",
  "LangGraph",
  "OpenAI",
  "Anthropic Claude",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "Vercel AI SDK",
  "FastAPI",
  "Pinecone",
];
