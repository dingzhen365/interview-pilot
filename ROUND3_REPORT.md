# Round 3 report

## Judge self-review and fixes

| Criterion | Gap found | Fix |
| --- | --- | --- |
| AI Integration and Technical Execution (30%) | The landing page did not say what was scripted versus model-powered. | Added a visible four-point Demo Mode engine explainer and explicit AI Mode description. The README documents the local signal-based engine, rubric, solver, and optional user-configured chat-completions path. |
| Originality and Problem Framing (25%) | The hero was too generic about its audience and difference. | Named remote-role job seekers and the instant, no-signup, live-listing, job-specific practice with copilot talking points. |
| Usefulness and User Experience (25%) | Jobs showed `0 jobs` during loading, URL import could be clicked repeatedly, and the no-results message did not mention filters. | Added loading/count feedback, a disabled Fetch URL button with progress text, and a clearer filtered empty state. |
| Usefulness and User Experience (25%) | A report offered export/print but no clear next practice action. | Added a written-test/interview continuation button and My Reports link. Older reports whose role differs from the selected role route to job selection. |
| Usefulness and User Experience (25%) | Ending an interview before answering created a misleading zero-score report; async progress was unclear. | The first-round action now leaves without a report; later rounds can end and save. Added separate next-question and report progress text. |
| Testing and Communication (20%) | Submission instructions and limitations were incomplete. | Rewrote README and Devpost text, added the submission checklist, MIT license, and `.gitignore`. |

No Round 1 or 2 feature was removed.

## Documentation

- Rewrote `README.md` with quick start, walkthrough, Demo/AI comparison, engine example, structure, tests, limitations, screenshot filenames, license, and credits.
- Rewrote `DEVPOST.md` with all requested submission sections, representative input/output, stack, data/provider and AI-assistance disclosures, and team information (382 words including headings).
- Added `SUBMISSION.md`, `LICENSE` (MIT, Copyright 2026 zhen), and `.gitignore` for dependencies, build output, and logs.

## Verification

- `npm install` — passed, exit 0 (`up to date in 1s`).
- `npm run build` — passed, exit 0; `tsc -b` and Vite produced `dist/index.html`, CSS, and JS with zero errors.
- `npm run smoke` — passed, exit 0: Mock interview, Rubric, Written test, Copilot, Solver, Jobs, and Blocked browser storage (all seven groups).
- The earlier dev/preview HTTP 200 and live Remotive checks were attempted from this build machine. `ROUND1_REPORT.md` and `ROUND2_REPORT.md` record port binding `EPERM` and Remotive DNS failure, so those live checks are **not verified**. No screenshots were attempted in this round, as instructed.

## Remaining for human submission

A live demo URL, five screenshots, and a 2–4 minute video are still needed. This directory is not currently a Git repository, so the submitter also needs to create and publish the public GitHub repository. No deployment, push, or Devpost submission was performed.
