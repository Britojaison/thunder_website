# Thunder Landing Page — Architecture & Future Reference

This repository is the marketing & landing page base for **Thunder (by LTCO)** — the multi-tenant influencer marketing agency management platform built for Indian agencies.

---

## 1. Installed Stack & Versions

| Layer | Package(s) | Purpose |
| :--- | :--- | :--- |
| **Framework** | `next` (`16.5.1`), `react` (`19.3.1`), `typescript` (`^5`) | App Router, Turbopack, `cacheComponents`, `partialPrefetching` |
| **Styling** | `tailwindcss` (`4.3.3`), `@tailwindcss/turbopack` | CSS-first `@theme inline` tokens & Obsidian Glassmorphism |
| **Smooth Scroll** | `lenis` (`^1.3.30`) | Momentum smooth scrolling synced to GSAP ticker |
| **Scroll & Timeline Motion** | `gsap` (`^3.15.1`), `@gsap/react` (`^2.1.2`) | `ScrollTrigger` reveals & staggered hero timelines |
| **UI Micro-Interactions** | `framer-motion` (`^15.0.2`) | Spring hover/tap states with global `reducedMotion="user"` |
| **3D / WebGL** | `three` (`^0.187.0`), `@types/three` | Ambient orbital accretion particle field with pointer parallax |
| **Icons** | `lucide-react` (`^1.92.0`) | Crisp UI iconography |

---

## 2. Project Structure

```text
src/
├── app/
│   ├── globals.css                          # Theme tokens, glassmorphism, aurora palettes, scrollbar
│   ├── layout.tsx                           # Google fonts + MotionProvider + SmoothScrollProvider
│   └── page.tsx                             # Landing page composition
└── components/
    ├── providers/
    │   ├── SmoothScrollProvider.tsx         # Lenis + GSAP ScrollTrigger sync + useLenis() hook
    │   └── MotionProvider.tsx               # Framer Motion <MotionConfig reducedMotion="user">
    ├── motion/
    │   └── RevealOnScroll.tsx               # Reusable GSAP ScrollTrigger entrance wrapper
    ├── three/
    │   └── ThunderCanvas.tsx                # Fixed WebGL particle accretion ring backdrop
    └── landing/
        ├── Navbar.tsx                       # Glass pill header with Lenis anchor scrolling
        ├── HeroSection.tsx                  # GSAP-staggered hero + Bebas Neue KPI strip
        ├── FeaturesSection.tsx              # 5 Rim-Lit Aurora feature cards
        └── Footer.tsx                       # Minimal footer
```

---

## 3. Design System Tokens (`src/app/globals.css` & `layout.tsx`)

### Typography
- **Body / UI:** `Space Grotesk` (`--font-space-grotesk` → `font-sans`)
- **Display / Wordmark:** `Anton` (`--font-anton` → `.font-display-anton`)
- **KPI / Metrics:** `Bebas Neue` (`--font-bebas-neue` → `.kpi-number`)
- **Monospace:** `JetBrains Mono` (`--font-jetbrains-mono` → `font-mono`)

### Editorial Light Palette
- **Canvas Background:** `#e8ded4` (`--bg-canvas`)
- **Elevated Surface:** `#dfd3c7` (`--bg-elevated`)
- **Primary Ink / Fonts:** `#171717` (`--ink-primary`)
- **Muted / Subtle Ink:** `#52504c` (`--ink-muted`) / `#78746e` (`--ink-subtle`)
- **Highlight / Accent:** `#f4770b` (`--thunder-primary`)
- **Primary CTA Gradient (`.btn-thunder-primary`):**
  `linear-gradient(135deg, #f4770b 0%, #ff8c24 100%)` with `#171717` text
- **Glass Card (`.glass-card`):**
  `rgba(255, 255, 255, 0.58)` + `backdrop-filter: blur(14px) saturate(140%)` + `border: 1px solid rgba(23, 23, 23, 0.1)`

---

## 4. Animation Architecture Rules

1. **Lenis + GSAP Sync (`SmoothScrollProvider.tsx`):**
   - `gsap.ticker` drives `lenis.raf(time * 1000)` with `gsap.ticker.lagSmoothing(0)`.
   - `lenis.on("scroll", ScrollTrigger.update)` keeps scroll-triggered animations frame-accurate.
   - Use `useLenis()` in client components for programmatic smooth scrolling (`lenis.scrollTo("#section", { offset: -96 })`).
2. **GSAP Scoped Animations (`useGSAP`):**
   - Always pass `{ scope: containerRef }` to `useGSAP` so selectors like `.hero-stagger` are scoped and automatically reverted on unmount.
   - Guard animations with `window.matchMedia("(prefers-reduced-motion: reduce)").matches`.
3. **Three.js (`ThunderCanvas.tsx`):**
   - Always cap pixel ratio (`Math.min(window.devicePixelRatio, 2)`).
   - Always dispose geometries, materials, and `WebGLRenderer` in `useEffect` cleanup.
4. **Framer Motion (`MotionProvider.tsx`):**
   - Wrapped globally with `<MotionConfig reducedMotion="user">`.
   - Use Framer Motion for interactive states (`whileHover`, `whileTap`, `AnimatePresence`, layout transitions) and GSAP for scroll-choreographed timelines.

---

## 5. Planned Sections & UI Expansion Checklist

When building out the rest of the UI on top of this base:

- [ ] **Interactive Product Showcase (`#workflow`):**
  - Tabbed or scroll-pinned walkthrough of **Campaigns**, **Kanban Pipeline (8 stages)**, **AI Brief Search**, and **Smart Import Wizard (6 steps)**.
- [ ] **3D Tilt & Liquid Glass Upgrade:**
  - Port Thunder's pointer-tracked `TiltCard` (`perspective(1000px) rotateX/rotateY`) and SVG `<feDisplacementMap>` liquid glass bevel for the navbar/feature cards.
- [ ] **Client Report Preview (`#reports`):**
  - Interactive A4 report mockup showing Thunder's light-mode `.paper-preview` with customizable brand accent colors and client-safe metrics (no internal payouts/margins).
- [ ] **India-First Localization Callouts:**
  - Highlight INR (`₹`), Lakh/Crore normalization, GST/TDS invoice tracking, IST (`+05:30`) snapshots, and E.164 WhatsApp contact logs.
- [ ] **Pricing / Access CTA & Waitlist Form:**
  - Connect to Supabase or API route for agency access requests.

---

## 6. Common Commands

```bash
npm run dev      # Start Turbopack dev server (http://localhost:3000)
npm run build    # Production build + TypeScript check
npm run lint     # Run ESLint
```
