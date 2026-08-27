"use client";

import { useState } from "react";

type AnalysisResult = {
  riskLevel: "LOW" | "MEDIUM" | "HIGH";
  score: number;
  summary: string;
  categories: {
    security: {
      level: "LOW" | "MEDIUM" | "HIGH";
      score: number;
      summary: string;
    };
    accessibility: {
      level: "LOW" | "MEDIUM" | "HIGH";
      score: number;
      summary: string;
    };
    performance: {
      level: "LOW" | "MEDIUM" | "HIGH";
      score: number;
      summary: string;
    };
    migration: {
      level: "LOW" | "MEDIUM" | "HIGH";
      score: number;
      summary: string;
    };
  };
  findings: string[];
  recommendations: string[];
};

const categoryInfo = [
  {
    key: "security",
    title: "Security",
    icon: "🛡",
  },
  {
    key: "accessibility",
    title: "Accessibility",
    icon: "♿",
  },
  {
    key: "performance",
    title: "Performance",
    icon: "⚡",
  },
  {
    key: "migration",
    title: "Migration",
    icon: "↗",
  },
] as const;

function getLevelClass(level: string) {
  if (level === "HIGH") {
    return "border-red-500/20 bg-red-500/10 text-red-400";
  }

  if (level === "MEDIUM") {
    return "border-amber-500/20 bg-amber-500/10 text-amber-400";
  }

  return "border-emerald-500/20 bg-emerald-500/10 text-emerald-400";
}

function getBarClass(level: string) {
  if (level === "HIGH") {
    return "bg-red-400";
  }

  if (level === "MEDIUM") {
    return "bg-amber-400";
  }

  return "bg-emerald-400";
}

