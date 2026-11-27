# Avinash Kumar — Interactive 3D Portfolio

Built with **React (Vite)**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

## Features
- **Split-Flap Role Board:** Mechanical airport-board role switcher (`Software Engineer`, `Web Developer`, `Full-Stack Dev`, `Tech Creator`, `Problem Solver`, `Fresher`).
- **4 Interactive 3D Arched Doors:** Hover preview panels, hanging studio spotlight pull-cord, and 3D hinged door-opening transitions into dedicated project pages.
- **Sticky Stacked Project Cards:** Device mockups (terminal, laptop, phone, YouTube) with clean tags and GitHub/YouTube links.
- **Interactive 3D Visiting Card Modal:** Flippable front/back digital card with quick links and email copy.
- **Education, Skills & Printable ATS CV:** Built-in A4 print-to-PDF resume viewer (`@media print` styled) and optional custom `/resume.pdf` support.

## Quick Setup & Run
```bash
npm install
npm run dev
```

## Personalize Before Publishing
Open `src/data/portfolioData.js` and update:
1. **`email`**: Replace `your.email@gmail.com` with your real Gmail.
2. **`portraitImage`** *(optional)*: Put your photo at `public/images/avinash-portrait.jpg` and set `portraitImage: '/images/avinash-portrait.jpg'`.
3. **`resumePdfUrl`** *(optional)*: Put your PDF at `public/resume.pdf` and set `resumePdfUrl: '/resume.pdf'`.
4. **Adding Future Projects**: Append new project objects inside the `projects` array of any door in `src/data/portfolioData.js`.

## Free Deployment (Vercel)
1. Push this folder to a repository on your GitHub (`Eravinash84`).
2. Sign in to [vercel.com](https://vercel.com) with GitHub and click **Add New Project**.
3. Select the repository and click **Deploy** (Vite settings are auto-detected).
