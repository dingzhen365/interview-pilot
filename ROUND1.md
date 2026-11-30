# InterviewPilot - Round 1: UI polish + feature depth (judge-ready, Demo Mode first)

Context: InterviewPilot is a Vite + React + TypeScript + Tailwind static app at /data/home/interview-pilot, built for the AI OpenBuild hackathon on Devpost (first prize 150 dollars, deadline 2026-12-11 12:45 Beijing). Judging: AI Integration and Technical Execution 30 percent, Originality and Problem Framing 25 percent, Usefulness and User Experience 25 percent, Testing and Communication 20 percent. The current build is verified working (npm run build passes, smoke test passes) but a judge would mark it down: only about 310 lines of src, 5 generic questions per job family, 4 MCQ templates recycled into 8 questions, one generic reference answer for every round, plain UI, no interview copilot, no question solver, no voice input, no report export. Fix all of that WITHOUT breaking anything that already works. Demo Mode must work fully with NO signup and NO API key; AI Mode stays optional bring-your-own OpenAI-compatible key.

Hard rules:
- No backend, no database, no new paid service, no API key in source, no copying of any other app code or branding. Original code only.
- Keep all existing routes working: /, /jobs, /interview, /test, /report/:id, /reports, /settings. Add /solve for the Question Solver.
- Keep existing file structure and lib function signatures where possible; extend, do not rewrite from scratch.
- npm install and npm run build (tsc -b and vite build) MUST pass with zero errors; fix any error yourself. npm run smoke must still pass.
- Prefer no new npm dependencies. lucide-react is already installed - use its icons instead of emoji.
- Every Demo Mode screen must show a visible Demo Mode badge. Every new feature must work offline in Demo Mode.

## 1. UI/UX polish (design system + pages)
- Upgrade src/index.css into a real design system: consistent spacing, hover and focus states, focus-visible rings, skeleton shimmer for loading, empty-state and error-state styles, subtle gradients, sticky headers, responsive breakpoints (mobile-first). Keep the green brand color but add depth: gradient hero, soft shadows, rounded cards, clear hierarchy.
- Landing page: strong hero (headline, subhead, two CTAs: Try the demo and Browse jobs), a 3-step How it works (Pick a job, then Mock interview, then Written test, then Report), feature cards for Mock interview / Written test / Question Solver / Reports, a Demo Mode - no signup, no API key strip, and a small sample-report preview. No lorem ipsum, no placeholder text.
- Jobs page: search box, family filter chips (All, Engineering, Data, Product, Design, General), loading skeleton while fetching, clear fallback banner when Remotive fails (Live feed unavailable - showing sample jobs), job count, salary/location/tags visible, each card has Mock interview and Written test buttons.
- Interview page: two-column layout on desktop (chat left, copilot panel right; stacked on mobile), progress indicator (Round x of 6), elapsed timer, end-interview button with confirm, graceful empty state when no job is selected.
- Written test page: progress bar, question navigator (jump to any question, answered/unanswered states), flag-for-review toggle, visible countdown, confirm-before-submit dialog, auto-submit at 0:00.
- Reports page: filter by All / Interviews / Tests, sort newest first, per-report export (JSON download) and delete, print-friendly report view.
- Settings page: clear sections, warning that the key is stored only in this browser localStorage, test-connection button that reports success/failure honestly.

## 2. Content depth (no more recycled generic content)
- src/data/questionBank.ts: expand to at least 12 distinct, role-specific questions per family (engineering, data, product, design, general - 60 plus total), covering intro, behavioral (STAR), technical, situational, and closing questions. No duplicates across families except generic closers.
- src/lib/writtenTest.ts: expand each family MCQ bank to at least 8 DISTINCT questions (40 plus total) so the 8 generated MCQs never repeat a prompt; each with 4 options, one correct answer, and a specific explanation (not a generic sentence). Short-answer prompts must be job-specific.
- src/lib/demoInterviewer.ts: add more follow-up variety - at least 6 distinct follow-up templates chosen by answer signals (too short, no example, mentions a keyword, mentions a number or metric, vague claim, strong answer leading to a deeper probe). Never repeat a question already asked.
- src/lib/rubric.ts: per-round referenceAnswer must be specific to THAT question (derive from the question topic plus job keywords), not one generic string. Per-round comment must name what was missing (for example no concrete example, or few job keywords) or praise specifics. Add a 5th dimension Examples and evidence to the radar (dimensions: Professional ability, Clarity, Logic, Job fit, Examples and evidence).

## 3. Interview copilot panel (new, Demo Mode, offline)
- New src/lib/copilot.ts with two functions: keyPoints(job, question) returns 3 to 5 bullet points to cover for the current question, derived from the job description keywords and question type (intro: background plus motivation plus role fit; behavioral: Situation/Task/Action/Result prompts; technical: approach, tradeoffs, testing and edge cases; situational: steps, stakeholders, outcome). answerCoach(job, question, draft) returns wordCount, hasExample, hasStructure, keywordCoverage, and hints - live hints as the user types (for example Add a concrete example with a number, or Mention how this connects to a keyword).
- InterviewChat shows the copilot panel beside the chat: Key points to cover for the current question, live coach hints plus word count plus keyword coverage bar while typing. Label it clearly: Copilot - talking points, not a script.

## 4. Voice input
- In InterviewChat, add a microphone button using the Web Speech API (SpeechRecognition or webkitSpeechRecognition) with interim transcript appended into the answer box, start/stop state, and a clear fallback message when the browser does not support it (Voice input is not supported in this browser - type your answer instead). Never crash if the API is missing.

## 5. Question Solver (new page /solve)
- New page src/pages/Solve.tsx plus route plus nav link Question Solver.
- User pastes a written-test or exam question as text, optionally picks a role family, clicks Solve.
- Demo Mode (no key): local solver - match keywords against the expanded MCQ bank and a new src/data/solverBank.ts (at least 20 solved example questions across families, each with answer plus step-by-step explanation); if no match, return a structured generic solution method (restate the question, key concepts, step-by-step approach, how to verify) clearly labelled General method - no exact match in the local bank.
- AI Mode: use the BYO key via existing llm.ts chat() to answer with explanation; on any AI failure, fall back to the local solver and say so.
- Solved questions are saved to localStorage history (last 20) and shown below the form with re-view.

## 6. Reports export
- Add to src/lib/storage.ts or a new src/lib/exportReport.ts: download a report as JSON, and a print stylesheet / print button on ReportView (window.print with print CSS that hides nav and buttons).

## Verification (do all of this before finishing)
1. npm install passes.
2. npm run build passes (tsc -b and vite build).
3. npm run smoke passes.
4. Start npm run dev, curl the landing page and confirm HTTP 200, then stop the server.
5. Write a short ROUND1_REPORT.md at the project root listing what changed per section above, the exact verification commands and their outcomes, and anything you could not complete.
