# Round 2 report

## 1. Connectivity and jobs

- Ran the requested command: `curl -s -o /tmp/remotive.json -w "%{http_code} %{time_total}s" "https://remotive.com/api/remote-jobs?limit=5"`. Result: HTTP `000`, `0.000068s`, exit 6 (`Could not resolve host: remotive.com`). No JSON was written, so the job count and live title/company_name/url fields could not be confirmed from this machine.
- Code review: `fetchJobs()` maps a successful Remotive response to jobs and returns sample jobs with `fallback: true` for failed, empty, or invalid responses. The Jobs page displays loading skeletons until the request settles, then renders jobs; on fallback it renders the sample jobs and a visible feed-unavailable banner. The empty search result state also renders.
- URL import now reports blocked/unavailable fetching, HTTP failures, and empty descriptions clearly. The Jobs page displays the returned error and tells users to paste the description when browser fetching is blocked.

## 2. Production build and routes

- `npm install`: passed (`up to date`).
- `npm run build`: passed with zero TypeScript or Vite errors. Output: `dist/index.html`, `dist/assets/index-Dr_BJpI-.js`, and `dist/assets/index-DbwTi3Tf.css`. The HTML references both generated assets, and both files exist.
- Preview could not be served: `npm run preview -- --host 127.0.0.1 --port 4173` and `npm run preview -- --port 4174` both failed with `listen EPERM: operation not permitted`. `curl http://127.0.0.1:4174/` returned HTTP `000`. Thus landing page and hashed asset HTTP 200 checks could not be completed in this environment. No preview server remained running.
- Router review: `/`, `/jobs`, `/interview`, `/test`, `/reports`, `/settings`, `/solve`, and `/report/:id` are handled in `src/App.tsx`. Interview and test routes show “Choose a job first” when no job is selected; a missing report shows “Report not found.” A page crash now shows a recoverable error screen.

## 3. Extended smoke tests

`npm run smoke` passed:

```text
PASS Mock interview
PASS Rubric
PASS Written test
PASS Copilot
PASS Solver
PASS Jobs
PASS Blocked browser storage
All 7 smoke groups passed.
```

The new checks cover all five question families, five distinct next questions, short versus detailed follow-ups, five rubric dimensions and question-specific references, ten written questions and 100/below-50 scoring, copilot bullets and hints, solver bank and general method, sample/imported jobs, and blocked browser storage.

## 4. Fixes and remaining limits

- Added an app-wide React error boundary with a home recovery action.
- Protected all storage reads and writes and retained session data in memory if localStorage is blocked; solver history also has a session fallback.
- Improved URL import failures and empty-content messages.
- Gave an exact reference short answer full credit, making an all-correct written test score 100.
- Added `.ts` suffixes to runtime imports used by Node's TypeScript stripping in the extended smoke test.
- Reviewed `src/` for secrets: only user-entered `apiKey` settings and their use in the optional AI request path were found; no hard-coded API key or token was found.
- Live Remotive content and HTTP preview responses remain unverified because this sandbox cannot resolve the external host or bind a listening port. All code and offline checks above passed.
