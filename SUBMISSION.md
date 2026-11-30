# Human submission checklist

**Deadline:** 2026-12-11 12:45 Beijing time (UTC+8).

- [ ] Review the public repository at https://github.com/dingzhen365/interview-pilot and confirm it contains all source files, `README.md`, and `LICENSE`.
- [ ] Deploy the `dist` folder to a static host and add the live demo URL to the README and Devpost entry.
- [ ] Capture `screenshots/landing.png`, `screenshots/jobs.png`, `screenshots/interview.png`, `screenshots/report.png`, and `screenshots/solver.png` from the running app.
- [ ] Record a 2–4 minute demo video showing the Jobs → interview → report → written test → solver flow.
- [ ] Fill Devpost title **InterviewPilot**, description and sections from `DEVPOST.md`, public repository URL, demo URL, screenshots, video, team (zhen, solo student), and required event fields.
- [ ] Review the final entry and submit before the deadline.

## Judge and provider notes

- **Judge path:** Demo Mode needs no API key. Start with **Try the demo** and follow the walkthrough in `README.md`.
- **Verified AI Mode provider:** DeepSeek, model `deepseek-chat`, base URL `https://api.deepseek.com/v1`. HTTP 200 was proven on 2026-11-30 for a mock-interview question and a strict-JSON report validated against the app's checks.
- **Other presets:** OpenAI (`gpt-4o-mini`, `https://api.openai.com/v1`) is available but was not verified in this round. Docode (`gpt-5.5`, `https://docode.cc/v1`) is unverified: HTTP 503 (`group_daily_usage_authorization_unavailable`) on 2026-11-30. Do not present Docode as working.
- Presets fill the base URL and model only. Users supply their own key, stored only in their browser's localStorage; no API keys are bundled in source or docs.
- **Public repository:** https://github.com/dingzhen365/interview-pilot

Still missing: live demo URL, screenshots, and demo video. This checklist does not publish or submit anything.
