<div align="center">

# John Doe · Interactive Portfolio

**A production-ready React portfolio with a cinematic Daredevil mask-reveal effect**

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-FF0055?style=flat-square&logo=framer&logoColor=white)](https://www.framer.com/motion)
[![License: MIT](https://img.shields.io/badge/License-MIT-white?style=flat-square)](LICENSE)

[Live Demo](#) · [Report Bug](../../issues) · [Request Feature](../../issues)

---

</div>

## Overview

A dark, editorial-style portfolio built with React 18, Tailwind CSS, and Framer Motion. The hero section features a **spring-driven radial mask** that follows your cursor across a portrait photo — moving faster reveals more of the Daredevil graphic underneath, creating a cinematic vigilante-reveal experience. Every layer uses `absolute inset-0 / object-cover / object-[center_15%]` so the two images are always geometrically locked — no misalignment when the mask crosses a facial feature.

---

## Features

- **Daredevil Mask Reveal** — GPU-composited `mask-image` radial gradient driven by Framer Motion springs; reveal radius scales with cursor velocity
- **Perfect Image Symmetry** — defensive CSS layout (`absolute inset-0 w-full h-full object-cover`) guarantees pixel-identical alignment between both image layers
- **Spring Physics** — snappy position spring (stiffness 520) + softer bloom spring (stiffness 160) for a natural, physical feel
- **Subtle 3-D Tilt** — `perspective` + `rotateX/Y` derived from cursor position adds depth to the portrait card
- **Animated Page Transitions** — `AnimatePresence` with blur + slide variants between Work / About / Contact views
- **Staggered Hero Copy** — headline, description, and CTAs reveal sequentially on load
- **Responsive Layout** — single column on mobile, split two-column on large screens
- **Glassmorphism Navbar** — `backdrop-blur` + frosted border that floats above content
- **Velocity-Decayed Hook** — `useMousePosition` auto-resets velocity to 0 when the cursor stops, preventing stale highlight size

---

## Tech Stack

| Layer       | Technology                                   |
|-------------|----------------------------------------------|
| Framework   | [React 18](https://react.dev)                |
| Build tool  | [Vite 5](https://vitejs.dev)                 |
| Styling     | [Tailwind CSS 3](https://tailwindcss.com)    |
| Animation   | [Framer Motion 11](https://framer.com/motion)|
| Language    | JavaScript (ES2022)                          |
| Deployment  | Vercel / GitHub Pages                        |

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18.0.0
- **npm** ≥ 9.0.0 (or pnpm / yarn — adjust commands accordingly)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/my-portfolio.git
cd my-portfolio

# 2. Install dependencies
npm install

# 3. Add your images (see Configuration below)

# 4. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build       # outputs to dist/
npm run preview     # serves the dist/ build locally
```

---

## Configuration

### Adding Your Images

Place both images in `public/images/`. The component references them by these exact paths:

```
public/
└── images/
    ├── professional.jpg   ← your headshot / base portrait
    └── daredevil.jpg      ← your Daredevil / vigilante graphic
```

**Image Preparation Tips for Perfect Alignment**

The defensive CSS (`object-cover object-[center_15%]`) will scale and crop both images identically, but for the best result at the source level:

| Property       | Recommendation                                |
|----------------|-----------------------------------------------|
| Aspect ratio   | Shoot / crop both as **3:4 portrait**         |
| Face position  | Centre the face in the **upper 25–40%**       |
| Resolution     | Match resolutions, or use at least **800×1067px** |
| Background     | Dark / neutral works best with the red glow  |

### Personalising Copy

All text content lives in `src/App.jsx` — update the `NAV_ITEMS`, `SOCIAL_LINKS`, and the headline inside `HeroPage`:

```jsx
// src/App.jsx
const SOCIAL_LINKS = [
  { label: 'GitHub',   href: 'https://github.com/YOUR_USERNAME' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/YOUR_HANDLE' },
  { label: 'Dribbble', href: 'https://dribbble.com/YOUR_HANDLE'  },
];
```

### Tuning the Mask Effect

Constants at the top of `HeroPortrait.jsx` control the reveal behaviour:

```js
// src/components/HeroPortrait.jsx
const BASE_RADIUS = 100;   // resting reveal size when cursor is stationary (px)
const MAX_RADIUS  = 300;   // maximum reveal size at peak velocity (px)

const POSITION_SPRING = { stiffness: 520, damping: 52, mass: 0.6 }; // cursor tracking
const RADIUS_SPRING   = { stiffness: 160, damping: 22, mass: 1 };   // bloom feel
```

---

## Project Structure

```
my-portfolio/
├── public/
│   └── images/
│       ├── professional.jpg        ← base portrait (your headshot)
│       └── daredevil.jpg           ← reveal layer (Daredevil graphic)
│
├── src/
│   ├── components/
│   │   ├── HeroPortrait.jsx        ← mask-reveal portrait (the centrepiece)
│   │   ├── Navbar.jsx              ← (extract from App.jsx when ready)
│   │   ├── Footer.jsx              ← (extract from App.jsx when ready)
│   │   ├── ProjectCard.jsx         ← card used in Work page
│   │   └── ContactForm.jsx         ← form used in Contact page
│   │
│   ├── hooks/
│   │   └── useMousePosition.js     ← position, velocity, isInside tracker
│   │
│   ├── pages/
│   │   ├── Index.jsx               ← hero / landing section
│   │   ├── Work.jsx                ← project grid
│   │   ├── About.jsx               ← bio + skills
│   │   └── Contact.jsx             ← contact form + links
│   │
│   ├── App.jsx                     ← layout hub, routing state, page transitions
│   └── main.jsx                    ← ReactDOM.createRoot entry point
│
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── package.json
└── README.md
```

---

## How the Mask Effect Works

```
Mouse enters container
        │
        ▼
useMousePosition hook
  ├─ Computes px position relative to container bounding box
  ├─ Derives velocity (dist ÷ dt ÷ 3, normalised 0–1)
  └─ Schedules velocity decay to 0 after 120 ms of no movement
        │
        ▼
HeroPortrait syncs state → useMotionValue
        │
        ▼
useSpring smooths rawX, rawY, rawRadius
  (snappy spring for position, softer spring for radius bloom)
        │
        ▼
useTransform([springX, springY, springRadius], buildMaskGradient)
  → "radial-gradient(circle Rpx at Xpx Ypx, black 20%, ...)"
        │
        ▼
motion.img style={{ maskImage, WebkitMaskImage }}
  GPU-composited on the Daredevil layer
  pointer-events-none prevents event capture flickering
```

---

## Deploying

### Vercel (recommended)

```bash
npm i -g vercel
vercel --prod
```

### GitHub Pages

```bash
# In vite.config.js, set base: '/your-repo-name/'
npm run build
npx gh-pages -d dist
```

---

## License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for details.

---

<div align="center">

Built with precision by **John Doe** · Powered by React, Tailwind CSS & Framer Motion

</div>
