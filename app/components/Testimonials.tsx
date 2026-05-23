"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import SectionHeader from "./SectionHeader";

type Testimonial = {
  quote: string;
  author: string;
  role: string;
  accent: string; // gradient classes for the avatar chip
};

const testimonials: Testimonial[] = [
  {
    quote:
      "DevSphere built our AI agent in 3 weeks. It now handles 60% of our support queries automatically.",
    author: "Sarah K.",
    role: "SaaS Founder",
    accent: "from-purple-500 to-fuchsia-500",
  },
  {
    quote:
      "Clean code, fast delivery, and zero hand-holding needed. Best dev team we've worked with.",
    author: "Ahmed R.",
    role: "E-commerce CEO",
    accent: "from-cyan-500 to-blue-500",
  },
  {
    quote:
      "Their RAG chatbot transformed our internal knowledge base. Team was responsive throughout.",
    author: "Fatima M.",
    role: "Operations Lead",
    accent: "from-emerald-500 to-cyan-500",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section relative" data-reveal="">
      <div className="container-x">
        <SectionHeader
          eyebrow="Testimonials"
          title="What clients"
          highlight="say"
          description="Real outcomes from teams who shipped with us. We measure success by what your product does after launch — not the day it ships."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Card key={t.author} testimonial={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Card({ testimonial, index }: { testimonial: Testimonial; index: number }) {
  const initials = testimonial.author
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <motion.figure
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group glass glass-hover rounded-3xl p-7 flex flex-col"
    >
      {/* Decorative quote mark — subtle, matches the section accent */}
      <Quote
        size={28}
        className="text-purple-400/60 mb-3"
        aria-hidden="true"
      />

      {/* 5-star rating */}
      <div className="flex items-center gap-1 mb-4" aria-label="Rated 5 out of 5 stars">
        {Array.from({ length: 5 }).map((_, idx) => (
          <Star
            key={idx}
            size={16}
            className="text-amber-400 fill-amber-400"
            aria-hidden="true"
          />
        ))}
      </div>

      <blockquote className="text-zinc-200 leading-relaxed flex-1">
        “{testimonial.quote}”
      </blockquote>

      <figcaption className="mt-6 pt-5 border-t border-white/5 flex items-center gap-3">
        <div
          className={`w-11 h-11 rounded-full bg-gradient-to-br ${testimonial.accent} grid place-items-center text-sm font-bold text-white shrink-0 ring-1 ring-white/10`}
          aria-hidden="true"
        >
          {initials}
        </div>
        <div className="min-w-0">
          <div className="text-white font-semibold leading-tight">
            {testimonial.author}
          </div>
          <div className="text-xs text-zinc-500 mt-0.5">{testimonial.role}</div>
        </div>
      </figcaption>
    </motion.figure>
  );
}
