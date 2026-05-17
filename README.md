<div align="center">

# Muhammad Ali · Interactive Portfolio

**Cinematic, performant portfolio — built from scratch with React, Framer Motion & a touch of dark artistry**

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-FF0055?style=flat-square&logo=framer&logoColor=white)](https://www.framer.com/motion)
[![Groq](https://img.shields.io/badge/Groq-LLaMA_3.3-orange?style=flat-square)](https://groq.com)

[Live Demo](https://github.com/WrittenByAli/personal__portfolio) · [LinkedIn](https://linkedin.com/in/muhammad-ali-b9261b209) · [Fiverr](https://fiverr.com/users/ali_techwhiz)

---

</div>

## About

I'm **Muhammad Ali** — an independent web developer based in Islamabad, Pakistan. I build cinematic, performant interfaces for fintech, dev tooling, and indie studios. This portfolio is a showcase of both my work and my craft — every interaction, animation, and detail was deliberately designed and hand-coded.

5 years in. 80+ clients. Mostly through word of mouth.

---

## Features

- **Persona Reveal Effect** — velocity-driven `clip-path` circle follows the cursor, revealing a batman persona over my headshot. Speed of movement controls the reveal radius
- **Alitron AI Chatbot** — powered by Groq's free LLaMA 3.3-70B API with real-time streaming, Web Speech API voice input, and a glassmorphic dark-maroon UI
- **Flow-Field Dust Background** — canvas particles tracing slow sin/cos vector fields with mouse-direction steering. Accent red sparks drift through the dust
- **3D Perspective Tilt** — every card and the portrait tilts with `perspective` + `rotateX/Y` based on cursor position
- **Letter-by-Letter Headlines** — staggered character reveal animation on all section headings
- **Magnetic Buttons** — CTAs use a global registry so adjacent buttons never fight — only the closest one pulls toward the cursor
- **Scroll Progress Bar** — spring-smoothed accent line at the top of the viewport
- **Dark / Light Theme** — full color system using CSS custom properties, persisted to localStorage. Chatbot colors adapt instantly
- **Manifesto Page** — count-up stats, animated timeline draw-in, glitch effect on the headline, IntersectionObserver-triggered card entrances
- **Selected Work** — cursor-following radial glow on every project card, sourced from my real GitHub repos
- **Mobile Hamburger Nav** — animated drawer with slide-in nav items on small screens
- **Fully Responsive** — tested across mobile, tablet, and desktop

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [React 18](https://react.dev) |
| Build Tool | [Vite 5](https://vitejs.dev) |
| Styling | [Tailwind CSS 3](https://tailwindcss.com) |
| Animation | [Framer Motion 11](https://framer.com/motion) |
| AI Chatbot | [Groq API](https://groq.com) — LLaMA 3.3-70B (free tier) |
| 3D Background | [Three.js](https://threejs.org) |
| Language | JavaScript ES2022 |
| Deployment | [Vercel](https://vercel.com) |

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18.0.0
- **npm** ≥ 9.0.0
- A free **Groq API key** from [console.groq.com](https://console.groq.com) (no credit card)

### Installation

```bash
# Clone the repo
git clone https://github.com/WrittenByAli/personal__portfolio.git
cd personal__portfolio

# Install dependencies
npm install

# Add your Groq API key
echo "VITE_GROQ_API_KEY=gsk_your_key_here" > .env.local

# Run the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### Build for Production

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build locally
```

---

## Project Structure

```
personal__portfolio/
├── public/
│   └── images/
│       ├── me.png           ← headshot (base layer)
│       └── batman.png       ← persona reveal layer
│
├── src/
│   ├── components/
│   │   ├── Alitron.jsx      ← AI chatbot (Groq streaming, voice input)
│   │   ├── HeroPortrait.jsx ← clip-path persona reveal + 3D tilt
│   │   ├── Nav.jsx          ← animated navbar with mobile drawer
│   │   ├── Footer.jsx
│   │   ├── BackgroundCanvas.jsx  ← flow-field dust + optional wireframe
│   │   ├── Terminal.jsx     ← typewriter code terminal
│   │   ├── WireCube.jsx     ← CSS 3D spinning wire cube
│   │   ├── SplitHeadline.jsx
│   │   └── Icons.jsx
│   │
│   ├── hooks/
│   │   ├── useTheme.js
│   │   ├── useTilt.js
│   │   ├── useMagnet.js
│   │   ├── useParallax.js
│   │   ├── useScrollParallax.js
│   │   └── useIntersect.js
│   │
│   ├── pages/
│   │   ├── Studio.jsx       ← hero / landing
│   │   ├── Selected.jsx     ← GitHub projects grid
│   │   ├── Manifesto.jsx    ← about, principles, stack, timeline
│   │   └── Signal.jsx       ← contact + Alitron chatbot
│   │
│   ├── App.jsx              ← routing, cursor engine, scroll progress
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## Deploying to Vercel

1. Import `WrittenByAli/personal__portfolio` at [vercel.com](https://vercel.com)
2. Vercel auto-detects **Vite** — no extra config needed
3. Add environment variable in the Vercel dashboard:
   ```
   VITE_GROQ_API_KEY = gsk_your_key_here
   ```
4. Deploy

---

## Contact

| | |
|---|---|
| **Email** | programmerbusiness2@gmail.com |
| **GitHub** | [WrittenByAli](https://github.com/WrittenByAli) |
| **LinkedIn** | [muhammad-ali-b9261b209](https://linkedin.com/in/muhammad-ali-b9261b209) |
| **Fiverr** | [ali_techwhiz](https://fiverr.com/users/ali_techwhiz) |

---

<div align="center">

Hand-coded in Islamabad · No trackers · No nonsense

</div>
