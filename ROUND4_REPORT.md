# Round 4 report

Date: 2026-11-30

## Changes

- Added one-click provider presets in `src/components/SettingsForm.tsx`:
  - DeepSeek: `https://api.deepseek.com/v1`, `deepseek-chat`, labeled **Verified 2026-11-30**.
  - OpenAI: `https://api.openai.com/v1`, `gpt-4o-mini`.
  - Docode: `https://docode.cc/v1`, `gpt-5.5`, labeled **Unverified — provider 503 on 2026-11-30**.
- Presets fill only the base URL and model, preserve the user's key, mark settings as unsaved, and clear the previous connection result. The existing Test connection handler uses the current form settings. Presets are disabled while a connection test is running.
- Retained the browser localStorage key-storage note. Added no API keys and left `src/lib/llm.ts` and its request shape unchanged.
- Updated `README.md`, `DEVPOST.md`, and `SUBMISSION.md` with the verified DeepSeek provider, Docode's unverified HTTP 503 status, the key-free Demo Mode judge path, and public repository https://github.com/dingzhen365/interview-pilot.

## Verification

- `npm install`: PASS (exit 0; up to date).
- `npm run build`: PASS (exit 0; TypeScript and Vite production build completed).
- `npm run smoke`: PASS (exit 0; all seven groups: mock interview, rubric, written test, copilot, solver, jobs, blocked browser storage).
- No build errors required fixes.

The DeepSeek HTTP 200 evidence for a mock-interview question and validated strict-JSON report, and Docode HTTP 503 evidence, are supplied by `ROUND4.md` for 2026-11-30. Live provider calls were not repeated in this round; OpenAI was not verified. The build and offline smoke checks do not establish browser/provider compatibility.
