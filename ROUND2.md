# InterviewPilot — Round 2: Connectivity + robustness + extended tests

Context: Round 1 (UI polish, content depth, copilot panel, voice input, Question Solver, report export) is done. This round proves the app actually works end to end and hardens it. Project at /data/home/interview-pilot. Read ROUND1_REPORT.md first to know exactly what changed.

Hard rules:
- No backend, no database, no API key in source. Original code only.
- npm install and npm run build (tsc -b and vite build) MUST pass with zero errors; fix any error yourself. npm run smoke must pass.
- Do not remove any Round 1 feature. If a feature is broken, fix it; do not delete it silently — say so in ROUND2_REPORT.md.

## 1. Real connectivity test (from this machine)
- Run: curl -s -o /tmp/remotive.json -w "%{http_code} %{time_total}s" "https://remotive.com/api/remote-jobs?limit=5" and inspect the JSON: confirm it returns jobs with title, company_name, url. Record the HTTP code, latency, and job count in ROUND2_REPORT.md.
- In the app, verify fetchJobs() handles: Remotive OK (real jobs shown), Remotive failing (sample jobs + fallback banner). Check the Jobs page loading state and error state actually render (read the code; do not fake it).
- Verify the import-from-URL path fails gracefully with a clear message when a site blocks fetching.

## 2. Production build test
- Run npm run build, then start npm run preview in the background, curl the landing page (HTTP 200) and confirm the built JS/CSS assets load (curl a hashed asset URL from dist/index.html, HTTP 200), then stop the server.
- Walk every hash route in the built app by checking the router code covers them: /, /jobs, /interview, /test, /report/:id, /reports, /settings, /solve. Fix any route that 404s or renders blank (e.g. /interview with no job selected must show a graceful empty state, not crash).

## 3. Extended smoke tests (scripts/smoke-test.mjs)
Extend the smoke test to assert, using the real lib code (import the TS sources the same way the current smoke test does):
- Mock interview: firstQuestion returns a question for each of the 5 families; nextQuestion produces at least 5 distinct questions in a row for a job; follow-up questions DIFFER when the previous answer is short ("ok") vs detailed (a 60+ word answer mentioning team and a metric).
- Rubric: scoreInterview on 3 sample rounds returns overallScore 0-100, exactly 5 dimensions each scored 1-10, one roundAnalysis per round, each with a non-empty referenceAnswer that is NOT identical across different questions, plus non-empty strengths/weaknesses/suggestions.
- Written test: generateTest returns exactly 10 questions (8 MCQ with 4 options each + 2 short), all 8 MCQ prompts distinct; scoreTest with all-correct answers scores 100 and with all-wrong MCQ answers scores below 50.
- Copilot: keyPoints(job, question) returns 3-5 non-empty bullets; answerCoach returns wordCount matching the draft and at least one hint for a weak 5-word answer.
- Solver: solveLocal (or whatever the local solver function is called) returns an answer + explanation for at least one banked question and returns a clearly-labelled general method for an unmatched question.
- Jobs: fetchJobs is not testable in node without DOM — instead assert sampleJobs has at least 6 jobs covering at least 4 families, and makeImportedJob trims title/description.
- Print a clear PASS/FAIL per group and exit non-zero on any failure.

## 4. Robustness fixes
- Fix any TypeScript strict errors, unused imports, or React warnings you find.
- Add a global error boundary or a safe fallback so a crash in one page shows a friendly message instead of a blank screen.
- Confirm the app works with localStorage disabled/blocked (wrap storage access in try/catch) — read src/lib/storage.ts and fix if it can throw on load.
- Confirm no API key, token, or secret string exists anywhere in src/ (grep for apiKey usage only in Settings/storage context).

## Verification (do all of this before finishing)
1. npm install passes.
2. npm run build passes.
3. npm run smoke passes (with the extended assertions).
4. npm run preview serves the production build, landing page HTTP 200, one hashed asset HTTP 200.
5. Write ROUND2_REPORT.md at the project root: Remotive test result (HTTP code, latency, job count), preview test result, smoke test output, every fix made, and anything you could not complete.
