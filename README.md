<div align="center">

# 🌐 DevSphere Solution — Company Portfolio

### ✨ AI-Powered Software & Web Development Studio ✨

[![Next.js](https://img.shields.io/badge/Next.js-16.2.6-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animations-FF0080?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

**The official portfolio of DevSphere Solution — a next-gen startup crafting agentic AI systems, intelligent chatbots, and full-stack web applications for forward-thinking businesses.** 🚀

[🌍 Live Demo](https://github.com/024ahmad/Company-Portfolio) · [📧 Contact](mailto:info@devspheresolution.com) · [🐛 Report Bug](https://github.com/024ahmad/Company-Portfolio/issues)

---

</div>

## 🎯 About DevSphere Solution

> **DevSphere Solution** is a passionate startup specializing in **AI-powered websites** 🤖, **agentic AI systems** 🧠, **intelligent chatbots** 💬, and **production-grade full-stack applications** ⚡. We combine deep AI engineering expertise with battle-tested full-stack and UI/UX craft — under one roof.

This repository is the source code for our **official company portfolio website** — a modern, immersive, and animation-rich web experience that reflects who we are and what we build. 💜

---

## ✨ Features

- 🌌 **Modern Dark + Neon UI** — deep space navy background with purple/cyan/green gradient ambient lighting
- 🎨 **3D Interactive Hero** — animated gradient orbs, floating tech badges, and a subtle animated grid
- ⚡ **Framer Motion Animations** — smooth scroll-triggered fade-ins, hover effects, and layout transitions
- 🪟 **Glassmorphism Cards** — frosted glass aesthetic across every section
- 📱 **Fully Responsive** — looks stunning on mobile, tablet, and desktop
- 🧭 **Sticky Glass Navbar** — scroll-aware with mobile drawer menu
- 🔥 **Project Filter** — animated category-based filtering for portfolio projects
- 💌 **Working Contact Form** — Next.js Server Action + Resend email integration
- 🚀 **Optimized Performance** — Next.js 16 with Turbopack, static prerendering, modern font loading
- 🔍 **SEO-Ready** — semantic HTML, Open Graph metadata, structured headings
- ♿ **Accessible** — keyboard navigation, ARIA labels, proper contrast

---

## 🧩 Sections

| Section | Description |
|---------|-------------|
| 🏠 **Hero** | Bold headline, animated orbs, floating tech badges, CTA buttons, and stats strip |
| 👥 **About** | Mission, vision, edge — plus an animated tech-stack marquee |
| 🛠️ **Services** | Agentic AI · AI Chatbots · AI Websites · Full-Stack · UI/UX · Software & Mobile |
| 💼 **Projects** | Showcase of 6 flagship projects with category filtering |
| 🧠 **Team** | Founder + core team cards with social links |
| 📬 **Contact** | Working email form powered by Resend Server Action |
| 🦶 **Footer** | Brand recap, quick links, services, and social icons |

---

## 🛠️ Tech Stack

### 🎨 Frontend
- ⚛️ **[Next.js 16.2.6](https://nextjs.org/)** — App Router, Server Components, Server Actions
- ⚛️ **[React 19](https://react.dev/)** — `useActionState`, Server Functions
- 📘 **[TypeScript 5](https://www.typescriptlang.org/)** — strict mode, full type safety
- 🎨 **[Tailwind CSS v4](https://tailwindcss.com/)** — modern `@theme` tokens, custom utilities
- 🎬 **[Framer Motion](https://www.framer.com/motion/)** — declarative animations
- 🎯 **[Lucide React](https://lucide.dev/)** — beautiful, consistent icons

### 📧 Backend / Server
- 📬 **[Resend](https://resend.com/)** — modern transactional email API
- 🚀 **Next.js Server Actions** — type-safe form mutations, no API routes needed

### 🛡️ Tooling
- ⚙️ **Turbopack** — Next.js 16's lightning-fast bundler
- 🔧 **ESLint 9** — code quality enforcement
- 📦 **npm** — dependency management

---

## 🚀 Getting Started

### 📋 Prerequisites

- 🟢 **Node.js** `≥ 20.x`
- 📦 **npm** `≥ 10.x`
- 🌳 **Git**

### 📥 Installation

```bash
# 1️⃣  Clone the repository
git clone https://github.com/024ahmad/Company-Portfolio.git
cd Company-Portfolio

# 2️⃣  Install dependencies
npm install

# 3️⃣  Configure environment variables (optional, for contact form)
cp .env.example .env.local
# then edit .env.local with your Resend API key

# 4️⃣  Run the development server
npm run dev
```

🎉 Open [**http://localhost:3000**](http://localhost:3000) in your browser to see the portfolio live.

### 🏗️ Build for Production

```bash
npm run build   # 📦  Create optimized production build
npm run start   # 🚀  Start production server
npm run lint    # 🔍  Lint the codebase
```

---

## 🔐 Environment Variables

Create a `.env.local` file at the project root:

```env
# 📧 Resend API key — get yours at https://resend.com
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxx

# 📥 Where contact form submissions are delivered
CONTACT_EMAIL=info@devspheresolution.com

# 📤 Sender address (must be a verified Resend domain)
CONTACT_FROM_EMAIL=hello@yourdomain.com
```

> 💡 **Without `RESEND_API_KEY`**, the contact form still works in "soft mode" — submissions are logged to the server console so you can develop without keys configured.

---

## 📁 Project Structure

```
Company-Portfolio/
├── 📁 app/
│   ├── 📁 components/         # 🧩 All UI components
│   │   ├── About.tsx          # 👥 About section
│   │   ├── BrandIcons.tsx     # 🎨 X, LinkedIn, GitHub SVGs
│   │   ├── Contact.tsx        # 📬 Contact form
│   │   ├── Footer.tsx         # 🦶 Site footer
│   │   ├── Hero.tsx           # 🌟 Animated hero section
│   │   ├── Logo.tsx           # 🎯 DevSphere logo
│   │   ├── Navbar.tsx         # 🧭 Sticky glass nav
│   │   ├── Projects.tsx       # 💼 Portfolio projects
│   │   ├── SectionHeader.tsx  # 📰 Reusable headers
│   │   ├── Services.tsx       # 🛠️ Services grid
│   │   └── Team.tsx           # 🧠 Team showcase
│   ├── 📁 lib/
│   │   └── contact-action.ts  # ⚡ Server action for email
│   ├── globals.css            # 🎨 Theme + utilities
│   ├── layout.tsx             # 📐 Root layout & metadata
│   └── page.tsx               # 🏠 Home page composition
├── 📁 public/                 # 🖼️ Static assets
├── .env.example               # 🔐 Environment template
├── next.config.ts             # ⚙️ Next.js config
├── postcss.config.mjs         # 🎨 PostCSS / Tailwind v4
├── tsconfig.json              # 📘 TypeScript config
└── package.json               # 📦 Dependencies
```

---

## 🎨 Design System

### 🎨 Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| 🌌 Background | `#05050f` | Deep space navy base |
| 💜 Brand Primary | `#8b5cf6` | Electric purple |
| 🩵 Brand Secondary | `#06b6d4` | Cyan accent |
| 💚 Brand Tertiary | `#10b981` | Neon green highlight |
| 🤍 Foreground | `#ededf5` | Primary text |

### ✍️ Typography
- 🔤 **Geist Sans** — body and headings
- 💻 **Geist Mono** — code and monospace

---

## 🤝 Contributing

Contributions, issues, and feature requests are warmly welcome! 🎉

1. 🍴 Fork the repo
2. 🌿 Create your feature branch (`git checkout -b feature/amazing-feature`)
3. 💾 Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. 📤 Push to the branch (`git push origin feature/amazing-feature`)
5. 🔃 Open a Pull Request

---

## 📝 License

This project is built and maintained by **DevSphere Solution**. All rights reserved © 2026.

---

<div align="center">

## 📞 Contact & Connect

### 💬 Let's build something extraordinary together!

[![Email](https://img.shields.io/badge/Email-info@devspheresolution.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:info@devspheresolution.com)
[![GitHub](https://img.shields.io/badge/GitHub-024ahmad-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/024ahmad)

---

### ⭐ If you like this project, please give it a star! ⭐

**Crafted with 💜 by [DevSphere Solution](https://github.com/024ahmad)**

*Building the next generation of AI-powered digital products* 🚀

</div>
