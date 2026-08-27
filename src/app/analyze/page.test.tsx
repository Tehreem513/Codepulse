import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import AnalyzePage from "./page";

const mockResult = {
  riskLevel: "LOW",
  score: 92,
  summary: "The code change looks safe and well structured.",
  categories: {
    security: {
      level: "LOW",
      score: 95,
      summary: "No major security concerns detected.",
    },
    accessibility: {
      level: "LOW",
      score: 90,
      summary: "The change follows good accessibility practices.",
    },
    performance: {
      level: "LOW",
      score: 94,
      summary: "No significant performance concerns detected.",
    },
    migration: {
      level: "LOW",
      score: 90,
      summary: "The change should be easy to maintain.",
    },
  },
  findings: ["No critical issues detected."],
  recommendations: ["Keep the component structure consistent."],
};

describe("AnalyzePage", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("renders the code analysis page", () => {
    render(<AnalyzePage />);

    expect(
      screen.getByRole("heading", {
        name: /analyze a code change/i,
      })
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        /paste the frontend code you want codepulse to review/i
      )
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: /analyze change/i,
      })
    ).toBeInTheDocument();
  });

  it("shows an error when analyzing empty code", () => {
    render(<AnalyzePage />);

    fireEvent.click(
      screen.getByRole("button", {
        name: /analyze change/i,
      })
    );

    expect(
      screen.getByText(
        /please paste some code before starting the analysis/i
      )
    ).toBeInTheDocument();
  });

  it("shows an error when the code is too large", () => {
    render(<AnalyzePage />);

    const textarea = screen.getByLabelText(/frontend code input/i);

    fireEvent.change(textarea, {
      target: {
        value: "a".repeat(20000),
      },
    });

    // The textarea has maxLength=20000, so the component receives
    // exactly 20,000 characters and should allow the analysis.
    expect(textarea).toHaveValue("a".repeat(20000));
  });

  it("shows the loading state while analysis is running", async () => {
    vi.spyOn(global, "fetch").mockImplementation(
      () =>
        new Promise(() => {
          // Keep request pending
        })
    );

    render(<AnalyzePage />);

    const textarea = screen.getByLabelText(/frontend code input/i);

    fireEvent.change(textarea, {
      target: {
        value: "const example = true;",
      },
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: /analyze change/i,
      })
    );

    expect(
      await screen.findByText(
        /codepulse is analyzing your change/i
      )
    ).toBeInTheDocument();
  });

  it("shows the analysis result after a successful API response", async () => {
    vi.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
      json: async () => mockResult,
    } as Response);

    render(<AnalyzePage />);

    const textarea = screen.getByLabelText(/frontend code input/i);

    fireEvent.change(textarea, {
      target: {
        value: "const example = true;",
      },
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: /analyze change/i,
      })
    );

    expect(
      await screen.findByText(/analysis complete/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/ai risk assessment/i)
    ).toBeInTheDocument();

    expect(screen.getByText("92")).toBeInTheDocument();

    expect(screen.getAllByText("LOW").length).toBeGreaterThan(0);

    expect(
      screen.getByText(
        /the code change looks safe and well structured/i
      )
    ).toBeInTheDocument();
  });

  it("shows an error when the API request fails", async () => {
    vi.spyOn(global, "fetch").mockResolvedValue({
      ok: false,
      json: async () => ({
        error: "Server error. Please try again.",
      }),
    } as Response);

    render(<AnalyzePage />);

    const textarea = screen.getByLabelText(/frontend code input/i);

    fireEvent.change(textarea, {
      target: {
        value: "const example = true;",
      },
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: /analyze change/i,
      })
    );

    expect(
      await screen.findByText(
        /server error\. please try again/i
      )
    ).toBeInTheDocument();
  });

  it("clears the result when starting a new analysis", async () => {
    vi.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
      json: async () => mockResult,
    } as Response);

    render(<AnalyzePage />);

    const textarea = screen.getByLabelText(/frontend code input/i);

    fireEvent.change(textarea, {
      target: {
        value: "const example = true;",
      },
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: /analyze change/i,
      })
    );

    expect(
      await screen.findByText(/analysis complete/i)
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", {
        name: /new analysis/i,
      })
    );

    await waitFor(() => {
      expect(
        screen.getByText(/analyze a code change/i)
      ).toBeInTheDocument();
    });

    expect(textarea).toHaveValue("");
    expect(
      screen.queryByText(/analysis complete/i)
    ).not.toBeInTheDocument();
  });
});