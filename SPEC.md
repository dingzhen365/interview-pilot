# InterviewPilot — SPEC

## What this is
InterviewPilot is a new, original web app built from scratch for the
AI OpenBuild competition on Devpost ($150 first prize, deadline
2026-12-11 12:45 Beijing time, student solo entry, Devpost account
ludgatekeckwf8992). English UI only, aimed at foreign judges.
Judge-friendly, zero-setup demo: it must work with NO signup and
NO API key.

## Reference (OfferGo) — use as logic reference only
The user had an older AI interview app (OfferGo, Electron + remote
Next.js frontend, local proxy on 127.0.0.1:38100). DO NOT copy its
code, branding, remote server (aiinterviewer.site), or any API keys.
Borrow only this flow, re-implemented from scratch:
- Mock interview: start with a position + job description. System
  prompt: "professional interviewer, one question at a time, follow
  up based on answers". The AI asks one question, the candidate
  answers, the AI follows up using the last ~12 messages of history.
- End of interview: the AI outputs a strict JSON report:
  overallScore 0-100, dimensions [{name, score 1-10}] at least 3
  (professional ability, clarity, logic, job fit), roundAnalysis
  [{question, answer, referenceAnswer, score, comment}] one entry
  per round, strengths, weaknesses, suggestions. Fallback score 60
  if the AI call fails.
- Written test: the AI answers / generates questions for a subject;
  candidate answers, then gets a score and explanation.
- Optional BYO-key mode: user enters an OpenAI-compatible base URL
  + key + model (same pattern as OfferGo, default model deepseek-chat
  in the old app). Keys are stored only in the browser localStorage,
  never shipped in code.
- Voice input in the old app used local Whisper; here use the
  browser Web Speech API with a typing fallback instead.

## Tech stack (fixed)
- Web app only. No Electron, no install, no backend server.
- Vite + React + TypeScript + Tailwind CSS. Static build.
- `npm install && npm run dev` and `npm run build` MUST pass.
- All state in React + localStorage. No signup, no database.
- No API key anywhere in the repo. No key in code, docs, or .env.

## 1. Jobs — browse real listings
- Primary source: Remotive API https://remotive.com/api/remote-jobs
  (free, no key). Fetch on the Jobs page, show title, company,
  location, type, salary when present, tags, and a link to the
  original posting. Handle API failure gracefully.
- Fallback: built-in sample jobs (at least 6: Software Engineer,
  Data Analyst, Product Manager, Frontend Developer, Backend
  Developer, UX Designer) with a realistic title, company, location,
  and full job description each. Show a clear "Sample jobs — live
  feed unavailable" note when the fallback is in use.
- Import a job: paste a job description as text, or paste a job
  posting URL (fetch it client-side when CORS allows; otherwise
  let the user paste the text). The imported job appears in the list.
- Every job card has two buttons: "Start mock interview" and
  "Start written test". Clicking one starts that flow for that job.

## 2. Mock interview — AI interviewer asks, human answers
- Start screen shows the job title and description, a round count
  (default 5 rounds), and a mode badge (Demo Mode or AI Mode).
- The interviewer asks exactly one question at a time.
- Answer input: text box (always available) plus a microphone
  button using the Web Speech API (SpeechRecognition) when the
  browser supports it; voice fills the text box, the user submits.
  If voice is unsupported, show "Voice not supported in this
  browser — type your answer" and keep typing working.
- Adaptive follow-ups: the next question must react to the answer
  (follow up on a weak/vague point, ask for an example, or move to
  the next topic). Never ask the same question twice.
- End Interview button at any time. Ending produces the report.
- Report page (same structure as OfferGo):
  overallScore 0-100 (big number + grade), a radar/bar chart of
  dimensions (at least 3, 1-10 each), per-round analysis cards with
  question, candidate answer, reference answer, score, comment,
  plus strengths, weaknesses, and suggestions lists.
  Draw the radar with plain SVG/CSS (no chart library needed, or
  use a tiny inline SVG radar). Reports are saved in localStorage
  and listed on a "My Reports" view; each report can be re-opened.
