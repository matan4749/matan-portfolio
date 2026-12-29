<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=3,10,20&height=180&section=header&text=Matan%20Amar%20—%20Portfolio&fontSize=52&fontColor=fff&animation=fadeIn&fontAlignY=38&desc=Software%20Engineer%20%7C%20Full-Stack%20Developer&descAlignY=58&descSize=18" width="100%"/>
</div>

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-007ACC?style=for-the-badge&logo=typescript)](https://typescriptlang.org)
[![i18n](https://img.shields.io/badge/i18n-EN%20%7C%20HE-blue?style=for-the-badge&logo=googletranslate&logoColor=white)]()
[![Vercel](https://img.shields.io/badge/Deployed-Vercel-000?style=for-the-badge&logo=vercel)](https://www.matanamar.xyz)

</div>

<br/>

## 👨‍💻 Overview

My personal portfolio, in Hebrew and English. The hero holds a glass lens you can drag and flick. Through it you see the same page made of its own source code, and scrolling takes you inside.

<br/>

## 🖼️ Screenshots

<img src="docs/screenshot-hero.png" width="100%" alt="Hero with the glass lens"/>
<img src="docs/screenshot-under.png" width="100%" alt="Inside the lens"/>
<img src="docs/screenshot-projects.png" width="100%" alt="Live projects inside the iPhone"/>

<br/>

## ✨ Features

- **Glass lens** with 1:1 dragging, momentum, soft edges and arrow-key control
- **Liquid glass** that bends its background in Chromium and falls back to blur elsewhere
- **Interactive iPhone** that opens the live projects, with real scrolling and a swipe-up home gesture
- **Recruiter summary** in a sheet that can be dragged away
- **AI assistant** that answers from the same content file as the page
- **Accessibility menu**: text size, contrast, less motion, no transparency, link highlighting, text spacing
- **English and Hebrew** with full RTL support

The chat needs a `GROQ_API_KEY` environment variable. Without it, the ready-made questions still work.

Projects, experience and skills all live in `lib/content.ts`. Rebuild the hero images with `node scripts/build-images.mjs <cutout.png>`.

<br/>

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| Styling | CSS, Tailwind base, Framer Motion |
| i18n | Custom translations (EN / HE) |
| Deployment | Vercel |

<br/>

## 🚀 Getting Started

```bash
git clone https://github.com/matan4749/matan-portfolio.git
cd matan-portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

<br/>

## 📁 Project Structure

```
matan-portfolio/
├── app/              # Next.js App Router pages
├── components/       # Reusable UI components
├── contexts/         # Language and preferences
├── lib/              # Content, preferences, glass effect
├── scripts/          # Hero image builder
├── translations/     # EN / HE translation strings
└── public/           # Static assets & images
```

<br/>

<div align="center">

Made with ❤️ by [Matan Amar](https://www.matanamar.xyz)

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=3,10,20&height=80&section=footer" width="100%"/>
</div>
