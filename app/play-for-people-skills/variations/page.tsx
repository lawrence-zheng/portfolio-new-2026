"use client"

/** Review index for the ten Play For People Skills case study variations, with each one's SWOT. Not linked from the site. */
import Link from "next/link"
import Navbar from "@/components/navbar"
import { VARIATIONS } from "@/components/pfps/variations"
import { TW } from "@/components/pfps/assets"

const SWOT_LABELS = [
  ["s", "Strengths", "#15803D"],
  ["w", "Weaknesses", "#B91C1C"],
  ["o", "Opportunities", "#1D4ED8"],
  ["t", "Threats", "#A16207"],
] as const

export default function Variations() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Navbar />
      <section style={{ backgroundColor: TW.limeSoft }}>
        <div className="max-w-5xl mx-auto px-6 pt-24 pb-12">
          <p className="type-eyebrow text-gray-500 mb-3">Draft review · not public</p>
          <h1 className="type-h1 mb-4">Play For People Skills: 10 variations</h1>
          <p className="type-body text-gray-700 max-w-2xl">
            Same facts, same prototype, same 3M-style skeleton (hero, quick facts, playable prototype, Highlights, story). Each variation
            tests a different story angle or visual treatment. Under each one: a SWOT, and what changed after review.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-12 space-y-6">
        {VARIATIONS.map((v) => (
          <article key={v.n} className="rounded-2xl border border-gray-200 overflow-hidden">
            <div className="flex flex-col md:flex-row md:items-center gap-4 p-6 border-b border-gray-100">
              <div className="flex-1">
                <p className="font-mono text-xs font-semibold mb-1" style={{ color: TW.olive }}>
                  V{v.n}
                </p>
                <h2 className="type-h3 mb-1">{v.name}</h2>
                <p className="type-small text-gray-600 mb-2">{v.angle}</p>
                <p className="type-caption text-gray-500 italic">Hero: {v.hero}</p>
              </div>
              <Link
                href={`/play-for-people-skills/v${v.n}`}
                className="shrink-0 self-start md:self-center px-5 py-2.5 rounded-md text-sm font-semibold text-white"
                style={{ backgroundColor: TW.ink }}
              >
                Open V{v.n} →
              </Link>
            </div>
            {v.swot && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
                {SWOT_LABELS.map(([k, label, color]) => (
                  <div key={k} className="p-5">
                    <p className="type-eyebrow mb-2" style={{ color }}>
                      {label}
                    </p>
                    <ul className="space-y-1.5 type-caption text-gray-700 list-disc pl-4">
                      {v.swot![k].map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
            {v.changed && (
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                <p className="type-eyebrow text-gray-500 mb-2">Changed after review</p>
                <ul className="space-y-1 type-caption text-gray-700 list-disc pl-4">
                  {v.changed.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        ))}
      </section>
    </main>
  )
}
