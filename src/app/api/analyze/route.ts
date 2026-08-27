import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const code = body.code;

    if (typeof code !== "string" || code.trim().length === 0) {
      return NextResponse.json(
        { error: "Please provide code to analyze." },
        { status: 400 }
      );
    }

    if (code.length > 20000) {
      return NextResponse.json(
        {
          error:
            "Code input is too large. Please submit a smaller code change.",
        },
        { status: 413 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "AI service is not configured." },
        { status: 500 }
      );
    }

    const prompt = `
You are CodePulse, an AI-powered code change intelligence tool.

Analyze the submitted frontend code carefully.

Evaluate these engineering areas:

1. Security
2. Accessibility
3. Performance
4. Migration / Future Compatibility
5. Maintainability
6. Technical Risk

Return ONLY valid JSON.

Use exactly this structure:

{
  "riskLevel": "LOW" | "MEDIUM" | "HIGH",
  "score": number,
  "summary": "short professional summary",

  "categories": {
    "security": {
      "level": "LOW" | "MEDIUM" | "HIGH",
      "score": number,
      "summary": "short explanation"
    },

    "accessibility": {
      "level": "LOW" | "MEDIUM" | "HIGH",
      "score": number,
      "summary": "short explanation"
    },

    "performance": {
      "level": "LOW" | "MEDIUM" | "HIGH",
      "score": number,
      "summary": "short explanation"
    },

    "migration": {
      "level": "LOW" | "MEDIUM" | "HIGH",
      "score": number,
      "summary": "short explanation"
    }
  },

  "findings": [
    "finding 1",
    "finding 2"
  ],

  "recommendations": [
    "recommendation 1",
    "recommendation 2"
  ]
}

Rules:

- Scores must be between 0 and 100.
- Higher score means healthier/safer code.
- Do not invent problems.
- Only report issues reasonably supported by the submitted code.
- Keep findings concise.
- Keep recommendations practical.
- If a category has no meaningful issue, give it a high score and explain briefly.
- Focus on real frontend engineering concerns.
- Do not include markdown.
- Do not include code fences.
- Return JSON only.

Here is the frontend code to analyze:

${code}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    const text = response.text;

    if (!text) {
      throw new Error("AI returned an empty response.");
    }

    const cleanedText = text
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();

    const result = JSON.parse(cleanedText);

    return NextResponse.json(result);
  } catch (error) {
    console.error("CodePulse analysis error:", error);

    return NextResponse.json(
      {
        error:
          "The AI analysis could not be completed. Please try again.",
      },
      { status: 500 }
    );
  }
}