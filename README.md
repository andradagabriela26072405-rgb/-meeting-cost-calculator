# Meeting Cost Calculator

A live tool that shows teams exactly how much a meeting costs, in real 
time, and uses AI to suggest whether it could have been shorter — or an 
email.

## Elevator Pitch

See the real cost of every meeting, before it's too late.

## Category

Work and Productivity

## Description

You enter the number of participants, their average salary, and the 
currency. Hit **Start Meeting**, and a live counter starts ticking up in 
real time, changing color as the cost climbs. Hit **Stop**, and get a 
summary: total cost, cost per minute, and what the meeting would cost 
over a year if it repeats weekly or monthly.

Paste in the meeting agenda, and **GPT-5.6** analyzes it to tell you 
whether the meeting could have been an email, plus suggests a shorter, 
more focused agenda for next time.

## How It Works

1. Fill in the setup form: number of participants, average salary, currency
2. Click **Start Meeting** — the live cost counter starts
3. Click **Stop Meeting** — see the full cost summary
4. (Optional) Paste the meeting agenda before starting to get AI feedback 
   from GPT-5.6 after the meeting ends

## Installation & Setup

### Requirements
- Node.js (v18 or later)
- An OpenAI API key (for the GPT-5.6 agenda analysis feature)

### Steps
\`\`\`bash
git clone https://github.com/YOUR-USERNAME/meeting-cost-calculator.git
cd meeting-cost-calculator
npm install
cp .env.example .env   # add your OpenAI API key inside .env
npm run dev
\`\`\`

Then open the local URL shown in the terminal (usually `http://localhost:3000`).

### Sample Data
See `sample-data.json` for example meeting scenarios (participants, 
salaries, sample agendas) you can use to test the app quickly.

## How Codex Was Used

The entire app was built with **Codex**, starting from a single detailed 
prompt specifying the full feature set: the setup form, the live timer, 
the cost-per-second calculation, the results summary, and the AI advisor.

Codex:
- Generated the component architecture (`SetupForm`, `LiveTimer`, 
  `ResultsSummary`, `AIAdvisor`) from the initial prompt
- Implemented the real-time cost logic, converting annual salary into a 
  per-second rate
- Wired up the API call structure to GPT-5.6 for the agenda analysis feature
- Handled edge cases (zero participants, empty inputs, immediate stop)

I then worked inside the same Codex session to iterate: asking it to 
explain its architecture, adjusting the color thresholds on the live 
counter, refining the GPT-5.6 prompt so its suggestions were more 
specific and useful, and testing the app end-to-end with sample data.

## How GPT-5.6 Was Used

After a meeting ends, the app sends GPT-5.6 the meeting agenda, duration, 
total cost, and number of participants. It's prompted to:
1. Judge whether the meeting could have been an email, with reasoning
2. Suggest a shorter, more focused agenda for next time
3. Suggest an ideal number of participants for this type of meeting

The response is displayed in an "AI Suggestions" card at the end of the 
results summary.

## Development & Deployment Notes

- Installed all project dependencies locally (`npm install`), which 
  generated `package-lock.json`
- Initialized Git locally and connected the project to the GitHub repository
- Authenticated with GitHub
- Resolved a conflict on `README.md`, keeping the application 
  documentation over the default GitHub-generated file
- Pushed the final project to GitHub

## Demo Video

[Link to YouTube video]

## Codex Session ID

[Session ID from /feedback]

## Built With

- codex
- gpt-5.6
- react
- javascript
- tailwindcss
- openai-api