- Demo Mode (default, NO key): a built-in scripted interviewer.
  Question bank per job family (engineering, data, product, design,
  general) with an intro question, a technical question, a
  behavioural question, a problem-solving question, and a closing
  question. Follow-ups pick from templates based on the answer:
  short answer (< 20 words) -> "Could you give a concrete example?";
  answer mentions a keyword (team, led, built, data, user) ->
  follow up on that keyword; otherwise move to the next bank
  question. Scoring is a local rubric: answer length, keyword
  coverage vs the job description, presence of a concrete example
  (numbers, "for example", past tense action verbs), and structure.
  Map the rubric to overallScore 0-100 and dimensions 1-10.
  Clearly label every Demo Mode screen "Demo Mode — scripted
  interviewer, no API key needed".
- AI Mode (optional BYO key): Settings page lets the user enter
  base URL (default https://api.openai.com/v1), API key, and model.
  Stored in localStorage only. Calls POST {baseURL}/chat/completions
  with the OfferGo-style prompts above (one question at a time,
  last 12 history messages, maxTokens 800; final report prompt
  asking for strict JSON only, maxTokens 3000, temperature 0.3).
  Parse the JSON strictly; on parse failure or API error, fall
  back to the Demo Mode rubric report and say so on the report.
  If no key is configured, the app stays in Demo Mode.

## 3. Written test — timed, auto-scored
- Generated from the chosen job description (no key needed):
  8 multiple-choice questions + 2 short-answer questions, drawn
  from a generator that builds questions from the JD keywords and
  from a built-in bank per job family (same families as above).
  In AI Mode, optionally regenerate the questions with the LLM;
  if that fails, use the local generator.
- Timer: 15 minutes, countdown shown, auto-submit at 0:00.
- Auto-score: MCQs are scored exactly; short answers are scored
  by the local rubric (keyword coverage + length) in Demo Mode,
  or by the LLM in AI Mode. Show total score, per-question
  correct answer + explanation, and a short strengths/weaknesses
  summary. Save the result to "My Reports".

## 4. Landing page
- A simple landing page explaining the flow in 4 steps:
  Pick a job -> Mock interview -> Written test -> Report.
- Hero, a short "How it works" section, a "Try the demo — no
  signup, no API key" button that jumps to Jobs, and a note about
  Demo Mode vs BYO-key AI Mode. Clean, modern, judge-friendly.

## 5. Pages / routes (single-page app, hash or router)
- `/` Landing, `/jobs` Job browser + import, `/interview`
  Mock interview, `/test` Written test, `/report/:id` Report,
  `/reports` My Reports, `/settings` BYO-key settings.
- Top nav with the InterviewPilot name, Jobs, My Reports, Settings,
  and a Demo Mode badge. Mobile responsive.

## 6. README + Devpost copy
- README.md: project name, what it does, 1-click demo steps
  (npm install, npm run dev, open http://localhost:5173, click
  "Try the demo"), how Demo Mode and AI Mode work, how to add a
  key, tech stack, folder structure, and a Screenshots section
  with placeholders (screenshot files not required).
- DEVPOST.md: Devpost-ready project description (inspiration,
  what it does, how it was built, challenges, what is next),
  150-250 words, English, no claims about keys or servers.

## File structure (expected)
- package.json, vite.config.ts, tsconfig.json, index.html
- src/main.tsx, src/App.tsx, src/index.css
- src/data/sampleJobs.ts, src/data/questionBank.ts
- src/lib/jobs.ts (Remotive fetch + fallback + import)
- src/lib/demoInterviewer.ts (scripted questions + follow-ups)
- src/lib/rubric.ts (local scoring -> report JSON)
- src/lib/llm.ts (OpenAI-compatible chat completions client)
- src/lib/writtenTest.ts (question generation + scoring)
- src/lib/storage.ts (localStorage reports + settings)
- src/components/ (JobCard, InterviewChat, ReportView, RadarChart,
  WrittenTestView, SettingsForm, Landing)
- src/pages/ (Landing, Jobs, Interview, WrittenTest, Reports, Settings)
- README.md, DEVPOST.md

## Verification before finishing
- Run `npm install` then `npm run build` — it must pass with no
  errors. Fix TypeScript and build errors yourself.
- Run `npm run dev` briefly and confirm the dev server starts
  and serves the landing page (curl the page, check HTTP 200).
- Smoke-test the Demo Mode logic: the scripted interviewer must
  produce at least 5 questions, follow-ups must change based on
  different answers, and the rubric must produce a report with
  overallScore, at least 3 dimensions, and one roundAnalysis entry
  per round. Write a tiny node script (scripts/smoke-test.mjs)
  that imports the rubric/demo logic and asserts this, and run it.
- Do not add Electron, a backend, a database, or any API key.
- Keep the UI entirely in English. Keep the code original.
