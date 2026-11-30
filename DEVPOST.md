# InterviewPilot

**Team:** zhen, solo builder and student.

**Public repository:** https://github.com/dingzhen365/interview-pilot

**Judge path:** Demo Mode needs no API key. Click **Try the demo** to start.

## Inspiration

Remote job seekers need practice for the roles they want, without setup.

## What it does

InterviewPilot loads remote roles from the Remotive jobs API or six sample jobs. Pick a role for a six-round mock interview with typed or supported voice answers and copilot talking points. A 15-minute written test has eight multiple-choice and two short-answer questions. Reports show five skill dimensions; the solver provides answers or a method.

## How I built it

The app uses React, TypeScript, Vite, Tailwind CSS, and lucide-react. Demo Mode draws from project-written question banks, chooses follow-ups from answer signals, and scores keyword coverage, examples, and structure with a local rubric. For example, “Tell me about a feature you built and how you measured its success” might receive “In one project I improved checkout completion by 18% across two releases.” The next follow-up asks for a concrete example. A report might show Clarity 8/10 and Examples and evidence 7/10. Optional AI Mode uses the user's own key and an OpenAI-compatible provider through chat completions for questions, reports, test content, and solver answers. DeepSeek (`deepseek-chat`, `https://api.deepseek.com/v1`) is the verified AI Mode provider: HTTP 200 was proven on 2026-11-30 for a mock-interview question and a strict-JSON report validated against the app's checks. Settings offers presets for DeepSeek, OpenAI (`gpt-4o-mini`, `https://api.openai.com/v1`, not verified in this round), and Docode (`gpt-5.5`, `https://docode.cc/v1`). Docode remains unverified: it returned HTTP 503 (`group_daily_usage_authorization_unavailable`) on 2026-11-30. Presets fill only the base URL and model; users enter their own key, stored only in their browser's localStorage.

## Challenges I ran into

Demo Mode gives explainable practice but cannot verify deep technical correctness like a human interviewer. Browser restrictions can block Remotive, job-page URL imports, voice input, or AI requests. The app shows six samples when Remotive fails. Pasting a description is the reliable import path. Voice needs the Web Speech API, usually Chrome or Edge on desktop; Safari and iPhone do not support it, and typed answers work the same. When voice fails, the app shows what went wrong instead of failing silently. AI Mode needs a user key and a provider allowing browser requests; failed calls show a notice and fall back to Demo Mode content.

## Accomplishments

`npm run build` and `npm run smoke` pass. Dev and preview HTTP checks and a live Remotive fetch were attempted from the build machine; the round reports record their actual outcomes.

## What I learned

I learned to label practice scores clearly.

## What's next

Remotive is the only third-party data provider; sample jobs and question banks were written for this project. React, Vite, Tailwind CSS, and lucide-react are open-source components. I built the app with the Codex coding agent; the interview content and rubric were designed for this project. No pre-existing app code was reused; all app code was written during this event.
