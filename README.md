# CodePulse

AI-powered frontend code change intelligence that helps developers understand potential risks before their changes reach production.

## Project Brief

CodePulse solves the problem of frontend developers not having a fast, structured way to assess the risk of a code change before it reaches production — normally this requires a senior reviewer's manual judgment. It's built for frontend developers and small engineering teams who want an AI-assisted "second pair of eyes" before opening a pull request. I chose this idea because code review is often a bottleneck in fast-moving teams, and I wanted to explore whether AI could meaningfully assist with technical risk assessment (security, accessibility, performance) rather than just generating code.

## Live Application

🔗 **Live URL:** https://codepulse-alpha.vercel.app/

The application is deployed on Vercel and is fully functional — not a mockup. You can paste a frontend code diff and receive a real-time AI analysis.

## Overview

CodePulse analyzes frontend code changes using AI and provides a structured assessment across important engineering areas.

It helps developers identify potential:

* Technical risks
* Security concerns
* Accessibility issues
* Performance concerns
* Migration and compatibility risks

The goal is to make code review faster, clearer, and more actionable.

## Features

### AI Code Analysis

Paste a frontend code change and receive an AI-powered analysis with an overall risk level and score.

### Risk Assessment

CodePulse provides an overall assessment of the potential risk associated with a code change.

### Security Analysis

Identifies potential security concerns that may need attention.

### Accessibility Analysis

Highlights accessibility-related concerns and usability improvements.

### Performance Analysis

Identifies changes that could introduce unnecessary performance costs.

### Migration Analysis

Highlights compatibility and future migration considerations.

### Structured Recommendations

Analysis results include findings and actionable recommendations to help developers make safer decisions.

### Error & Loading States

The application provides clear feedback while an analysis is running and handles failed API requests gracefully.

## Tech Stack

* Next.js 16
* React 19
* TypeScript
* Tailwind CSS
* Google Gemini API via `@google/genai`
* Vitest
* React Testing Library
* Testing Library Jest DOM

## Project Structure

```text
Codepulse/
├── src/
│   └── app/
│       ├── analyze/
│       │   ├── page.tsx
│       │   └── page.test.tsx
│       ├── api/
│       │   └── analyze/
│       │       └── route.ts
│       ├── globals.css
│       ├── layout.tsx
│       └── page.tsx
├── vitest.config.ts
├── vitest.setup.ts
├── next.config.ts
├── package.json
└── README.md
```

## AI Integration Explained

CodePulse uses the **Google Gemini API** (via `@google/genai`) to analyze pasted frontend code changes.

**How it fits:** When a user submits a code diff, the Next.js API route (`/api/analyze`) sends the code to Gemini with a structured prompt instructing it to return a JSON object containing an overall risk score, and categorized findings across security, accessibility, performance, and migration/compatibility concerns.

**Why this approach:** Rather than a free-form chatbot response, the prompt explicitly requests structured JSON output so the UI can render consistent, actionable cards (risk level, category, recommendation) instead of unpredictable prose. This makes the AI's output directly usable in a developer workflow rather than just informative text.

**Prompt design (summary):** The prompt instructs Gemini to act as a senior frontend code reviewer, evaluate the diff strictly across the five categories above, and respond only in valid JSON matching a fixed schema — no markdown, no extra commentary. A post-processing step strips any stray markdown fences before parsing, since Gemini occasionally wraps JSON in ```json blocks.

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Tehreem513/Codepulse.git
cd Codepulse
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure the environment

Create a `.env.local` file in the project root:

```env
GEMINI_API_KEY=my_api_key
```

Do not commit `.env.local` or expose the API key publicly.

### 4. Run the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Available Scripts

### Development

```bash
npm run dev
```

Starts the Next.js development server.

### Production Build

```bash
npm run build
```

Creates a production build of the application.

### Production Server

```bash
npm run start
```

Starts the production server after a successful build.

### Lint

```bash
npm run lint
```

Runs ESLint to check the codebase for linting issues.

### Tests

```bash
npm run test
```

Runs the Vitest test suite.

## Testing

CodePulse includes automated tests for the Analyze page using Vitest and React Testing Library.

The test coverage includes:

* Rendering the analysis page
* Empty code validation
* Code input handling
* Loading state
* Successful API response
* API failure handling
* Resetting the analysis result

### Test Results

All automated tests are currently passing:

```text
Test Files  1 passed (1)
Tests       7 passed (7)
```

The test suite completed successfully with **7/7 tests passing**.

## Reflection

### What was hardest?

The hardest part was getting the AI to return **consistent, structured JSON**.

Gemini sometimes added markdown fences (` ```json `) or extra text around the response, which could break the `JSON.parse()` call. I added a cleanup step to strip those fences and ensure the response is processed as valid JSON.

Another tricky part was **error handling**. I had to consider different failure cases, including empty input, oversized code, API failures, and a missing API key. The goal was to make sure users always received a clear error message instead of a blank or frozen screen.

### What would I do differently next time?

I would start with a simpler UI and add the dark theme and visual polish later.

I spent a significant amount of time on styling and animations before the core functionality was fully solid. Next time, I would build the **API and tests first**, then focus on UI improvements. This would help me get a working product sooner and iterate more efficiently.

