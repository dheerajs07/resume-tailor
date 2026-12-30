# Resume Tailor — AI & FDE (Mobile-First Web App)

A mobile-friendly Progressive Web App (PWA) built for **Dheeraj Singh** to tailor his **AI Engineer / Forward Deployed Engineer (FDE)** LaTeX resume to any Job Description right from a phone.

## Features
- **Paste or Attach JDs** — Paste text or attach `.txt`, `.md`, `.pdf`, `.docx`, or **JD screenshots** (`.png/.jpg/.webp` via AI Vision).
- **Instant Mode (Zero API Key)** — Client-side skill extraction, ATS match scoring, project/skill reordering, role-aligned summary tailoring, and valid 1-page `resume.tex` generation (works offline!).
- **AI Mode (Optional BYO Key)** — Connect a **Google Gemini** key (free tier available) or **Anthropic Claude** key for deep bullet tailoring and screenshot reading. Keys stay strictly inside your browser's `localStorage`.
- **1-Tap Mobile Actions** — Copy `.tex`, Download `.tex`, **Open in Overleaf** (compiles directly to PDF), or **Save as PDF** (clean A4 print preview).
- **Diff View & Keyword Coverage** — See matched skills, missing JD skills (never fabricated), and exact line-by-line changes.
- **History & Base Resume Editor** — Revisit tailored versions per company and edit your base `resume.tex` anytime.
- **Installable PWA** — Add to your Android/iOS home screen for app-like access.

## Deploy on GitHub Pages
1. Push this repo to GitHub on branch `main`.
2. In your GitHub repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The included `.github/workflows/pages.yml` automatically deploys the app to:
   `https://<your-username>.github.io/<repo-name>/`

## Local Usage
Just open `index.html` in a browser or serve locally:
```bash
python -m http.server 8080
```
Then visit `http://localhost:8080`.
