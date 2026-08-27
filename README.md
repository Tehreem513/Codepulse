# CodePulse

AI-powered code change intelligence for frontend developers.

## Project Brief

CodePulse helps frontend developers review code changes before they reach production. It uses AI to identify potential technical risks across security, accessibility, performance, and migration compatibility, then provides a risk score, findings, and practical recommendations. I chose this idea because reviewing frontend changes manually can be time-consuming, and an AI-assisted pre-review can help developers catch common concerns earlier.

## Features

* AI-powered frontend code analysis
* Overall risk score from 0–100
* Security analysis
* Accessibility analysis
* Performance analysis
* Migration/compatibility analysis
* Findings and recommendations
* Input validation and character limit
* Loading and error states
* Responsive interface
* Accessible form controls and status messages

## Tech Stack

* Next.js
* React
* TypeScript
* Tailwind CSS
* Claude/LLM API
* Vitest
* Vite
* Git & GitHub

## Getting Started

### Prerequisites

Make sure you have Node.js installed.

### Installation

Clone the repository and install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the project root and add the required AI API key:

```env
ANTHROPIC_API_KEY=your_api_key_here
```

Never commit your real API key to GitHub.

### Run the Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Architecture Overview

The application uses the Next.js App Router.

```text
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
└── README.md
```

### Main Parts

**Dashboard (`/`)**

Provides the main CodePulse landing experience and navigation.

**Analyze Page (`/analyze`)**

Provides the code input interface, loading state, error handling, and AI analysis results.

**Analysis API (`/api/analyze`)**

Receives the submitted frontend code, sends it to the configured AI model, and returns structured analysis data to the frontend.

**Tests**

Vitest is used to verify important behavior of the Analyze page.

## AI Integration

AI is the core intelligence layer of CodePulse rather than a chatbot feature.

When a user submits frontend code, the application sends the code to the backend analysis route. The backend uses an LLM to evaluate the change across four areas:

* Security
* Accessibility
* Performance
* Migration compatibility

The model is instructed to return structured analysis containing:

* Overall risk level
* Overall score
* Category scores
* Category summaries
* Findings
* Recommendations

This structured response allows the frontend to display consistent analysis results instead of showing an unstructured AI response.

The AI is used to assist developers with code review and decision-making. CodePulse does not automatically modify or deploy user code.

## Error Handling & Resilience

CodePulse handles several common failure cases:

* Empty code submission
* Code exceeding the 20,000-character limit
* Failed API requests
* Invalid or unsuccessful AI responses
* Loading states while analysis is running

Users receive a visible error message when an analysis cannot be completed.

The application also disables the analysis button while a request is in progress to prevent accidental duplicate submissions.

## Testing

The project uses Vitest for testing.

Current tests cover the Analyze page and include:

* Rendering the code analysis page
* Showing an error when the user attempts to analyze empty code

Run the test suite with:

```bash
npm test -- --run
```

Current test result:

```text
Test Files  1 passed
Tests       2 passed
```

## Production Build

The production build has been verified successfully with:

```bash
npm run build
```

The Next.js production build completes successfully without TypeScript compilation errors.

## Performance & Accessibility

The application was audited using Chrome Lighthouse in a mobile-emulated environment.

Latest audit results:

| Category       | Score |
| -------------- | ----: |
| Performance    |    94 |
| Accessibility  |    95 |
| Best Practices |   100 |
| SEO            |   100 |

The application was improved based on Lighthouse accessibility findings, including improving text contrast for better readability.

Performance was also improved during the audit process, with the latest Performance score reaching 94.

## Deployment

The application is designed for deployment with platforms that support Next.js, such as Vercel.

Before deployment:

* Confirm environment variables are configured
* Run the test suite
* Run the production build
* Verify the main dashboard
* Verify the analysis page
* Test the AI analysis flow
* Test error states
* Run a Lighthouse audit

## Deployment Checklist

* [x] Application builds successfully
* [x] TypeScript compilation passes
* [x] Tests pass
* [x] AI analysis flow works locally
* [x] Error handling implemented
* [x] Loading state implemented
* [x] Responsive interface implemented
* [x] Lighthouse audit completed
* [ ] Production deployment completed
* [ ] Production URL verified
* [ ] Production environment variables verified

## Rollback Plan

If a production deployment introduces a problem, the previous working deployment can be restored through the deployment platform. For a Git-based deployment workflow, the repository can also be reverted to the last known working commit and redeployed.

## Known Limitations

* AI analysis depends on the availability and response quality of the configured LLM API.
* AI recommendations should be reviewed by a developer rather than treated as guaranteed correctness.
* The current application does not persist analysis history.
* The current test suite focuses on the Analyze page and does not provide complete end-to-end coverage.
* Lighthouse scores can vary depending on browser conditions, device emulation, and network settings.

## Future Improvements

* Add analysis history and saved reports
* Add authentication for users
* Add more detailed code-level findings
* Add additional automated accessibility checks
* Expand unit and integration test coverage
* Add end-to-end testing for the complete analysis flow
* Add production monitoring and error tracking
* Support additional programming languages and frameworks

## License

This project was created as a frontend development capstone project.
