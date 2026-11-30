# InterviewPilot — Round 3: Judge pass + submission docs (FINAL Codex round)

Context: Rounds 1 and 2 are done and verified. Round 1 added UI polish, 70 interview questions, 40 distinct MCQs, copilot panel, voice input, Question Solver, report export. Round 2 added 7 passing smoke groups, error boundary, blocked-storage fallback, and verified live Remotive (HTTP 200) and production preview (landing + JS + CSS all HTTP 200) by direct checks. Project at /data/home/interview-pilot. Read ROUND1_REPORT.md and ROUND2_REPORT.md first.

This is the FINAL Codex round for this session. Do not start new big features. Polish, document, and fix only the top gaps a judge would notice.

Hard rules:
- No backend, no database, no API key in source. Original code only.
- npm install and npm run build (tsc -b and vite build) MUST pass with zero errors; fix any error yourself. npm run smoke must pass.
- Do not remove any Round 1 or Round 2 feature. If something is broken, fix it; do not delete it silently — say so in ROUND3_REPORT.md.
- Do NOT attempt screenshots yourself: the sandbox cannot bind a port for the dev server, so screenshots will be captured separately after this round. Do NOT write screenshot placeholders into README.md — instead write the README so screenshots can be dropped into a screenshots folder later (list the exact filenames the docs expect: screenshots/landing.png, screenshots/jobs.png, screenshots/interview.png, screenshots/report.png, screenshots/solver.png).

## 1. Judge self-review (do this first, in code)
Read the AI OpenBuild judging criteria and check the app against each one:
- AI Integration and Technical Execution 30 percent: AI must be meaningful. Demo Mode is scripted (local banks + rubric) and AI Mode is BYO key. Make the AI story honest and visible: on the landing page and in README, state clearly what the Demo Mode engine does (adaptive follow-ups from answer signals, keyword-coverage rubric, local solver) and what AI Mode adds (real model questions, reports, solver answers via the user's own OpenAI-compatible key). Add one visible "How the Demo Mode engine works" explainer section on the landing page (3-4 bullets, no hype).
- Originality and Problem Framing 25 percent: make the problem framing sharp on the landing page — one sentence on who it is for (job seekers preparing for remote roles) and what makes it different (instant, no signup, job-specific practice from live listings + copilot talking points while you answer).
- Usefulness and User Experience 25 percent: fix the top 3 UX gaps you find by reading the pages (examples: unclear empty states, missing loading feedback, confusing navigation). List the gaps you fixed in ROUND3_REPORT.md. Do not invent new pages.
- Testing and Communication 20 percent: this round's docs (below) are the deliverable.

## 2. README.md (rewrite fully)
Write a complete README a judge can follow in 2 minutes:
- What it is, who it is for, demo link placeholder line (say: deploy the dist folder to any static host; no live URL is bundled yet).
- Quick start: npm install, npm run dev, open http://localhost:5173, click Try the demo.
- The exact demo walkthrough: Jobs (live Remotive or sample fallback) -> pick Software Engineer -> Mock interview (6 rounds, text or voice, copilot panel) -> End interview -> report with 5-dimension radar -> Written test (8 MCQ + 2 short, 15-min timer) -> My Reports (export JSON / print) -> Question Solver (paste a question, get answer + explanation).
- Demo Mode vs AI Mode table: what works without a key, what the BYO key adds, where the key is stored (browser localStorage only, never sent anywhere except the provider the user configures).
- How the Demo Mode engine works (question banks, follow-up signals, rubric scoring) with one concrete input/output example.
- Tech stack, project structure, how to run tests (npm run smoke, what the 7 groups cover), known limitations (see section 4), license (MIT), and credits (Remotive API, no other third-party data).

## 3. DEVPOST.md (rewrite fully, Devpost submission text)
Write it in Devpost submission structure, 250-400 words of description plus sections:
- Inspiration, What it does, How I built it, Challenges I ran into, Accomplishments, What I learned, What's next.
- Include: the AI method (Demo Mode scripted adaptive engine + optional BYO OpenAI-compatible model via chat completions; name the models the user can pick, e.g. any OpenAI-compatible model), representative input/output example (one interview question + follow-up + report scores), stack, providers (Remotive jobs API), datasets (built-in sample jobs + question banks written for this project), open-source components (React, Vite, Tailwind, lucide-react), AI assistance disclosure (built with the Codex coding agent; interview content and rubric designed for this project), and a clear statement that no pre-existing app code was reused (inspired by the idea of interview practice, all code written during this event).
- Team: solo builder, zhen (student).

## 4. Limitations and failure cases (honest, in both docs)
Document at least these, truthfully:
- Demo Mode is scripted, not a real model: questions come from curated banks, follow-ups from answer signals, scoring from a keyword/structure rubric. It cannot judge deep technical correctness the way a human interviewer could.
- Live jobs depend on Remotive; when the feed fails the app falls back to 6 built-in sample jobs with a banner.
- Voice input needs a browser with the Web Speech API (Chrome/Edge); other browsers fall back to typing.
- Import-from-URL often fails because job sites block browser fetching; pasting the description is the reliable path.
- AI Mode needs the user's own key and a provider that allows browser requests; if the AI call fails, the app falls back to Demo Mode content and says so.
- How the main feature was tested: npm run smoke (7 groups), npm run build, dev and preview HTTP 200 checks, live Remotive fetch from the build machine.

## 5. Repo hygiene for submission
- Add a MIT LICENSE file (Copyright 2026, zhen).
- Add a .gitignore for node_modules, dist, and local logs.
- Add SUBMISSION.md: a checklist for the human submitter — public GitHub repo (all source, README, LICENSE), Devpost fields to fill (title, description from DEVPOST.md, screenshots to capture, 2-4 minute demo video to record, demo link after deploying dist), what is still missing (live demo URL, screenshots, demo video), and the deadline (2026-12-11 12:45 Beijing). Do not push to GitHub and do not submit to Devpost.

## Verification (do all of this before finishing)
1. npm install passes.
2. npm run build passes.
3. npm run smoke passes (all 7 groups).
4. Write ROUND3_REPORT.md at the project root: the judge gaps you found and fixed (top 3-5), the docs you rewrote, verification commands and outcomes, and anything you could not complete.
