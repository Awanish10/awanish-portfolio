# Awanish Mishra — Scroll-Driven Portfolio

**Live:** https://awanish-portfolio-tau.vercel.app  
**Resume PDF:** https://awanish-portfolio-tau.vercel.app/resume.pdf

A scroll-driven interactive story — **"From one query to thousands of candidates"** — built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**, configured for static export (`output: 'export'`) on Vercel.

## Chapters

- **Opening** — Single glowing amber data dot introducing Awanish Mishra
- **Chapter 01 · The First Line** *(May 2019 – Jun 2021 · Persystent Software Solution)* — Dot morphs into a blinking cursor inside a JS/MySQL snippet
- **Chapter 02 · Exam Day** *(Jun 2021 – May 2026 · ThinkExam)* — Dot multiplies into a crowd of 60 dots, live counter to `300,000+`, and Excel rows flowing into MySQL
- **Chapter 03 · Into the Cloud** *(May 2026 – Present · Vensysco Technologies)* — Scroll-drawn SVG serverless architecture diagram (`Candidates → Amazon Cognito → AWS Lambda → RDS / S3` + `GitHub Actions`)
- **Chapter 04 · Proof** — Quick-jumpable sections for Summary, Companies (with logos), ThinkExam Clients (`ALLEN`: CSAT, DSAT, ALLEN Plus; `MADE EASY`: NST, Online MADE EASY, MADE EASY Challenge; `NLET`), Live Projects, Certifications & Education, and YouTube Playlists
- **Ending** — Email, WhatsApp, Resume PDF, LinkedIn, GitHub, YouTube, and Phone

## Accessibility & Performance

- Full **reduced motion** static fallback (`<MotionConfig reducedMotion="user">` + `useReducedMotion()`)
- **Chapter progress bar** + desktop traveling dot rail + **`Skip to summary`** recruiter shortcut
- Static export (`out/`), OpenGraph/Twitter preview metadata, security headers in `vercel.json`

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npx tsc --noEmit
npm run build
```
