# InterviewPilot

InterviewPilot helps job seekers prepare for remote roles with job-specific mock interviews, a timed written test, a question solver, and feedback reports. It runs as a static browser app. **Demo link:** no live URL is bundled yet; deploy the `dist` folder to any static host.

Public repository: [dingzhen365/interview-pilot](https://github.com/dingzhen365/interview-pilot).

## Quick start

```sh
npm install
npm run dev
```

Open http://localhost:5173 and click **Try the demo**. No signup or API key is needed.

## Two-minute demo walkthrough

1. Open **Jobs**. Listings load from Remotive when available; a banner identifies the six sample jobs used when the feed fails. Pick **Software Engineer** from the sample roles, or another software engineering listing.
2. Start a **Mock interview**. Answer six rounds by typing or using voice input in a supported browser. The copilot panel shows talking points and live answer hints. Choose **End interview** after at least one answer, or finish all six rounds.
3. Review the report, including the five-dimension radar chart, answer feedback, and next steps. Use **Try the written test** to continue with the selected role.
4. Take the **Written test**: eight multiple-choice questions, two short answers, and a 15-minute timer. Submit to see a scored report.
5. Open **My Reports** to revisit reports, export JSON, or print from a report view.
6. Open **Question Solver**, paste a question, and get an answer with an explanation or a general method.

## Demo Mode and AI Mode

**Demo Mode is the judge path and needs no API key.** Optional AI Mode has one-click provider presets in **Settings** that fill only the base URL and model; enter your own key separately and use **Test connection**.

| Provider preset | Base URL | Model | Verification status |
| --- | --- | --- | --- |
| DeepSeek | `https://api.deepseek.com/v1` | `deepseek-chat` | Verified AI Mode provider: HTTP 200 proven 2026-11-30 for a mock-interview question and a strict-JSON report validated against the app's checks |
| OpenAI | `https://api.openai.com/v1` | `gpt-4o-mini` | Available preset; not verified in this round |
| Docode | `https://docode.cc/v1` | `gpt-5.5` | Unverified — provider returned HTTP 503 (`group_daily_usage_authorization_unavailable`) on 2026-11-30 |

| Capability | Demo Mode, no key | AI Mode, bring your own key |
| --- | --- | --- |
| Interview questions | Curated local banks with signal-based follow-ups | Model-generated next questions via chat completions |
| Interview report | Keyword coverage and answer-structure rubric | Model-generated report; local rubric if the call fails |
| Written test | Local role-family questions and scoring | Model-generated questions and short-answer scoring; local fallback on failure |
| Question Solver | Local worked examples or a general method | Model answer; local fallback on failure |
| Setup | None | Set an OpenAI-compatible base URL, model name, and your own key in **Settings** |

The key is stored in this browser's `localStorage` only and sent directly to the provider you configure for requests. There is no application backend or database. When browser storage is blocked, session data remains in memory until the tab is closed. Use your own provider's privacy terms when deciding what to send.

### How the Demo Mode engine works

Five curated role-family question banks provide the initial questions. The next question is chosen from answer signals: length, named topics, examples, numbers, and tradeoffs. For example, after “In one project I improved checkout completion by 18% after simplifying the form and checking the drop off trend across two releases,” the next question can be “How did you measure that number, and what was the baseline?” The local report scores job-description keyword coverage, answer length, concrete examples, and clear action-to-result structure across **Professional ability, Clarity, Logic, Job fit, and Examples and evidence**. The solver searches a local bank of worked examples and otherwise gives a general method. These are practice heuristics, not a technical accuracy check.

## Stack and project structure

React 19, TypeScript, Vite, Tailwind CSS, lucide-react, Web Speech API where available, and browser `localStorage`. The app has no backend, database, or bundled API key.

- `src/pages/` — landing, jobs, interview, written test, reports, settings, and solver screens
- `src/components/` — shared UI, copilot chat, report, and radar chart
- `src/data/` — project-written sample jobs, question banks, and solver examples
- `src/lib/` — jobs, interview logic, rubric, tests, storage, and optional chat-completions client
- `scripts/smoke-test.mjs` — offline logic checks

## Tests

```sh
npm run build
npm run smoke
```

The build runs `tsc -b` and Vite. Smoke covers seven groups: mock interview, rubric, written test, copilot, solver, jobs, and blocked browser storage. Previous development and preview HTTP 200 checks and a live Remotive fetch were attempted from the build machine; see `ROUND1_REPORT.md`, `ROUND2_REPORT.md`, and `ROUND3_REPORT.md` for their actual outcomes. The smoke test is offline and cannot prove live provider or browser compatibility.

## Limits and failure cases

- Demo Mode is scripted, not a real model. Its curated questions, answer-signal follow-ups, and keyword/structure rubric cannot assess deep technical correctness like a human interviewer.
- Live jobs depend on the Remotive API. If the feed fails, six built-in sample jobs appear with a banner.
- Voice input needs the Web Speech API, typically in Chrome or Edge on desktop. Safari and iPhone do not support it; typed answers work the same. When voice fails, the app shows what went wrong instead of failing silently.
- Job sites often block browser fetching from a URL. Pasting the description is the reliable import path.
- AI Mode needs your own key and a provider that permits browser requests. If a model call fails, the app shows a fallback notice and uses Demo Mode content or scoring.

## Screenshots

The docs expect these files when screenshots are captured: `screenshots/landing.png`, `screenshots/jobs.png`, `screenshots/interview.png`, `screenshots/report.png`, and `screenshots/solver.png`.

## License and credits

MIT; see [LICENSE](LICENSE). The live jobs source is the [Remotive jobs API](https://remotive.com/api/remote-jobs); no other third-party data source is used. Sample jobs and practice content were written for this project.
