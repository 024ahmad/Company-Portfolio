"use client";

import { motion } from "framer-motion";
import {
  IconSearch,
  IconLayoutGrid,
  IconCode,
  IconRocket,
  type Icon,
} from "@tabler/icons-react";
import SectionHeader from "./SectionHeader";

type Step = {
  title: string;
  description: string;
  Icon: Icon;
};

const steps: Step[] = [
  {
    title: "Discover",
    description:
      "We understand your goals, users, and technical needs in a focused kickoff call.",
    Icon: IconSearch,
  },
  {
    title: "Design",
    description:
      "We wireframe and prototype the solution before writing a single line of code.",
    Icon: IconLayoutGrid,
  },
  {
    title: "Build",
    description:
      "We ship in weekly sprints with live previews — you see progress from day one.",
    Icon: IconCode,
  },
  {
    title: "Launch",
    description:
      "We deploy, test, and hand over — with documentation and optional ongoing support.",
    Icon: IconRocket,
  },
];

export default function HowWeWork() {
  return (
    <section id="process" className="section relative" data-reveal="">
      <div className="container-x">
        <SectionHeader
          eyebrow="Our Process"
          title="How we"
          highlight="work"
          description="A simple, repeatable four-step process that keeps every project predictable — no surprises, no scope creep."
        />

        {/* Horizontal connecting line — visible on lg+ only, sits behind the cards */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(139,92,246,0.4), rgba(6,182,212,0.4), rgba(16,185,129,0.4), transparent)",
            }}
          />

          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {steps.map((step, i) => (
              <Step key={step.title} index={i} step={step} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Step({ index, step }: { index: number; step: Step }) {
  const { Icon } = step;
  return (
    <motion.li
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative glass glass-hover rounded-3xl p-6 text-center"
    >
      {/* Step number chip — overlaps the top edge so the connecting line passes through it */}
      <div
        className="mx-auto -mt-12 mb-4 w-20 h-20 rounded-2xl grid place-items-center text-white shadow-lg ring-1 ring-white/10"
        style={{
          background:
            "linear-gradient(135deg, rgba(139,92,246,0.9), rgba(6,182,212,0.9))",
        }}
      >
        <Icon size={32} stroke={1.6} aria-hidden="true" />
      </div>

      <div className="text-xs uppercase tracking-[0.2em] text-zinc-500 mb-1">
        Step {String(index + 1).padStart(2, "0")}
      </div>
      <h3 className="text-xl font-semibold text-white">{step.title}</h3>
      <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
        {step.description}
      </p>
    </motion.li>
  );
}
