# Surisetty Yashwanth Sai — Developer Portfolio

A dark, cinematic, interactive 3D developer portfolio built with **React**, **Vite**, **Three.js**, **Tailwind CSS**, and **Framer Motion**. Designed around the *"Neural Obsidian & Precision Telemetry"* visual system to showcase AI engineering, backend architecture, full-stack projects, and hackathon builds.

## Overview

- **Owner:** Surisetty Yashwanth Sai — B.Tech CSE (AI & ML) at NIAT / Malla Reddy Vishwavidyapeeth (2025–2029), Hyderabad, India
- **Focus Areas:** AI Engineering, Generative AI, Agentic Workflows, Backend Systems, and Full-Stack Development
- **Design System:** Deep obsidian surfaces (`#050508` / `#0B0C12` / `#11131C`), electric violet (`#8B5CF6`) and cyan (`#22D3EE`) accents, paired with `Space Grotesk`, `Plus Jakarta Sans`, and `JetBrains Mono`

## Technologies Used

- **Frontend:** React 18 (JavaScript / JSX), Vite 6, React Router DOM 7
- **3D Graphics:** Three.js (`NeuralCoreCanvas` with pointer parallax, damped rotation, offscreen pause, and WebGL fallback)
- **Styling & Motion:** Tailwind CSS v4, Framer Motion (`MotionConfig reducedMotion="user"`), CSS custom-property 3D card tilt (`InteractiveCard3D`)
- **Icons:** Lucide React

## Main Features

- **Asymmetric 3D Hero:** Staggered entrance, interactive Three.js Neural Crystalline Core, floating developer Telemetry Card, Resume viewer, and verified profile shortcuts (GitHub, LinkedIn, LeetCode, Codeforces, Email).
- **Non-Uniform Featured Projects & Case Studies:**
  - Dedicated case study routes (`/projects/civicai`, `/projects/finsight-ai`, `/projects/resq-ai`, `/projects/smart-elderly-response`, `/projects/unipath`, `/projects/justicemind`)
  - Honest status labeling distinguishing hosted/hibernated builds, buildathon systems, in-development monorepos, and early-stage concepts
  - Interactive architecture & pipeline diagrams + status filter tabs
- **Experience, Credentials & Achievements:**
  - InAmigos Foundation internship with expandable certificate modal (Escape, backdrop click, focus restoration)
  - Certifications (Tata Group, AWS, SWAYAM-NPTEL)
  - TAKEOVER Hackathon 2026 Grand Finalist spotlight (CivicAI) + hackathon participation & competitive programming links
- **Accessibility & Performance:** Keyboard-navigable controls, `prefers-reduced-motion` support, fine-pointer tilt gating, and code-split Three.js chunking.

## Project Structure

```text
public/
├── assets/
│   ├── certificates/iaf-certificate.jpg
│   └── images/
│       ├── profile.jpg
│       └── og-preview.png
├── resume/Yashwanth_Sai_Resume.pdf
├── favicon.svg
├── robots.txt
└── sitemap.xml
src/
├── components/
│   ├── common/         # InteractiveCard3D, Modal, SectionContainer, SectionHeader, StatusPill
│   ├── hero/           # TelemetryCard
│   ├── layout/         # Footer
│   ├── navigation/     # Sticky route-aware Navbar + mobile drawer
│   ├── projects/       # ProjectCard, ProjectGrid, ProjectDetails, ProjectTag, ProjectVisual
│   └── three/          # NeuralCoreCanvas (Three.js)
├── data/
│   ├── portfolioData.js
│   └── projects.js
├── hooks/              # useActiveSection, useReducedMotion
├── pages/              # ProjectCaseStudy
├── sections/           # Hero, About, Education, Skills, Projects, Experience, Achievements, Contact
├── styles/tokens.css
├── App.jsx
└── main.jsx
```

## Screenshots

Verified desktop and mobile screenshots are captured during QA testing (including `public/assets/images/og-preview.png` for social previews).

## Local Setup & Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Create a production build:**
   ```bash
   npm run build
   ```

4. **Preview the production build locally:**
   ```bash
   npm run preview
   ```

## Deployment (Vercel)

This project is pre-configured for **Vercel** with SPA route rewrites in `vercel.json`:

- **Framework Preset:** Vite
- **Install Command:** `npm install`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

Once a custom or `.vercel.app` domain is assigned, update the canonical URL placeholder in `index.html` and the `<loc>` entries in `public/sitemap.xml`.
