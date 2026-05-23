import { Bot, Mail, Phone } from "lucide-react";
import Logo from "./Logo";
import { GithubIcon, LinkedinIcon, XIcon } from "./BrandIcons";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/5 mt-20">
      <div className="container-x px-6 py-14">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2 space-y-4">
            <Logo />
            <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
              DevSphere Solution — building AI-powered websites, agentic systems,
              and full-stack software for ambitious teams.
            </p>
            {/* Direct-contact strip — email + phone first, then social icons */}
            <ul className="text-sm text-zinc-400 space-y-2 pt-1">
              <li>
                <a
                  href="mailto:devsphereslt@gmail.com"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail size={14} className="text-zinc-500" />
                  devsphereslt@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+923122072445"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone size={14} className="text-zinc-500" />
                  0312 2072445
                </a>
              </li>
            </ul>

            <div className="flex items-center gap-3 pt-2">
              <SocialIcon href="https://github.com/" label="GitHub">
                <GithubIcon size={14} />
              </SocialIcon>
              <SocialIcon href="https://www.linkedin.com/" label="LinkedIn">
                <LinkedinIcon size={14} />
              </SocialIcon>
              <SocialIcon href="https://x.com/" label="X (Twitter)">
                <XIcon size={14} />
              </SocialIcon>
              <SocialIcon href="mailto:devsphereslt@gmail.com" label="Email">
                <Mail size={16} />
              </SocialIcon>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-300 mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <a href="#about" className="nav-link nav-link--compact hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="nav-link nav-link--compact hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#projects" className="nav-link nav-link--compact hover:text-white transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#team" className="nav-link nav-link--compact hover:text-white transition-colors">
                  Team
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-300 mb-4">
              Services
            </h4>
            {/* Each service in the footer scrolls to the live Services section —
                anchor + nav-link underline keeps the interaction language
                identical to the Company column above. */}
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <a href="#services" className="nav-link nav-link--compact hover:text-white transition-colors">
                  Agentic AI Engineering
                </a>
              </li>
              <li>
                <a href="#services" className="nav-link nav-link--compact hover:text-white transition-colors">
                  AI Chatbots
                </a>
              </li>
              <li>
                <a href="#services" className="nav-link nav-link--compact hover:text-white transition-colors">
                  Full-Stack Development
                </a>
              </li>
              <li>
                <a href="#services" className="nav-link nav-link--compact hover:text-white transition-colors">
                  UI / UX Design
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <p>© {year} DevSphere Solution. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            Crafted by{" "}
            <span className="text-ai-gradient font-bold">Muhammad Sharoz</span>
            {/* Lucide strokes inherit `currentColor` — `text-ai-gradient`
                clips a gradient onto text only, not SVG strokes. So tint the
                robot with violet-400 instead; it sits inside the same brand
                palette as the "Muhammad Sharoz" gradient next to it. */}
            <Bot
              size={16}
              className="text-violet-400"
              aria-hidden="true"
            />
          </p>
        </div>
      </div>
    </footer>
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
