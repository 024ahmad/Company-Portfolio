"use client";

import { useId, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import SectionHeader from "./SectionHeader";

type QA = { question: string; answer: string };

const faqs: QA[] = [
  {
    question: "How long does a project take?",
    answer:
      "Most MVPs are delivered in 3–6 weeks depending on scope. We give you a clear timeline before starting.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes, we work remotely with clients worldwide. We communicate via Slack, Notion, and scheduled video calls.",
  },
  {
    question: "What is your pricing model?",
    answer:
      "We offer both fixed-price projects and monthly retainers. All quotes are transparent with no hidden fees.",
  },
  {
    question: "Can you maintain the project after launch?",
    answer:
      "Yes, we offer monthly maintenance and support packages for all projects we build.",
  },
  {
    question: "What technologies do you specialize in?",
    answer:
      "Next.js, React, Node.js, Python, LangChain, LangGraph, OpenAI, Anthropic Claude, and Tailwind CSS.",
  },
];

export default function FAQ() {
  // Only one open at a time — matches user expectation for accordions and
  // keeps the section vertically compact.
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section relative" data-reveal="">
      <div className="container-x">
        <SectionHeader
          eyebrow="FAQ"
          title="Frequently asked"
          highlight="questions"
          description="Short answers to the questions we hear most often. Don't see yours? Drop us a line — we usually reply within 24 hours."
        />

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <Item
              key={faq.question}
              faq={faq}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Item({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: QA;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const panelId = useId();
  const buttonId = useId();

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={`glass rounded-2xl overflow-hidden transition-colors ${
        isOpen ? "border-purple-500/40" : ""
      }`}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="w-full flex items-center justify-between gap-4 px-5 py-4 md:px-6 md:py-5 text-left cursor-pointer group"
        >
          <span className="text-base md:text-lg font-medium text-white group-hover:text-white">
            {faq.question}
          </span>
          <motion.span
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.25 }}
            className="shrink-0 w-8 h-8 rounded-full grid place-items-center border border-white/10 text-zinc-300 group-hover:border-purple-500/50 group-hover:text-white transition-colors"
            aria-hidden="true"
          >
            <Plus size={16} />
          </motion.span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 md:px-6 pb-5 md:pb-6 -mt-1 text-zinc-400 leading-relaxed">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
