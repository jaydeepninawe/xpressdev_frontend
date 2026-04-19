# XpressDev — Digital Agency Website

A modern, lime-themed React website for XpressDev digital agency built with **React 18**, **Vite**, **Framer Motion**, and **CSS Modules**.

---

## ✦ Features

- Fixed frosted-glass Navbar with smooth scroll navigation
- Full-screen Hero with animated grid, glow, and staggered entrance
- Animated marquee ticker strip
- Mission / Vision split section
- Why Choose Us — 2×2 feature cards with hover lift
- Services — 3-column grid with hover glow
- Process — alternating lime/white step strip
- Values — numbered card grid
- Founder Note — editorial quote section
- Promises — interactive pill strip
- FAQ — animated accordion
- Contact Form — split layout with validation + success state
- Footer with smooth-scroll links

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & Run

\`\`\`bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# → http://localhost:5173
\`\`\`

### Build for Production

\`\`\`bash
npm run build
npm run preview
\`\`\`

---

## 📁 Folder Structure

\`\`\`
xpressdev/
├── index.html
├── vite.config.js
├── package.json
├── README.md
└── src/
    ├── main.jsx              # React entry point
    ├── App.jsx               # Root component (Router + Navbar + Home)
    ├── styles/
    │   └── globals.css       # CSS variables, resets, utilities
    ├── pages/
    │   └── Home.jsx          # Page that composes all sections
    └── components/
        ├── Navbar.jsx + .module.css
        ├── Hero.jsx + .module.css
        ├── Marquee.jsx + .module.css
        ├── MissionVision.jsx + .module.css
        ├── WhyUs.jsx + .module.css
        ├── Services.jsx + .module.css
        ├── Process.jsx + .module.css
        ├── Values.jsx + .module.css
        ├── FounderNote.jsx + .module.css
        ├── Promises.jsx + .module.css
        ├── FAQ.jsx + .module.css
        ├── ContactForm.jsx + .module.css
        └── Footer.jsx + .module.css
\`\`\`

---

## 🎨 Design Tokens

All design tokens live in `src/styles/globals.css` as CSS custom properties:

| Token | Value |
|-------|-------|
| `--lime` | `#b5e12a` |
| `--lime-dark` | `#96c41a` |
| `--black` | `#0a0a0a` |
| `--off-white` | `#f7f6f2` |
| `--font-display` | Syne |
| `--font-serif` | Instrument Serif |
| `--font-body` | DM Sans |

---

## 📦 Dependencies

| Package | Purpose |
|---------|---------|
| react + react-dom | UI framework |
| react-router-dom | Routing |
| framer-motion | Animations |
| react-icons | Icon set (FaCogs, etc.) |
| vite | Dev server + bundler |

---

## 🛠 Customisation

- **Colors**: Edit `--lime`, `--black` in `globals.css`
- **Content**: Each section's data array is at the top of its `.jsx` file
- **Fonts**: Swap the Google Fonts URL in `index.html` and update `--font-*` variables
- **Contact**: Wire up `handleSubmit` in `ContactForm.jsx` to your backend / EmailJS / Formspree