export default function AnalyzePage() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function analyzeCode() {
    if (!code.trim()) {
      setError("Please paste some code before starting the analysis.");
      return;
    }

    if (code.length > 20000) {
      setError(
        "Code input is too large. Please submit a smaller code change."
      );
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Analysis failed.");
      }

      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "The AI analysis could not be completed."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#070b14] text-white">
      {/* Background glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative border-b border-white/10 bg-[#070b14]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400 font-black text-slate-950">
                C
              </div>

              <h1 className="text-xl font-bold tracking-tight">
                CodePulse
              </h1>
            </div>

            <p className="mt-1 ml-12 text-xs text-slate-400">
              AI Code Change Intelligence
            </p>
          </div>

          <div className="hidden items-center gap-3 sm:flex">
            <span className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              AI System Online
            </span>

            <a
              href="/"
              className="rounded-lg border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:bg-white/5"
            >
              Dashboard
            </a>
          </div>
        </div>
      </header>

      {/* Main */}
      <section className="relative mx-auto max-w-7xl px-6 py-10">
        {/* Page intro */}
        <div className="mb-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Change Intelligence
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Analyze a code change.
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400">
            Understand technical risk, security, accessibility, performance,
            and future compatibility before your changes reach production.
          </p>
        </div>

        {/* Code input */}
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] shadow-2xl shadow-black/20">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <div>
              <p className="text-sm font-semibold text-white">
                Code change
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Paste the frontend code you want CodePulse to review.
              </p>
            </div>

            <span
              className={`rounded-lg border px-3 py-1.5 text-xs ${
                code.length >= 20000
                  ? "border-red-500/30 bg-red-500/10 text-red-400"
                  : "border-white/10 bg-black/20 text-slate-400"
              }`}
            >
              {code.length.toLocaleString()} / 20,000
            </span>
          </div>

          {/* Fake editor top bar */}
          <div className="flex items-center gap-2 border-b border-white/5 bg-black/20 px-5 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />

            <span className="ml-3 text-xs text-slate-400">
              frontend-change.tsx
            </span>
          </div>

          <div className="flex">
            {/* Line numbers */}
            <div className="hidden select-none border-r border-white/5 bg-black/10 px-4 py-5 text-right font-mono text-xs leading-6 text-slate-700 sm:block">
              {Array.from(
                {
                  length: Math.max(8, code.split("\n").length),
                },
                (_, index) => (
                  <div key={index}>{index + 1}</div>
                )
              )}
            </div>

            {/* Accessible textarea */}
            <div className="flex-1">
              <label htmlFor="code-change" className="sr-only">
                Frontend code input
              </label>

              <textarea
                id="code-change"
                value={code}
                onChange={(event) => setCode(event.target.value)}
                maxLength={20000}
                placeholder="// Paste your code change here..."
                spellCheck={false}
                aria-describedby="code-limit"
                className="min-h-[360px] w-full resize-y bg-transparent p-5 font-mono text-sm leading-6 text-slate-200 outline-none placeholder:text-slate-700"
              />
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-white/10 bg-black/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p id="code-limit" className="text-xs leading-5 text-slate-400">
              Maximum 20,000 characters. CodePulse provides recommendations
              and does not automatically modify or deploy your code.
            </p>

            <button
              type="button"
              onClick={analyzeCode}
              disabled={loading}
              className="group flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/10 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950/30 border-t-slate-950" />
                  Analyzing...
                </>
              ) : (
                <>
                  ✦ Analyze Change
                  <span className="transition group-hover:translate-x-1">
                    →
                  </span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div
            role="alert"
            className="mt-5 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300"
          >
            <div className="font-semibold">Analysis failed</div>
            <div className="mt-1 text-red-400/80">{error}</div>
          </div>
        )}

        {/* Empty state */}
        {!result && !loading && !error && (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categoryInfo.map((category) => (
              <div
                key={category.key}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition hover:-translate-y-1 hover:border-cyan-500/20 hover:bg-white/[0.04]"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-lg">
                  {category.icon}
                </div>

                <h3 className="font-semibold">
                  {category.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  CodePulse will evaluate your change for{" "}
                  {category.title.toLowerCase()} concerns.
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div
            role="status"
            aria-live="polite"
            className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-8"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10">
                <span className="h-6 w-6 animate-spin rounded-full border-2 border-cyan-400/20 border-t-cyan-400" />
              </div>

              <div>
                <p className="font-semibold">
                  CodePulse is analyzing your change...
                </p>

                <p className="mt-1 text-sm text-slate-400">
                  Checking risk, security, accessibility, performance and
                  migration.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        {result && !loading && (
          <div className="mt-8 space-y-6">
            {/* Result header */}
            <div
              role="status"
              aria-live="polite"
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
            >
              <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="mb-3 flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />

                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                      Analysis Complete
                    </p>
                  </div>

                  <h2 className="text-2xl font-bold">
                    AI Risk Assessment
                  </h2>

                  <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
                    {result.summary}
                  </p>
                </div>

                <div className="flex items-center gap-5">
                  <div className="text-center">
                    <div className="text-5xl font-black tracking-tight">
                      {result.score}
                    </div>

                    <div className="text-xs text-slate-400">
                      / 100
                    </div>
                  </div>

                  <div
                    className={`rounded-2xl border px-5 py-3 ${getLevelClass(
                      result.riskLevel
                    )}`}
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-widest opacity-70">
                      Risk
                    </p>

                    <p className="mt-1 text-lg font-bold">
                      {result.riskLevel}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Category cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {categoryInfo.map((category) => {
                const item = result.categories[category.key];

                return (
                  <div
                    key={category.key}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5">
                        {category.icon}
                      </div>

                      <span
                        className={`rounded-full border px-2.5 py-1 text-[10px] font-bold ${getLevelClass(
                          item.level
                        )}`}
                      >
                        {item.level}
                      </span>
                    </div>

                    <div className="mt-5 flex items-end justify-between">
                      <h3 className="font-semibold">
                        {category.title}
                      </h3>

                      <span className="text-sm font-bold text-slate-300">
                        {item.score}
                      </span>
                    </div>

                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/5">
                      <div
                        className={`h-full rounded-full ${getBarClass(
                          item.level
                        )}`}
                        style={{ width: `${item.score}%` }}
                      />
                    </div>

                    <p className="mt-4 text-xs leading-5 text-slate-400">
                      {item.summary}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Findings + Recommendations */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Findings */}
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/10 text-amber-400">
                    !
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      Findings
                    </h3>

                    <p className="text-xs text-slate-400">
                      Potential issues detected
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {result.findings.length > 0 ? (
                    result.findings.map((finding, index) => (
                      <div
                        key={index}
                        className="flex gap-3 rounded-xl border border-white/5 bg-black/10 p-4"
                      >
                        <span className="mt-0.5 text-amber-400">
                          •
                        </span>

                        <p className="text-sm leading-6 text-slate-400">
                          {finding}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-slate-400">
                      No significant findings detected.
                    </p>
                  )}
                </div>
              </div>

              {/* Recommendations */}
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
                    ✓
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      Recommendations
                    </h3>

                    <p className="text-xs text-slate-400">
                      Suggested improvements
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {result.recommendations.length > 0 ? (
                    result.recommendations.map(
                      (recommendation, index) => (
                        <div
                          key={index}
                          className="flex gap-3 rounded-xl border border-white/5 bg-black/10 p-4"
                        >
                          <span className="mt-0.5 text-emerald-400">
                            ✓
                          </span>

                          <p className="text-sm leading-6 text-slate-400">
                            {recommendation}
                          </p>
                        </div>
                      )
                    )
                  ) : (
                    <p className="text-sm text-slate-400">
                      No recommendations required.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Analyze another */}
            <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-cyan-500/10 bg-cyan-400/[0.03] p-6 sm:flex-row">
              <div>
                <h3 className="font-semibold">
                  Analyze another change
                </h3>

                <p className="mt-1 text-sm text-slate-400">
                  Review another frontend change with CodePulse.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  setCode("");
                  setError("");
                }}
                className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 px-5 py-2.5 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/20"
              >
                New Analysis
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}