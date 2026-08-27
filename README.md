# CodePulse

AI-powered code change intelligence for frontend developers.

CodePulse helps frontend developers flag technical risks in their code before anything goes live. It uses AI to scan your frontend code for issues with security, accessibility, performance, and migration compatibility. Then it gives you a risk score, details what it found, and offers practical suggestions.

## Project Overview

Reviewing frontend code can eat up time—especially when you have to check changes from lots of technical angles.

CodePulse acts as a pre-review tool. The AI digs into your code and calls out potential problems early, so you catch them before they make it to production.

The idea isn’t to create yet another generic chatbot. CodePulse is about speeding up the frontend workflow, making it easy for developers to check a code change and instantly see what’s risky.

## Features

* AI-powered frontend code analysis
* Overall risk score (0–100)
* Security checks
* Accessibility checks
* Performance checks
* Migration and compatibility checks
* Detailed findings and suggestions
* Input validation
* 20,000-character code limit
* Handles loading and errors
* Responsive UI
* Accessible controls and feedback
* Production deployment with Vercel

## Tech Stack

* Next.js
* React
* TypeScript
* Tailwind CSS
* Google Gemini API
* Vitest
* Git & GitHub
* Vercel

## Getting Started

### Prerequisites

Make sure you have Node.js installed.

### Installation

Clone the repo and install the dependencies:

npm install

### Environment Variables

Set up your `.env.local` file in the project root, and add your Gemini API key:

GEMINI_API_KEY=my_gemini_api_key

(Plug in your real API key—not the example above.)

**Never commit your real API key to GitHub.**

### Start the Development Server

npm run dev

Then head to http://localhost:3000 in your browser.

## Architecture Overview

The app uses the Next.js App Router.

CodePulse
├── src/
│   └── app/
│       ├── page.tsx
│       ├── analyze/
│       │   ├── page.tsx
│       │   └── page.test.tsx
│       └── api/
│           └── analyze/
│               └── route.ts
├── public/
├── package.json
├── README.md
├── vitest.config.ts
└── vitest.setup.ts

### Main Parts

**Dashboard (`/`)**

This is where CodePulse drops you when you open it. Use the navigation to jump into code analysis.

**Analyze Page (`/analyze`)**

Paste your frontend code here to get it reviewed. Handles input validation, shows you when it's loading or errors out, and displays the AI’s findings.

**Analysis API (`/api/analyze`)**

Takes submitted frontend code, sends it to Gemini (on the server side), and returns a structured analysis.

**Tests**

Vitest handles automated testing—especially for the Analyze page.

## AI Integration

AI sits at the heart of CodePulse.

When you submit code for review, it goes to the backend route, where the Gemini API analyzes it in four areas:

* Security
* Accessibility
* Performance
* Migration compatibility

The AI sends back structured info—risk level, overall score, detailed category results, findings, and recommendations. This makes it easy to show the results on the frontend without confusion.

It’s important to note: CodePulse helps you review code. It doesn’t change or deploy anything on its own.

## Error Handling & Resilience

CodePulse anticipates and handles issues like:

* Empty code submissions
* Submissions over 20,000 characters
* Failed API requests
* Invalid or incomplete AI responses
* Missing AI configuration
* Loading feedback during analysis

If something breaks, you’ll see a clear error message—not just a blank or frozen screen.

To avoid hiccups, the Analyze button is disabled while analysis runs, so you don't accidentally submit multiple times.

## Accessibility

Accessibility was a priority throughout.

You’ll find:

* Semantic HTML (screen-reader friendly)
* Accessible form controls
* Clear labels and instructions
* Keyboard navigation for controls
* Visible status and error messages
* Good text contrast
* Layouts that work at any size

We also ran the production app through Chrome Lighthouse for audits.

## Testing

Vitest powers the automated tests.

Tests focus on the Analyze page. Currently they:

* Check that the analysis page renders properly
* Show an error if you try to analyze empty code

Run tests with:

npm test -- --run

Here’s the latest result:

Test Files  1 passed
Tests       2 passed

## Production Build

The production build was checked by running:

npm run build

Next.js finished successfully—TypeScript compilation, page generation, route optimization, all done right.

Main routes:

/
 /analyze
 /api/analyze

## Performance & Accessibility Audit

The production app was tested with Chrome Lighthouse on both mobile and desktop.

### Recent Lighthouse Scores

| Category       |  Mobile | Desktop |
| -------------- | ------: | ------: |
| Performance    |  **85** | **100** |
| Accessibility  |  **95** |  **95** |
| Best Practices | **100** | **100** |
| SEO            | **100** | **100** |

We made a few tweaks based on accessibility feedback—better text contrast and readability.

Lighthouse scores sometimes fluctuate—things like device type, network, browser, or caching can change results.

## Deployment

CodePulse ships to production with Vercel.

### Production URL

https://codepulse-alpha.vercel.app/

### Deployment Verification

Production was verified by:

* Opening the live dashboard
* Visiting the Analyze page
* Submitting frontend code for review
* Confirming Gemini AI runs the analysis
* Checking risk scores and category breakdowns
* Reviewing findings and suggestions
* Testing error messages
* Running Lighthouse audits

## Deployment Checklist

* [x] Build runs successfully
* [x] TypeScript compiles with no errors
* [x] Tests pass
* [x] AI analysis flow works locally
* [x] AI analysis flow works in production
* [x] Handles errors
* [x] Handles loading state
* [x] Responsive interface works
* [x] Passed Lighthouse audit
* [x] Live deployment finished
* [x] URL checked
* [x] Env vars correctly set in production

## Security Considerations

The Gemini API key stays in an environment variable—never checked into the repo.

All AI requests go through the server. The API key never touches the frontend.

CodePulse offers advice but doesn’t change or deploy your code.

## Known Limitations

* AI quality depends on Gemini’s performance
* Recommendations are meant to guide, not to trust blindly; always double-check as a developer
* Analysis history isn’t saved yet
* Tests focus on the Analyze page, not full end-to-end coverage yet
* Lighthouse scores vary with testing setup

## Future Improvements

* Add history and saved reports
* Add authentication
* Show more detailed, code-level findings
* Add more accessibility checks
* Grow unit and integration tests
* Add full end-to-end test coverage
* Add production monitoring and error tracking
* Broaden support for more languages and frameworks

## Rollback Plan

If an update breaks something, you can roll back to the last working deployment with Vercel.

With a Git workflow, just revert to the last good commit and redeploy.

## Repository

Find the code on GitHub:

https://github.com/Tehreem513/Codepulse

## License

Developed as a frontend capstone project.