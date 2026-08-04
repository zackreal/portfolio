# Zacky Farel Muhammad - Enterprise Fullstack Portfolio

![Next.js](https://img.shields.io/badge/Next.js-16.2-black?logo=next.js&style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue?logo=typescript&style=for-the-badge)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8?logo=tailwind-css&style=for-the-badge)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?logo=framer&style=for-the-badge)

A premium, interactive, and highly optimized personal portfolio web application built with **Next.js 16 (App Router)**. This portfolio is designed to showcase enterprise-level projects, interactive UI/UX components, and advanced system architecture concepts in a modern, luxurious "Editorial / Classy" aesthetic.

## ✨ Key Features & Highlights

### 🎨 High-End Classy Typography & Design System
- **Editorial Typography Pairing**: Combining the luxurious **Playfair Display (Italic)** with the clean, modern **Plus Jakarta Sans** for a premium magazine-like editorial feel.
- **Organic Bento Grid Architecture**: A fully fluid, asymmetrical Bento Grid showcase designed with clean `28px` border radii, eliminating clunky admin-like layouts in favor of an organic flow.
- **Luxury Color Palette**: Transitioned from generic neon glows to an expensive **Deep Royal Indigo (`#4338ca`)** and **Champagne Bronze Gold (`#b45309`)** gradient system with an Obsidian Black Dark Mode.
- **Glassmorphism & Satin Backgrounds**: Custom ambient CSS background glows and frosted glass floating navigation bars.

### 🚀 Interactive & Gamified UI/UX
- **Command Palette (`Cmd+K` / `Ctrl+K`)**: A built-in spotlight search to quickly navigate sections, copy email, download CV, or switch themes.
- **Dynamic Device Frame Preview**: Interactive project modals allowing users to preview projects seamlessly across simulated Desktop, Tablet, and Mobile device frames.
- **Authentic Developer Easter Eggs**:
  - **High-Five Counter**: An interactive button with floating animated particle effects.
  - **Dev Mood Chip**: A clickable pill revealing real-time "developer states" (fuel, current stack, vibes, location).
- **Pure GPU Hardware-Accelerated Marquee**: 100% smooth CSS-only infinite scrolling carousel for certificates.
- **Skill Matrix Highlighter**: Clicking a technology chip intelligently highlights the corresponding Work Experience and Projects that utilize that specific stack.

### ⚙️ Dedicated Architecture Simulator (`/architecture`)
- A completely separated, dedicated route (`app/architecture/page.tsx`) built for deep dives into system workflows.
- Features an interactive **BPMN 2.0 Simulator Panel** to visualize real-world enterprise architectures (e.g., LPDB-KUMKM PDF Extraction Workflow, GlowPOS Commission Engine).

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript
- **Styling**: Vanilla CSS Variables (`globals.css`) + Tailwind CSS Utilities
- **Animations**: Framer Motion + Native CSS Keyframes
- **Icons**: Lucide React + Inline optimized SVGs
- **Deployment**: Vercel Ready (Static Export / Serverless)

## 📦 Local Development

1. **Clone the repository** (if not already done).
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Run the development server**:
   ```bash
   npm run dev
   ```
4. **Open browser**: Navigate to `http://localhost:3000` to view the application.

*Note: If port 3000 is occupied, Turbopack will automatically fall back to port 3001.*

## 📂 Project Structure

```
porto-2/
├── app/
│   ├── globals.css         # Core Design System, Typography, & Custom CSS Variables
│   ├── layout.tsx          # Root Layout & Metadata
│   ├── page.tsx            # Main Portfolio Landing Page (Bento Grid, Hero, Contact)
│   └── architecture/
│       └── page.tsx        # Dedicated BPMN 2.0 Enterprise Architecture Simulator
├── components/
│   └── GreetingScreen.tsx  # Preloader / Initial Splash Screen Animation
├── public/                 # Static assets (CV PDF, fonts, external media)
└── package.json            # Project dependencies & scripts
```

## 📜 License & Usage

This project is the personal intellectual property of **Zacky Farel Muhammad**. 
The design system, BPMN concepts, and specific UI interactions (like the Dev Moods and High-Five counter) are custom-tailored for this specific personal brand.

---
*Built with passion, coffee, and Next.js.* ☕⚡
