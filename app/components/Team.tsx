"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

type Member = {
  name: string;
  role: string;
  bio: string;
  image: string;
  initials: string;
  accent: string;
};

const team: Member[] = [
  {
    name: "Muhammad Amir",
    role: "CEO & Lead AI Engineer",
    bio: "Leads DevSphere's AI strategy and product vision. Specializes in agentic systems, LLMs, and full-stack development.",
    image: "/Team/Image 1.webp",
    initials: "MA",
    accent: "from-purple-500 to-fuchsia-500",
  },
  {
    name: "Muhammad Sharoz",
    role: "Co-Founder & Full-Stack Engineer",
    bio: "Next.js & Node.js specialist. Obsessed with clean architecture, performance, and shipping production-ready products.",
    image: "/Team/Image 2.webp",
    initials: "MS",
    accent: "from-cyan-500 to-blue-500",
  },
  {
    name: "Muhammad Junaid Khan",
    role: "Co-Founder & UI/UX Engineer",
    bio: "Designs pixel-precise interfaces with motion and accessibility. Builds design systems that scale with the product.",
    image: "/Team/Image 3.webp",
    initials: "MJ",
    accent: "from-emerald-500 to-cyan-500",
  },
];

export default function Team() {
  return (
    <section id="team" className="section relative" data-reveal="">
      <div className="container-x">
        <SectionHeader
          eyebrow="The Team"
          title="People behind"
          highlight="DevSphere"
          description="A small, senior team of engineers and designers who care deeply about the craft — and about your outcome."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {team.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group glass glass-hover rounded-3xl p-6 text-center"
            >
              <TeamAvatar member={m} />
              <h3 className="text-lg font-semibold">{m.name}</h3>
              <p className="text-sm text-ai-gradient font-extrabold mt-0.5">
                {m.role}
              </p>
              <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                {m.bio}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TeamAvatar({ member }: { member: Member }) {
  const [errored, setErrored] = useState(false);

  return (
    <div className="relative mx-auto mb-5 w-full max-w-[260px] aspect-[4/5]">
      {/* Soft glow behind the photo */}
      <div
        className={`absolute -inset-2 rounded-3xl bg-gradient-to-br ${member.accent} blur-2xl opacity-40 group-hover:opacity-70 transition-opacity`}
      />

      {errored ? (
        // Fallback: gradient panel with initials
        <div
          className={`relative w-full h-full rounded-2xl bg-gradient-to-br ${member.accent} grid place-items-center text-5xl font-bold text-white shadow-xl ring-1 ring-white/10`}
        >
          {member.initials}
        </div>
      ) : (
        <div className="relative w-full h-full rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-xl bg-white/[0.02]">
          <Image
            src={member.image}
            alt={member.name}
            fill
            sizes="(min-width: 1024px) 260px, (min-width: 640px) 40vw, 80vw"
            className="object-cover object-top"
            onError={() => setErrored(true)}
          />
          {/* Subtle bottom gradient so name/role read cleanly even on bright photos */}
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
        </div>
      )}
    </div>
  );
}
