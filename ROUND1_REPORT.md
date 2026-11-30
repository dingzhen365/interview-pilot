# Round 1 report

## 1. UI and UX
- Added a consistent design system with focus rings, responsive cards, loading skeletons, empty and error states, progress bars, print styles, and softer gradients.
- Expanded the landing page with demo and browse CTAs, a four-part practice flow, feature cards, a no-signup Demo Mode strip, and a sample report preview.
- Added job family chips, search, count, feed fallback banner, and skeleton loading. The interview now shows six-round progress, elapsed time, an end confirmation, and a desktop copilot layout. The written test has a navigator, flags, progress, a countdown, submit confirmation, and timeout submission.
- Added report filters, newest-first sorting, export and delete actions. Settings can test the configured AI connection and explains browser-only key storage.

## 2. Content depth
- Added 14 distinct interview questions in each of five families (70 total).
- Added eight distinct, explained MCQs in each family (40 total), with two role-specific short prompts per generated test.
- Added six signal-based follow-up paths and question-specific reference answers and comments. The rubric includes Examples and evidence as its fifth dimension.

## 3. Interview copilot
- Added offline talking points and live answer coaching with word count, example and structure checks, keyword coverage, and hints.

## 4. Voice input
- Added SpeechRecognition and webkitSpeechRecognition support with interim transcript preview, start/stop controls, and a typed-input fallback.

## 5. Question Solver
- Added `/solve`, 20 local worked examples, MCQ matching, a clearly labeled general method, optional AI answers with local fallback, and browser history limited to 20 solutions.

## 6. Report export
- Added JSON downloads on report cards and report views, a print button, and print CSS.

## Verification
- `npm install` — passed, exit 0 (`changed 51 packages in 1m`).
- `npm run build` — passed, exit 0; TypeScript and Vite completed.
- `npm run smoke` — passed, exit 0.
- `node --experimental-strip-types --input-type=module` content count check — passed: 14 interview prompts and 8 unique MCQs per family; 20 solver examples.
- `npm run dev` — blocked by this sandbox: Vite failed to bind `0.0.0.0:5173` with `listen EPERM: operation not permitted`. Binding `127.0.0.1` and alternate ports also returned EPERM. `curl http://127.0.0.1:5173/` returned connection failure (HTTP code 000). Thus the HTTP 200 check could not be completed in this environment.