### One thing that surprised me?

I didn't realize how much difference a **good error message** can make.

Users don't just need to know that something failed — they need to understand what happened and what they can do next. Adding clear, actionable error states made the application feel more professional and trustworthy.

## Performance & Quality

The application was tested using Google Lighthouse directly on the live production deployment (https://codepulse-alpha.vercel.app/), on both mobile and desktop configurations.

### Mobile Lighthouse Results

| Category       | Score |
| -------------- | ----: |
| Performance    |    91 |
| Accessibility  |    95 |
| Best Practices |   100 |
| SEO            |   100 |

### Desktop Lighthouse Results

| Category       | Score |
| -------------- | ----: |
| Performance    |   100 |
| Accessibility  |    95 |
| Best Practices |   100 |
| SEO            |   100 |

The mobile Performance score exceeds the project target of **90+**.

No automated WCAG AA violations were detected by Lighthouse on either configuration.

## Accessibility

CodePulse follows accessibility-focused practices including:

* Semantic HTML elements
* Accessible labels for form controls
* Keyboard-accessible interactive elements
* Appropriate focus states
* ARIA attributes where required
* Clear heading hierarchy
* Accessible navigation

Lighthouse accessibility testing on the live deployment achieved a score of **95**.

## Accessibility Audit (WAVE)

In addition to Lighthouse, the application was audited using the **WAVE Web Accessibility Evaluation Tool** on the live production deployment (https://codepulse-alpha.vercel.app/).

**Results:**

* 0 Errors
* 0 Contrast Errors
* 7 Alerts (non-blocking, reviewed manually)
* 1 Feature, 20 Structural Elements, 15 ARIA attributes detected

**Concrete improvement made based on audit findings:**

The initial audit flagged a missing `lang` attribute and no identifiable page landmark regions. Based on this, I confirmed `lang="en"` was correctly set on the `<html>` element and wrapped the main page content in a `<main>` landmark inside `layout.tsx`. This gives screen reader users a clear, navigable page structure and improves compliance with WCAG 1.3.1 (Info and Relationships).

## Security

The Gemini API key is kept server-side through the Next.js API route.

Environment variables are excluded from version control through `.gitignore`.

The project does not expose the API key to the client-side interface.

## AI Analysis Flow

The analysis workflow is:

```text
Frontend Code Change
        ↓
   Analyze Request
        ↓
Next.js API Route
        ↓
   Gemini AI Analysis
        ↓
Structured Analysis Result
        ↓
Risk + Categories + Findings
        ↓
Recommendations
```

## Known Limitations & Future Improvements

**Known Limitations:**

* Analysis quality depends on the Gemini model's output and may occasionally miss edge cases in very large diffs.
* No persistent history — each analysis is stateless and not saved between sessions.
* Only supports pasted code, not direct GitHub PR/repo integration.
* Rate limiting on the Gemini API is not currently handled with a queue or retry mechanism.

**Future Improvements:**

* Add GitHub PR integration to analyze diffs directly from a pull request URL.
* Persist analysis history per user/session.
* Add retry-with-backoff for Gemini API rate limits.
* Expand test coverage to include the API route (`route.ts`) in addition to the Analyze page.

## Deployment & Operation

### Deployment Checklist

- [x] Application builds successfully with `npm run build`
- [x] Environment variables (`GEMINI_API_KEY`) configured in the Vercel dashboard, not committed to git
- [x] `.env.local` excluded via `.gitignore`
- [x] Production build tested locally with `npm run start` before deploy
- [x] All tests passing before deploy (7/7)
- [x] Lighthouse scores checked on the production build (not the dev server)
- [x] Error states manually tested (invalid/empty input, simulated API failure)
- [x] Live URL verified working after deploy
- [x] Deployment Protection disabled on the production URL so it is publicly viewable

**Signed off by:** Tehreem

### How It Fails Safely

* **Empty/invalid input:** The Analyze button is disabled and a validation message is shown if the code field is empty.
* **API failure (network/server error):** A clear error message is displayed instead of a blank or frozen screen, and the user can retry without reloading the page.
* **Missing/invalid API key:** The API route returns a structured error response, which the UI surfaces as a user-friendly message rather than a raw stack trace.
* **Malformed AI response:** If Gemini's response isn't valid JSON after cleanup, the app catches the parsing error and shows a generic "analysis failed, please try again" message rather than crashing.

### Rollback Plan & Monitoring

**Rollback:** Deployment is managed via Vercel, which keeps a history of all previous deployments. If a new deploy introduces a critical bug, rollback is done by re-promoting the last known-good deployment from the Vercel dashboard (or redeploying from the last stable commit on `master`) — no manual server steps required.

**Monitoring:** Currently monitored manually via Vercel's built-in deployment logs and runtime error logs.

## Repository

GitHub:

https://github.com/Tehreem513/Codepulse

## Project Status

CodePulse is a functional AI-enhanced frontend application with:

* AI-powered code analysis
* Structured risk assessment
* Error handling
* Loading states
* Automated tests
* Accessibility validation (Lighthouse + WAVE)
* Lighthouse performance testing
* Production build support

## License

This project was created as a frontend engineering project and is intended for educational and portfolio purposes.