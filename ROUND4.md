# Round 4 — AI provider presets + verified-provider docs

## Context
InterviewPilot is complete and verified (3 rounds done). AI Mode end-to-end was just proven with DeepSeek: POST https://api.deepseek.com/v1/chat/completions with model deepseek-chat returned HTTP 200 for both a mock-interview question (max_tokens 800) and a strict-JSON report (max_tokens 3000, temperature 0.3, validated against src/lib/llm.ts checks). Docode (https://docode.cc/v1) is still 503 group_daily_usage_authorization_unavailable as of 2026-11-30 — do NOT claim Docode works. Do NOT change src/lib/llm.ts request shape; it is already correct. Never put any API key in source, docs, or logs.

## Tasks
1. Settings page (src/components/SettingsForm.tsx): add one-click provider presets that fill base URL + model only — the user still types their own key. Presets: DeepSeek (base https://api.deepseek.com/v1, model deepseek-chat, label it "Verified 2026-11-30"), OpenAI (base https://api.openai.com/v1, model gpt-4o-mini), Docode (base https://docode.cc/v1, model gpt-5.5, label it "Unverified — provider 503 on 2026-11-30"). Keep the existing Test connection button working with whichever preset is chosen. Keep the note that the key is stored only in this browser localStorage.
2. Docs: update README.md, DEVPOST.md and SUBMISSION.md to state DeepSeek (deepseek-chat, https://api.deepseek.com/v1) is the verified AI Mode provider (HTTP 200 proven 2026-11-30), Demo Mode needs no key and is the judge path, Docode is listed as unverified (503), and the public repo is https://github.com/dingzhen365/interview-pilot. No API keys anywhere.
3. Verify: npm install, npm run build, npm run smoke must all pass. Fix any build errors you introduce.

## Constraints
- Original code only; no copied branding. Static Vite + React + TypeScript build, no backend, no key in source.
- Write a short ROUND4_REPORT.md listing what changed and the verification results.
