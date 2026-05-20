import { Mail } from "lucide-react";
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
            <div className="flex items-center gap-3 pt-2">
              <SocialIcon href="#" label="GitHub">
                <GithubIcon size={14} />
              </SocialIcon>
              <SocialIcon href="#" label="LinkedIn">
                <LinkedinIcon size={14} />
              </SocialIcon>
              <SocialIcon href="#" label="X (Twitter)">
                <XIcon size={14} />
              </SocialIcon>
              <SocialIcon href="mailto:info@devspheresolution.com" label="Email">
                <Mail size={16} />
              </SocialIcon>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-300 mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li><a href="#about" className="hover:text-white transition">About</a></li>
              <li><a href="#services" className="hover:text-white transition">Services</a></li>
              <li><a href="#projects" className="hover:text-white transition">Projects</a></li>
              <li><a href="#team" className="hover:text-white transition">Team</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-300 mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>Agentic AI Engineering</li>
              <li>AI Chatbots</li>
              <li>Full-Stack Development</li>
              <li>UI / UX Design</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <p>© {year} DevSphere Solution. All rights reserved.</p>
          <p>
            Crafted with <span className="gradient-text-static">care</span> · Next.js + AI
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
