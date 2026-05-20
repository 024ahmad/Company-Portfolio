"use client";

import { motion } from "framer-motion";
import { GithubIcon, LinkedinIcon, XIcon } from "./BrandIcons";
import SectionHeader from "./SectionHeader";

const team = [
  {
    name: "Your Name",
    role: "Founder & CEO",
    bio: "Fullstack Developer & Agentic AI Engineer. Building DevSphere to make AI accessible for every business.",
    initials: "YN",
    accent: "from-purple-500 to-fuchsia-500",
    socials: { linkedin: "#", github: "#", twitter: "#" },
  },
  {
    name: "Team Member",
    role: "AI Engineer",
    bio: "Specializes in agentic systems, RAG architectures, and LLM evaluation. Loves shipping production AI.",
    initials: "TM",
    accent: "from-cyan-500 to-blue-500",
    socials: { linkedin: "#", github: "#", twitter: "#" },
  },
  {
    name: "Team Member",
    role: "Full-Stack Engineer",
    bio: "Next.js & Node specialist. Obsessed with clean architecture, performance, and developer experience.",
    initials: "TM",
    accent: "from-emerald-500 to-cyan-500",
    socials: { linkedin: "#", github: "#", twitter: "#" },
  },
  {
    name: "Team Member",
    role: "UI / UX Designer",
    bio: "Designs interfaces that feel inevitable. Motion, systems, and a relentless eye for detail.",
    initials: "TM",
    accent: "from-pink-500 to-purple-500",
    socials: { linkedin: "#", github: "#", twitter: "#" },
  },
];

export default function Team() {
  return (
    <section id="team" className="section relative">
      <div className="container-x">
        <SectionHeader
          eyebrow="The Team"
          title="People behind"
          highlight="DevSphere"
          description="A small, senior team of engineers and designers who care deeply about the craft — and about your outcome."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group glass glass-hover rounded-3xl p-6 text-center"
            >
              <div className="relative w-24 h-24 mx-auto mb-5">
                <div
                  className={`absolute inset-0 rounded-full bg-gradient-to-br ${m.accent} blur-xl opacity-50 group-hover:opacity-80 transition-opacity`}
                />
                <div
                  className={`relative w-24 h-24 rounded-full bg-gradient-to-br ${m.accent} grid place-items-center text-2xl font-bold text-white shadow-lg`}
                >
                  {m.initials}
                </div>
              </div>
              <h3 className="text-lg font-semibold">{m.name}</h3>
              <p className="text-sm gradient-text-static font-medium mt-0.5">
                {m.role}
              </p>
              <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                {m.bio}
              </p>
              <div className="mt-5 flex items-center justify-center gap-3">
                <SocialIcon href={m.socials.linkedin} label="LinkedIn">
                  <LinkedinIcon size={14} />
                </SocialIcon>
                <SocialIcon href={m.socials.github} label="GitHub">
                  <GithubIcon size={14} />
                </SocialIcon>
                <SocialIcon href={m.socials.twitter} label="X (Twitter)">
                  <XIcon size={14} />
                </SocialIcon>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="w-9 h-9 grid place-items-center rounded-full border border-white/10 text-zinc-400 hover:text-white hover:border-purple-500/50 hover:bg-purple-500/10 transition-all"
    >
      {children}
    </a>
  );
}
