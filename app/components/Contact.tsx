"use client";

import { useActionState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, CheckCircle2, AlertCircle } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { sendContactMessage, type ContactState } from "../lib/contact-action";

export default function Contact() {
  const [state, action, pending] = useActionState<ContactState, FormData>(
    sendContactMessage,
    null
  );

  return (
    <section id="contact" className="section relative" data-reveal="">
      <div className="container-x">
        <SectionHeader
          eyebrow="Get in Touch"
          title="Let's build something"
          highlight="extraordinary"
          description="Have a project in mind, or just want to explore what's possible with AI? Drop us a message — we usually reply within 24 hours."
        />

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-4"
          >
            <ContactInfo
              icon={<Mail size={20} />}
              label="Email"
              value="devsphereslt@gmail.com"
              href="mailto:devsphereslt@gmail.com"
            />
            <ContactInfo
              icon={<Phone size={20} />}
              label="Phone"
              value="0312 2072445"
              href="tel:+923122072445"
            />
            <ContactInfo
              icon={<MapPin size={20} />}
              label="Location"
              value="Remote-first · Worldwide"
            />

            <div className="glass rounded-3xl p-6 mt-6">
              <p className="text-sm text-zinc-400 leading-relaxed">
                <span className="text-white font-medium">Prefer async?</span>{" "}
                Tell us about your idea, timeline, and goals — we'll come back
                with a clear plan and a fixed quote.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            action={action}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 glass rounded-3xl p-6 md:p-8 space-y-5"
          >
            <div className="grid md:grid-cols-2 gap-4">
              <Field label="Name" name="name" placeholder="Your full name" required />
              <Field
                label="Email"
                name="email"
                type="email"
                placeholder="you@company.com"
                required
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <SelectField
                label="Subject"
                name="subject"
                options={[
                  "Agentic AI Project",
                  "Website Development",
                  "AI Chatbot",
                  "UI/UX Design",
                  "General Inquiry",
                ]}
                placeholder="Select a topic"
              />
              <SelectField
                label="Budget Range"
                name="budget"
                options={[
                  "$500–$1,000",
                  "$1,000–$5,000",
                  "$5,000+",
                  "Let's Discuss",
                ]}
                placeholder="Optional"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Message <span className="text-red-400">*</span>
              </label>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell us about your project, timeline, and goals..."
                className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder:text-zinc-600 focus:outline-none focus:border-purple-500/60 focus:bg-white/[0.05] transition resize-none"
              />
            </div>

            {state && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex items-start gap-3 p-4 rounded-xl text-sm ${
                  state.ok
                    ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-200"
                    : "bg-red-500/10 border border-red-500/30 text-red-200"
                }`}
                role={state.ok ? "status" : "alert"}
                aria-live="polite"
              >
                {state.ok ? (
                  <CheckCircle2 size={20} className="shrink-0 mt-0.5 text-emerald-400" />
                ) : (
                  <AlertCircle size={20} className="shrink-0 mt-0.5 text-red-400" />
                )}
                <div className="space-y-0.5">
                  <div className="font-semibold text-white">
                    {state.ok ? "Message sent" : "Couldn't send"}
                  </div>
                  <div className="leading-relaxed">{state.message}</div>
                </div>
              </motion.div>
            )}

            <button
              type="submit"
              disabled={pending}
              className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {pending ? (
                <>Sending…</>
              ) : (
                <>
                  Send Message <Send size={16} />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-zinc-300 mb-2">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder:text-zinc-600 focus:outline-none focus:border-purple-500/60 focus:bg-white/[0.05] transition"
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
  placeholder,
  required,
}: {
  label: string;
  name: string;
  options: string[];
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-zinc-300 mb-2">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      <div className="relative">
        <select
          name={name}
          required={required}
          defaultValue=""
          className="w-full appearance-none px-4 py-3 pr-10 rounded-xl bg-white/[0.03] border border-white/10 text-white focus:outline-none focus:border-purple-500/60 focus:bg-white/[0.05] transition cursor-pointer"
        >
          <option value="" disabled className="bg-zinc-900 text-zinc-500">
            {placeholder ?? `Select ${label.toLowerCase()}`}
          </option>
          {options.map((opt) => (
            <option key={opt} value={opt} className="bg-zinc-900 text-white">
              {opt}
            </option>
          ))}
        </select>
        {/* Custom chevron — native arrow is hidden by appearance-none */}
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 8 4 4 4-4" />
        </svg>
      </div>
    </div>
  );
}

function ContactInfo({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="flex items-center gap-4 p-5 glass glass-hover rounded-2xl">
      <div
        className="w-12 h-12 rounded-xl grid place-items-center shrink-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(139,92,246,0.2), rgba(6,182,212,0.2))",
          border: "1px solid rgba(139,92,246,0.3)",
        }}
      >
        <span className="text-cyan-300">{icon}</span>
      </div>
      <div className="min-w-0">
        <div className="text-xs uppercase tracking-wider text-zinc-500">{label}</div>
        <div className="text-white font-medium truncate">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href}>{inner}</a> : inner;
}
