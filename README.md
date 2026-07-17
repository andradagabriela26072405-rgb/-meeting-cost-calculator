# Meeting Cost Calculator

A React + Tailwind dashboard that makes an in-progress meeting's salary cost visible in real time, then uses GPT-5.6 to offer a practical retrospective.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and add `OPENAI_API_KEY` if you want AI advice.
3. Run `npm run dev`, then open the Vite URL shown in your terminal.

The page works without an API key; only the optional advisor reports a helpful configuration message.

## Architecture

- `src/App.jsx` owns the meeting state and timer lifecycle. The interval is in a ref so it can be cleared reliably on stop or unmount.
- `src/components/SetupForm.jsx` renders average-salary and itemized-salary inputs. The UI locks while a meeting is live to preserve an auditable final cost.
- `src/components/LiveTimer.jsx` is the visual focus and receives derived values, keeping it presentational.
- `src/components/ResultsSummary.jsx` derives annual projections from the stopped meeting cost (52 weekly or 12 monthly occurrences).
- `src/components/AIAdvisor.jsx` isolates advisor presentation/loading feedback.
- `src/lib/meetingMath.js` centralizes the annual working-second assumption (8 × 5 × 48) and all formatting helpers.
- `server/index.js` is the only code that calls OpenAI. `OPENAI_API_KEY` stays on the server and is never bundled into the browser app.

## Cost model

`combined annual salary ÷ (8 hours × 5 days × 48 weeks × 3,600 seconds) × elapsed seconds`

The supplied [`sample-data.json`](./sample-data.json) includes three scenarios to make demo setup quick.
