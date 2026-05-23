"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Atom,
  BookOpen,
  Building2,
  ShoppingBag,
  Shirt,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import SectionHeader from "./SectionHeader";

type Category = "All" | "AI Websites" | "Chatbots" | "Web Apps";

type Project = {
  title: string;
  category: Exclude<Category, "All">;
  desc: string;
  tags: string[];
  /** Tint gradient kept around for the small icon chip + as a fallback if the
   *  thumbnail ever fails to load — also leaks subtly through the top overlay
   *  so each card still feels colour-coded at a glance. */
  gradient: string;
  icon: LucideIcon;
  /** Headline outcome — the one number the client cares about. */
  result: string;
  /** Live URL — card becomes a clickable link to the deployed site. */
  href: string;
  /** Slug for the captured screenshot in `public/projects/<slug>.webp`.
   *  Must match `scripts/capture-project-screenshots.mjs` — re-run that
   *  script if you add/rename a project. */
  slug: "codex" | "stride" | "voltage" | "meyuza" | "forge";
};

/**
 * Real, live-deployed work. Each card links straight to the production URL
 * — opens in a new tab so the portfolio session is preserved.
 *
 * Title format: "<Codename> — <plain English>". Codename makes the work feel
 * branded (vs. a hackathon list); the long-form phrase keeps it discoverable
 * to anyone scanning quickly.
 */
const projects: Project[] = [
  {
    title: "Codex — AI Book Reader with RAG",
    category: "Chatbots",
    desc:
      "A long-form book ('Physical Humanoid Robots') paired with a Retrieval-Augmented chatbot — readers can chat with the content, ask follow-ups, and get cited answers grounded in the source text.",
    tags: ["Next.js", "RAG", "OpenAI", "Vector Search"],
    gradient: "from-purple-500/40 to-fuchsia-500/30",
    icon: BookOpen,
    result: "Instant answers grounded in the book",
    href: "https://physical-humanoid-robots-book.vercel.app/",
    slug: "codex",
  },
  {
    title: "Stride — Sneaker Marketplace",
    category: "Web Apps",
    desc:
      "Full-stack e-commerce storefront for sneakers — product catalog, cart, checkout flow and a clean shoppable UI built end-to-end on the Next.js App Router.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Stripe-ready"],
    gradient: "from-cyan-500/40 to-blue-500/30",
    icon: ShoppingBag,
    result: "End-to-end shop flow in one stack",
    href: "https://marketplace-hackathon-3-one.vercel.app/",
    slug: "stride",
  },
  {
    title: "Voltage — 3D Fuel-Cell Simulator",
    category: "Web Apps",
    desc:
      "Interactive 3D visualisation of a hydrogen fuel cell — explore the stack, toggle layers, and watch the reaction in real time. Built for engineering education and product demos.",
    tags: ["Three.js", "React Three Fiber", "WebGL", "Next.js"],
    gradient: "from-emerald-500/40 to-cyan-500/30",
    icon: Atom,
    result: "Real-time 3D fuel-cell exploration",
    href: "https://fuell-cell-stimulation.vercel.app/",
    slug: "voltage",
  },
  {
    title: "Meyuza — Premium Fashion Storefront",
    category: "Web Apps",
    desc:
      "Production e-commerce site for a clothing label on its own custom domain — refined product pages, lookbook-style imagery, and a buying experience tuned for conversion.",
    tags: ["Next.js", "Custom Domain", "CMS-driven", "Tailwind"],
    gradient: "from-violet-500/40 to-pink-500/30",
    icon: Shirt,
    result: "Shipped live on meyuzasdesign.com",
    href: "https://meyuzasdesign.com/",
    slug: "meyuza",
  },
  {
    title: "Forge — AI Construction Cost Agent",
    category: "AI Websites",
    desc:
      "AI agent that estimates construction material cost for a project brief — ask in plain English, get an itemised breakdown with quantities, unit rates and a total.",
    tags: ["Agentic AI", "OpenAI", "Next.js", "Cost Engine"],
    gradient: "from-amber-500/40 to-rose-500/30",
    icon: Building2,
    result: "Material cost estimate in seconds",
    href: "https://construction-material-cost-agent.vercel.app/",
    slug: "forge",
  },
];

// Only show category chips that actually have at least one project — avoids
// dead filters that always return an empty grid.
const categories: Category[] = [
  "All",
  ...Array.from(new Set(projects.map((p) => p.category))),
];

export default function Projects() {
  const [active, setActive] = useState<Category>("All");
  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="section relative" data-reveal="">
      <div className="container-x">
        <SectionHeader
          eyebrow="Our Work"
          title="Projects that"
          highlight="moved the needle"
          description="A snapshot of what we've shipped — every card links to the live, deployed product."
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
              <motion.a
                key={p.title}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.title} — open live site in a new tab`}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group relative glass glass-hover rounded-3xl overflow-hidden block focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#05050f]"
              >
                {/* Visual header — real screenshot of the deployed site.
                    Aspect locked to 16:10 (matches the 1200×750 source exactly
                    so no cropping mismatch) and left to dominate the card the
                    way Stripe / Linear / Vercel showcase tiles do. The only
                    overlay is the category chip — every other secondary signal
                    (icon, result, tags) lives in the text block below where it
                    belongs typographically. */}
                <div
                  className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${p.gradient}`}
                >
                  <Image
                    src={`/projects/${p.slug}.webp`}
                    alt={`Screenshot of ${p.title}`}
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  {/* Soft top scrim — keeps the category chip legible without
                      darkening the whole screenshot. */}
                  <div
                    className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/40 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <span className="absolute top-3 left-3 text-[10px] uppercase tracking-[0.2em] text-white/95 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur">
                    {p.category}
                  </span>
                </div>

                {/* Tighter body — small icon next to title, single result line.
                    Vertical paddings shrunk so the image stays the hero. */}
                <div className="p-5">
                  <div className="flex items-start gap-3">
                    <span
                      className={`shrink-0 w-9 h-9 rounded-lg bg-gradient-to-br ${p.gradient} grid place-items-center ring-1 ring-white/10`}
                      aria-hidden="true"
                    >
                      <p.icon size={18} className="text-white" />
                    </span>
                    <h3 className="flex-1 text-[15px] font-semibold leading-snug text-white">
                      {p.title}
                    </h3>
                    <ArrowUpRight
                      size={18}
                      className="text-zinc-500 group-hover:text-cyan-300 group-hover:-translate-y-1 group-hover:translate-x-1 transition-all shrink-0 mt-1"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2.5 text-[13px] text-zinc-400 leading-relaxed line-clamp-3">
                    {p.desc}
                  </p>
                  {/* Cap tag chips at 4 and surface a "+N" overflow so the row
                      never wraps to three lines and shoves the result line
                      down. Keeps card heights even across the grid. */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {p.tags.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="text-[11px] text-zinc-400 px-2 py-0.5 rounded-full border border-white/10"
                      >
                        {t}
                      </span>
                    ))}
                    {p.tags.length > 4 && (
                      <span className="text-[11px] text-zinc-500 px-2 py-0.5">
                        +{p.tags.length - 4}
                      </span>
                    )}
                  </div>
                  {/* Single, calm result line at the bottom — replaces the
                      earlier in-image badge + body echo (one signal, not two). */}
                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-2">
                    <TrendingUp
                      size={13}
                      className="text-emerald-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                      Result
                    </span>
                    <span className="text-[13px] text-ai-gradient font-extrabold truncate">
                      {p.result}
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
