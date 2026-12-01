# Nethaji K. — Personal Cybersecurity & Development Portfolio

Responsive multi-page React portfolio built with **React + Vite**, **Tailwind CSS**, **React Router**, **Motion**, and **Lucide React**.

## Pages & Architecture

- `/` — **Home**: Hero positioning, professional highlights, featured skills, featured projects, and contact callout.
- `/about` — **About / Resume**: Background summary, experience timeline, education, categorized skill matrix, and PDF resume download.
- `/projects` — **Projects**: Category filters (`All`, `Cybersecurity`, `Development`), search, and dedicated case-study routes (`/projects/:slug`).
- `/labs` — **Labs & Learning**: Toggleable tabs for `01 · Labs`, `02 · Learning`, and `03 · Certifications`.
- `/contact` — **Contact**: Recruiter contact details and validated contact form (supports Formspree or `mailto:` fallback).

## Updating Content (Data-Driven)

All portfolio content lives in `src/data/`:

- `src/data/profile.js` — Headline, email, LinkedIn/GitHub URLs, resume path, Formspree ID.
- `src/data/experience.js` — Work history and education details.
- `src/data/skills.js` — Featured skills, categorized skill matrix, and terminology.
- `src/data/projects.js` — Cybersecurity and Development project cards + detail pages.
- `src/data/labs.js` — Hands-on lab entries and outputs.
- `src/data/learning.js` — Continuous learning topics.
- `src/data/certifications.js` — Training courses, in-progress tracks, and planned certifications.

## Resume & Contact Form Setup

1. Replace `public/resume/Nethaji_K_SOC_Analyst_Resume.pdf` with your latest exported PDF resume.
2. Create a free Formspree form and set `VITE_FORMSPREE_ID=your_form_id` in `.env` (or update `formspreeId` in `src/data/profile.js`).

## Local Development

```bash
npm install
npm run dev
npm run build
```
