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
    <section id="contact" className="section relative">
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
              value="info@devspheresolution.com"
              href="mailto:info@devspheresolution.com"
            />
            <ContactInfo
              icon={<Phone size={20} />}
              label="Phone"
              value="+92 300 0000000"
              href="tel:+923000000000"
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
            <Field
              label="Subject"
              name="subject"
              placeholder="What's it about?"
            />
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
              <div
                className={`flex items-start gap-2.5 p-4 rounded-xl text-sm ${
                  state.ok
                    ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-300"
                    : "bg-red-500/10 border border-red-500/20 text-red-300"
                }`}
              >
                {state.ok ? (
                  <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle size={18} className="shrink-0 mt-0.5" />
                )}
                <span>{state.message}</span>
              </div>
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
