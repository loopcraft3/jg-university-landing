# JG University — Modern Landing Page Redesign

A modern, fully responsive landing page redesign for [JG University](https://jguni.in/), built as part of an internship assignment for **CodingJr**.

---

## 🚀 Live Demo

👉 [View Live Site](https://jg-university-landing-three.vercel.app/) 
https://jg-university-landing-three.vercel.app/

## 📸 Preview

<img width="1914" height="837" alt="image" src="https://github.com/user-attachments/assets/8478988f-8c09-444e-a025-e948cd41a89a" />
<img width="1909" height="823" alt="image" src="https://github.com/user-attachments/assets/9ff3d9ef-8e82-4230-81c3-e54ad313d2a2" />

---

## 🛠️ Tech Stack

| Tool | Purpose |
|---|---|
| [Next.js 14](https://nextjs.org/) | React framework with App Router |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Lucide React](https://lucide.dev/) | Icon library |

---

## 📁 Project Structure

```
jg-university/
├── app/
│   ├── globals.css        # Global styles, animations, CSS variables
│   ├── layout.tsx         # Root layout with metadata & fonts
│   └── page.tsx           # Main page — assembles all sections
├── components/
│   ├── Navbar.tsx         # Sticky navbar with mobile menu & dropdowns
│   ├── Hero.tsx           # Animated particle hero with stats counters
│   ├── About.tsx          # About section with scroll reveal
│   ├── Programs.tsx       # Tabbed programmes explorer (40+ courses)
│   ├── Campus.tsx         # Campus features & salient points
│   ├── Partners.tsx       # Infinite marquee of industry partners
│   ├── Testimonials.tsx   # Auto-rotating alumni testimonials carousel
│   ├── CTA.tsx            # Contact form + call-to-action banner
│   └── Footer.tsx         # Footer with links, socials & accreditations
├── public/                # Static assets
├── tailwind.config.ts     # Tailwind theme (custom fonts, colors, animations)
├── next.config.mjs        # Next.js configuration
└── tsconfig.json          # TypeScript configuration
```

---

## ✨ Features

- **Animated Hero** — particle canvas with connecting lines, animated stat counters, YouTube video modal
- **Sticky Navbar** — blur-on-scroll, dropdown menus, fully responsive mobile hamburger
- **Scroll Reveal Animations** — staggered reveal on every section as you scroll
- **Programs Explorer** — tabbed interface across Undergraduate, Postgraduate, Doctoral & Certificate courses
- **Infinite Marquee** — dual-direction scrolling partner logos
- **Testimonials Carousel** — auto-rotating with manual navigation, 8 real alumni
- **Contact Form** — with validation and success state
- **Dark Luxury Design** — deep navy + electric blue + gold accent palette
- **Custom Typography** — Syne (display) + Manrope (body) font pairing
- **Glass Morphism** — cards with blur, gradient overlays, grid-line textures
- **Fully Responsive** — mobile-first design across all breakpoints

---

## 🏃 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/jg-university-landing.git

# Navigate into the project
cd jg-university-landing

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 🌐 Deployment

This project is deployed on **Vercel**.

To deploy your own instance:

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Framework will auto-detect as **Next.js**
4. Click **Deploy**



| Inspiration site | [jguni.in](https://jguni.in/) |



## 📄 License

This project was built for an internship assignment. All university content belongs to JG University.
