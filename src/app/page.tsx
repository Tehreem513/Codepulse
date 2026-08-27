"use client";

import Link from "next/link";

const features = [
  {
    title: "Risk Analysis",
    description: "Identify technical risks before they reach production.",
    icon: "⚡",
  },
  {
    title: "Impact Analysis",
    description: "Understand how a code change may affect your application.",
    icon: "◈",
  },
  {
    title: "Accessibility",
    description: "Detect accessibility concerns and improve usability.",
    icon: "♿",
  },
  {
    title: "Security",
    description: "Spot potential security concerns in your code changes.",
    icon: "◉",
  },
  {
    title: "Performance",
    description: "Find changes that may introduce unnecessary performance costs.",
    icon: "↗",
  },
  {
    title: "Migration",
    description: "Identify compatibility and future migration risks.",
    icon: "⇄",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070b14] text-white">
      {/* Background glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-20 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute right-0 top-40 h-[30rem] w-[30rem] rounded-full bg-blue-600/10 blur-3xl" />
      </div>

      {/* Navbar */}
      <header className="relative border-b border-white/10 bg-[#070b14]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="flex items-center gap-3">
            <div
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400 font-black text-slate-950 shadow-lg shadow-cyan-500/20"
            >
              C
            </div>

            <div>
              <p className="text-lg font-bold tracking-tight">CodePulse</p>
              <p className="text-xs text-slate-500">
                AI Code Change Intelligence
              </p>
            </div>
          </Link>

          <nav aria-label="Main navigation" className="flex items-center gap-3">
            <span className="hidden rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400 sm:inline-flex">
              <span
                aria-hidden="true"
                className="mr-2 mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400"
              />
              AI System Online
            </span>

            <Link
              href="/analyze"
              className="rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-[#070b14]"
            >
              Analyze Code
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-6 pb-16 pt-20 sm:pb-24 sm:pt-28">
        <div className="max-w-4xl">
          <div className="mb-6 inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-xs font-medium text-cyan-300">
            AI-powered frontend change intelligence
          </div>

          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Understand your code changes
            <span className="block text-cyan-400">
              before they reach production.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            CodePulse uses AI to review frontend code changes and highlight
            technical risk, accessibility, security, performance, and
            migration concerns.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/analyze"
              className="inline-flex items-center justify-center rounded-xl bg-cyan-400 px-6 py-3.5 font-semibold text-slate-950 shadow-lg shadow-cyan-500/10 transition hover:-translate-y-0.5 hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-[#070b14]"
            >
              Start an Analysis
              <span aria-hidden="true" className="ml-2">
                →
              </span>
            </Link>

            <a
              href="#features"
              className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3.5 font-medium text-slate-300 transition hover:bg-white/[0.07] focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              Explore Features
            </a>
          </div>
        </div>

        {/* Dashboard preview */}
        <div
          aria-label="CodePulse analysis preview"
          className="relative mt-16 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] shadow-2xl shadow-black/30"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-red-400/70"
              />
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-amber-400/70"
              />
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-emerald-400/70"
              />
              <span className="ml-3 text-xs text-slate-500">
                codepulse-analysis
              </span>
            </div>

            <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
              Analysis Ready
            </span>
          </div>

          <div className="grid gap-0 lg:grid-cols-[1.4fr_0.6fr]">
            <div className="border-b border-white/10 p-6 lg:border-b-0 lg:border-r">
              <p className="text-xs font-medium uppercase tracking-widest text-cyan-400">
                AI Code Review
              </p>

              <h2 className="mt-3 text-2xl font-bold">
                Frontend Change Assessment
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">
                Review your code changes and receive structured AI-powered
                findings and recommendations.
              </p>

              <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/5">
                <div className="h-full w-[86%] rounded-full bg-cyan-400" />
              </div>

              <div className="mt-2 flex justify-between text-xs text-slate-500">
                <span>Overall confidence</span>
                <span>86%</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-px bg-white/5">
              {[
                ["Risk", "LOW"],
                ["Score", "86"],
                ["Findings", "04"],
                ["Status", "Ready"],
              ].map(([label, value]) => (
                <div key={label} className="bg-[#0a101c] p-5">
                  <p className="text-xs text-slate-500">{label}</p>
                  <p className="mt-2 text-lg font-bold text-slate-100">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        aria-labelledby="features-heading"
        className="relative border-y border-white/5 bg-white/[0.015]"
      >
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
              What CodePulse checks
            </p>

            <h2
              id="features-heading"
              className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
            >
              One analysis. Multiple engineering perspectives.
            </h2>

            <p className="mt-4 leading-7 text-slate-400">
              Get a structured view of the most important concerns around a
              frontend code change.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="rounded-2xl border border-white/10 bg-[#0b111e] p-6 transition hover:-translate-y-1 hover:border-cyan-400/20"
              >
                <div
                  aria-hidden="true"
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-lg text-cyan-400"
                >
                  {feature.icon}
                </div>

                <h3 className="mt-5 text-lg font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
              Simple workflow
            </p>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              From code change to actionable insight.
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-slate-400">
              CodePulse keeps the workflow simple so developers can focus on
              understanding the change instead of manually checking every
              concern.
            </p>
          </div>

          <ol className="space-y-4">
            {[
              ["01", "Paste your code", "Provide the frontend code change you want reviewed."],
              ["02", "Run AI analysis", "CodePulse evaluates the change across multiple engineering areas."],
              ["03", "Review recommendations", "Use the findings to make safer, more informed decisions."],
            ].map(([number, title, description]) => (
              <li
                key={number}
                className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              >
                <span className="font-mono text-sm text-cyan-400">{number}</span>

                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="relative mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-3xl border border-cyan-400/20 bg-cyan-400/[0.06] p-8 text-center sm:p-12">
          <p className="text-sm font-medium text-cyan-300">
            Ready to review a change?
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            See what your code change could impact.
          </h2>

          <Link
            href="/analyze"
            className="mt-7 inline-flex rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-[#070b14]"
          >
            Analyze Code →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-7 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 CodePulse</p>
          <p>AI Code Change Intelligence</p>
        </div>
      </footer>
    </main>
  );
}