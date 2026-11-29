"use client"

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import Navbar from "@/components/navbar"
import StrategyDiagram from "@/components/strategy-diagram"
import DensityDiagram from "@/components/density-diagram"
import AiProvenanceMockup from "@/components/ai-provenance-mockups"
import { useColorContext } from "@/context/color-context"
import "@/app/animations.css"
import "@/styles/case-study.css"

/**
 * Exploratory alternate layout of the 3M case study (/3m stays the real one).
 * Desktop (lg+): sticky two-column story. Text steps scroll on the left; the
 * visual panel on the right stays pinned and crossfades to the active step's figure.
 * Below lg: each step shows its figure inline above its text, no sticky.
 * "Quick read" swaps every step's paragraphs for a one-line gist.
 */

type TakeawayKey = "trust" | "context" | "evidence" | "ambiguity"

const TAKEAWAYS: { key: TakeawayKey; title: string; chapter: string }[] = [
  { key: "trust", title: "Designs AI people trust", chapter: "trust" },
  { key: "context", title: "Builds the right thing for the context", chapter: "redesign" },
  { key: "evidence", title: "Backs strategy with evidence", chapter: "evidence" },
  { key: "ambiguity", title: "Comfortable with ambiguity", chapter: "domain" },
]

type Visual =
  | { kind: "image"; src: string; width: number; height: number; alt: string; plain?: boolean; muted?: boolean }
  | { kind: "node"; render: (accent: string) => ReactNode }

type Step = {
  id: string
  title: string
  gist: string
  body: ReactNode[]
  caption: string
  visual: Visual
}

type Chapter = {
  id: string
  number: string
  eyebrow: string
  takeaway?: TakeawayKey
  steps: Step[]
}

function Mockup({ variant, label, verdict, pass }: { variant: "separate" | "icon" | "italic"; label: string; verdict: string; pass: boolean }) {
  return (
    <div
      className={`w-full max-w-lg rounded-xl border bg-white overflow-hidden ${pass ? "border-green-200 shadow-xl" : "border-gray-200 shadow-md"}`}
    >
      <div className="flex items-center justify-between gap-3 px-5 py-3 border-b border-gray-100">
        <span className="type-caption font-semibold text-gray-700">{label}</span>
        <span
          className={`type-caption font-semibold px-2.5 py-0.5 rounded-full shrink-0 ${
            pass ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-500"
          }`}
        >
          {verdict}
        </span>
      </div>
      <div className="px-5 py-6 bg-gray-50">
        <AiProvenanceMockup variant={variant} label={label} />
      </div>
    </div>
  )
}

function ResultsCard({ accent }: { accent: string }) {
  return (
    <div className="w-full max-w-lg rounded-2xl bg-white border border-gray-200 shadow-xl p-8 md:p-10">
      <p className="type-eyebrow text-gray-500 mb-2">Average chronic-condition HCC RAF score</p>
      <p className="type-h1" style={{ color: accent }}>
        +25%
      </p>
      <p className="type-small text-gray-600 mt-2">With the AI nudges I designed vs. without them</p>
      <div className="my-8 h-px bg-gray-200" />
      <blockquote className="type-h3 text-gray-900">
        &ldquo;It has been much easier for the team to prioritize what to work on.&rdquo;
      </blockquote>
      <cite className="not-italic type-caption text-gray-500 block mt-3">CDI team · Lehigh Valley Health Network</cite>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 opacity-80">
        <Image src="/3m/logos/lvhn.png" alt="Lehigh Valley Health Network" width={960} height={194} className="h-5 w-auto" />
        <Image src="/3m/logos/baylor-scott-white.png" alt="Baylor Scott & White Health" width={1200} height={212} className="h-5 w-auto" />
        <Image src="/3m/logos/ohiohealth.png" alt="OhioHealth" width={582} height={128} className="h-4 w-auto" />
        <Image src="/3m/logos/mayo.png" alt="Mayo Clinic" width={1420} height={273} className="h-5 w-auto" />
      </div>
    </div>
  )
}

const CHAPTERS: Chapter[] = [
  {
    id: "problem",
    number: "01",
    eyebrow: "The starting point",
    steps: [
      {
        id: "flat-list",
        title: "The AI found plenty. Nobody could tell what mattered.",
        gist: "Every AI finding landed as an identical row, so specialists sorted them by hand.",
        body: [
          "3M's HCC Management software uses AI to scan medical documentation and prior billing for evidence of missed diagnoses. Clinical documentation (CDI) specialists review that evidence before it goes to doctors.",
          "When I joined, every finding showed up as the same row in a table: a code, a source note and a date. Whether it affected reimbursement, was already documented this year, or was outranked by another diagnosis sat a click deep or wasn't shown at all.",
        ],
        caption: "The legacy list. Every finding gets the same row.",
        visual: {
          kind: "image",
          src: "/3m/before-flat-list-trim.png",
          width: 799,
          height: 678,
          alt: "Legacy diagnosis list: AI findings rendered as identical rows with only a code, source note, and date",
          muted: true,
        },
      },
    ],
  },
  {
    id: "domain",
    number: "02",
    eyebrow: "Getting my bearings",
    takeaway: "ambiguity",
    steps: [
      {
        id: "learning",
        title: "No medical training, and no other designers.",
        gist: "I learned HCC coding from experts and moved research to the people who use the app all day.",
        body: [
          "I was the only designer and researcher on a team of about 30 engineers, product owners, QA and customer support. I also had zero medical background. So I asked subject matter experts the basic questions (lots of them) until HCC coding made sense, and shadowed documentation specialists at their desks to see where their time went.",
          "Most feedback came from customer calls with administrators and buyers, who judged designs by click count. I shifted recruiting toward the CDI specialists themselves. In enterprise software, the people who buy the tool usually aren't the ones living in it.",
        ],
        caption: "Customers aren't users in enterprise software. I recruited the users.",
        visual: {
          kind: "image",
          src: "/3m/customers-users.png",
          width: 697,
          height: 1075,
          alt: "Diagram of a hospital: administrators and the head of CDI are customers who buy the software; CDI specialists and providers are the users",
          plain: true,
        },
      },
    ],
  },
  {
    id: "evidence",
    number: "03",
    eyebrow: "Convincing stakeholders",
    takeaway: "evidence",
    steps: [
      {
        id: "twenty-percent",
        title: "The data said we weren't the main character.",
        gist: "Only about 20% of specialists worked from our worklist. The rest lived in Epic, Excel and Access.",
        body: [
          "I pushed for product analytics so we could see how the app was really used. Only about 20% of specialists worked from our worklist. The rest lived in Epic, and in Excel or Access lists their team leads assigned.",
          "What I saw at every site visit backed that number up.",
        ],
        caption: "Epic sits at the center of a specialist's day. Our app is one of the tools around it.",
        visual: {
          kind: "image",
          src: "/3m/integrations-3.png",
          width: 3072,
          height: 2210,
          alt: "Epic at the center of the specialist's tool ecosystem, ringed by Excel, Access, and other everyday tools, with our app connected as one supporting node",
          plain: true,
        },
      },
      {
        id: "two-routes",
        title: "So I argued for being a great supporting tool.",
        gist: "Leadership wanted our app at the center. I showed them the faster route to their own adoption goal.",
        body: [
          "Leadership wanted specialists working in our app instead of elsewhere, which meant rebuilding the lists they already kept. I used the 20% number to argue the other way: fit the workflow specialists already have, and adoption follows.",
          "Plugging into those lists also cost far less engineering time than rebuilding them inside our app. That convinced leadership to stop competing for the center of the workflow.",
        ],
        caption: "Two routes to the same adoption goal. One fights the specialist's desk, the other fits it.",
        visual: { kind: "node", render: (accent) => <StrategyDiagram primaryColor={accent} /> },
      },
    ],
  },
  {
    id: "redesign",
    number: "04",
    eyebrow: "The redesign",
    takeaway: "context",
    steps: [
      {
        id: "hcc-groups",
        title: "Give the list the hierarchy specialists already think in.",
        gist: "Findings grouped by HCC, with outranked categories flagged so nobody reviews work that can't count.",
        body: [
          "Specialists think in HCCs, the categories that decide reimbursement. I grouped every finding under its HCC and flagged categories already outranked by a more severe one, which ended review work that could never matter.",
          "Grouping by HCC wasn't my first version. It came out of testing prototypes with specialists at Lehigh Valley Health Network, Baylor Scott & White and IU Health.",
        ],
        caption: "Diagnoses grouped under their HCC, with the RAF weight up top.",
        visual: {
          kind: "image",
          src: "/3m/change-2.png",
          width: 1416,
          height: 624,
          alt: "Diagnoses grouped under an HCC category card with status icons",
        },
      },
      {
        id: "status",
        title: "Make status readable without a click.",
        gist: "I tested five status treatments. Tinted icon chips shipped.",
        body: [
          "Prior-year, current-year and billing state used to hide behind a click into every diagnosis. I tested five ways to show all three at once, from labeled pills to a pipeline stepper.",
          "Tinted icon chips won, with icons that matched 3M's design system.",
        ],
        caption: "Five status treatments I explored. Tinted icon chips (1a) shipped.",
        visual: {
          kind: "image",
          src: "/3m/feature-status-icons.png",
          width: 1960,
          height: 1370,
          alt: "Five explorations of status indicators: tinted icon chips, labeled pills, pipeline stepper, aligned columns, and a single summary chip",
        },
      },
      {
        id: "quick-views",
        title: "Plug into the lists team leads already keep.",
        gist: "Upload an existing CSV or Access export, and every specialist gets a pre-filtered worklist.",
        body: [
          "Instead of asking team leads to rebuild their assignments in our app, the app reads the lists they already maintain. Upload the CSV or Access export, match it to patients, and every specialist gets a one-click, pre-filtered quick view.",
        ],
        caption: "Importing a team lead's patient list as a quick view (recreation, fictional data).",
        visual: {
          kind: "image",
          src: "/3m/upload-csv-modal.png",
          width: 1882,
          height: 1068,
          alt: "Upload patient CSV dialog previewing rows and matching 124 of 128 rows to patients",
        },
      },
      {
        id: "pager",
        title: "Keep specialists in flow across a patient list.",
        gist: "A sticky pager moves straight to the next chart. No round-trips to the worklist.",
        body: [
          "Reviewing a list used to mean bouncing back to the worklist after every patient. A sticky pager (“Reviewing 1 of 5 patients”) now moves straight to the next chart.",
        ],
        caption: "The patient pager floats over the review screen.",
        visual: {
          kind: "image",
          src: "/3m/change-4.png",
          width: 1416,
          height: 624,
          alt: "Sticky pager reading Reviewing 3 of 5 patients floating over the worklist",
        },
      },
      {
        id: "attention",
        title: "Same AI, two very different attention budgets.",
        gist: "A dense workspace for specialists who sit with it all day; a glanceable widget for doctors mid-visit.",
        body: [
          "The worklist is a full-day professional tool, information-dense on purpose. But the same AI also nudges doctors while a patient sits across from them.",
          "So I designed both ends with opposite density: a compact widget a doctor can read at a glance without turning away from the patient, and the review workspace specialists sit with all shift. One user has seconds, the other has hours.",
        ],
        caption: "Specialists can take a heavy screen. Doctors mid-visit can take almost nothing.",
        visual: { kind: "node", render: (accent) => <DensityDiagram primaryColor={accent} /> },
      },
    ],
  },
  {
    id: "trust",
    number: "05",
    eyebrow: "The hardest call",
    takeaway: "trust",
    steps: [
      {
        id: "widget",
        title: "How loudly should the AI announce itself?",
        gist: "Doctors wanted to know what the AI found versus a person. Too loud, and they'd ignore it.",
        body: [
          "Doctors see the AI's findings in a widget that sits next to their notes. Think Grammarly, but for doctor's notes.",
          "Doctors and specialists both asked us to mark what the AI found versus what a person found. Too loud, and doctors would dismiss the AI wholesale. Too quiet, and they couldn't tell what to double-check. I tested three levels.",
        ],
        caption: "The widget doctors see while they write notes.",
        visual: {
          kind: "image",
          src: "/3m/widget_summary.png",
          width: 581,
          height: 698,
          alt: "HCC Summary widget for a doctor listing diagnoses missing evidence and fully documented",
          plain: true,
        },
      },
      {
        id: "iter-a",
        title: "A · A separate AI section",
        gist: "Doctors skipped the AI section entirely.",
        body: ["Hard separation turned into bias against the machine. Doctors read the human findings and skipped the AI's."],
        caption: "Iteration A. AI findings in their own section.",
        visual: {
          kind: "node",
          render: () => <Mockup variant="separate" label="A · Separate AI section" verdict="Rejected" pass={false} />,
        },
      },
      {
        id: "iter-b",
        title: "B · An icon on AI items",
        gist: "Fewer dismissals, but the icon needed training.",
        body: ["Fewer dismissals, but nobody knew what the icon meant without training, and it collided with icons the app already used."],
        caption: "Iteration B. An icon marks what the AI found.",
        visual: {
          kind: "node",
          render: () => <Mockup variant="icon" label="B · Icon on AI items" verdict="Rejected" pass={false} />,
        },
      },
      {
        id: "iter-c",
        title: "C · Italics for AI items",
        gist: "Italics was the first version doctors still acted on, without extra training.",
        body: [
          "Subtle provenance. Power users could tell where a finding came from, and nobody was put off acting on it.",
          "Each round, I checked whether doctors still acted on what the AI found. Italics was the first version where they did without extra training, so that's what shipped.",
        ],
        caption: "Iteration C, shipped. Italics mark AI findings.",
        visual: {
          kind: "node",
          render: () => <Mockup variant="italic" label="C · Italics for AI items" verdict="Shipped" pass />,
        },
      },
    ],
  },
  {
    id: "results",
    number: "06",
    eyebrow: "What happened",
    steps: [
      {
        id: "results",
        title: "Doctors captured a fuller picture of patients' chronic conditions.",
        gist: "25% higher average HCC risk score with the AI nudges I designed, across apps used by 250,000+ clinicians.",
        body: [
          "With the AI nudges I designed, the average chronic-condition HCC risk adjustment (RAF) score was 25% higher than without them. RAF is a weighted risk score, so a higher one means doctors documented a more complete picture of each patient.",
          "My prototypes also helped 3M retain hospital contracts worth millions, across apps used by 250,000+ clinicians.",
        ],
        caption: "Results from 3M's analysis, plus a note from one of the CDI teams I tested with.",
        visual: { kind: "node", render: (accent) => <ResultsCard accent={accent} /> },
      },
      {
        id: "learnings",
        title: "What I took with me.",
        gist: "Clicks are a buyer's metric. Not knowing the domain is a research tool. If I flag it, I own it.",
        body: [
          "Stakeholders judged designs by click count, because clicks are easy to count. I learned to re-anchor those debates on what specialists actually lose: errors, wasted reviews, broken flow.",
          "Having no medical training turned out to be useful. Asking the basic questions surfaced assumptions everyone else had stopped seeing.",
          "And as the only designer among about 30 people, I owned whatever I flagged, from research recruiting to analytics to a regular UX update meeting open to every team.",
        ],
        caption: "An internal design advocacy talk I gave at 3M.",
        visual: {
          kind: "image",
          src: "/3m/advocacy-talk.webp",
          width: 1458,
          height: 1840,
          alt: "Lawrence presenting an internal design advocacy talk at 3M, in front of a slide about balancing business, technology, and users",
        },
      },
    ],
  },
]

function ReadingToggle({ quick, onChange, accent }: { quick: boolean; onChange: (v: boolean) => void; accent: string }) {
  return (
    <div role="group" aria-label="Reading mode" className="inline-flex rounded-full border border-gray-200 bg-white/95 backdrop-blur p-1 shadow-sm">
      {[
        { label: "Full story", value: false },
        { label: "Quick read", value: true },
      ].map((o) => (
        <button
          key={o.label}
          type="button"
          aria-pressed={quick === o.value}
          onClick={() => onChange(o.value)}
          className={`type-caption font-semibold px-4 py-1.5 rounded-full transition-colors ${
            quick === o.value ? "text-white" : "text-gray-600 hover:text-gray-900"
          }`}
          style={quick === o.value ? { backgroundColor: accent } : undefined}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

const STEPS = CHAPTERS.flatMap((c) => c.steps.map((s) => ({ ...s, chapter: c })))

function VisualContent({ visual, accent, inPanel }: { visual: Visual; accent: string; inPanel: boolean }) {
  if (visual.kind === "node") return <div className="w-full [&>*]:mx-auto">{visual.render(accent)}</div>
  const framed = !visual.plain
  return (
    <Image
      src={visual.src}
      alt={visual.alt}
      width={visual.width}
      height={visual.height}
      sizes={inPanel ? "(min-width: 1024px) 60vw, 100vw" : "100vw"}
      className={`${inPanel ? "max-w-full max-h-full w-auto h-auto object-contain" : "w-full h-auto"} ${
        framed ? "rounded-lg border border-gray-200 bg-white shadow-lg" : "rounded-lg"
      } ${visual.muted ? "grayscale" : ""}`}
    />
  )
}

export default function ThreeMAltCaseStudy() {
  const { primaryColor } = useColorContext()
  const [active, setActive] = useState(STEPS[0].id)
  const [quick, setQuick] = useState(false)
  const [progress, setProgress] = useState(0)
  const storyRef = useRef<HTMLDivElement>(null)

  // Remember the reading mode for this browser
  useEffect(() => {
    try {
      if (localStorage.getItem("3m-alt-quick") === "1") setQuick(true)
    } catch {}
  }, [])
  const toggleQuick = (value: boolean) => {
    setQuick(value)
    try {
      localStorage.setItem("3m-alt-quick", value ? "1" : "0")
    } catch {}
  }

  // The step crossing the middle band of the viewport is the active one
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-step]"))
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive((e.target as HTMLElement).dataset.step!)
        })
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [quick])

  // Reading progress through the story section
  useEffect(() => {
    const onScroll = () => {
      const el = storyRef.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const total = r.height - window.innerHeight
      setProgress(Math.min(1, Math.max(0, -r.top / (total > 0 ? total : 1))))
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  const activeIndex = Math.max(0, STEPS.findIndex((s) => s.id === active))
  const activeStep = STEPS[activeIndex]
  const activeTakeaway = TAKEAWAYS.find((t) => t.key === activeStep.chapter.takeaway)

  return (
    <main className="min-h-screen bg-white text-black">
      <style jsx global>{`
        em {
          color: ${primaryColor};
        }
      `}</style>
      <Navbar />

      {/* Reading progress */}
      <div className="fixed top-0 left-0 right-0 h-1 z-[60] pointer-events-none" aria-hidden>
        <div className="h-full origin-left" style={{ backgroundColor: primaryColor, transform: `scaleX(${progress})` }} />
      </div>

      {/* ========== Hero ========== */}
      <section className="max-w-7xl mx-auto px-6 pt-28 md:pt-32 pb-12">
        <div className="inline-flex items-center gap-2.5 bg-white border border-gray-200 px-4 py-1.5 rounded-full mb-8 fade-in">
          <Image src="/3M_wordmark.svg" alt="3M logo" width={32} height={14} className="h-3.5 w-auto" />
          <span className="type-caption text-gray-600">M*Modal · Enterprise healthcare AI · 2020–2022</span>
        </div>

        <h1 className="type-h1 max-w-4xl fade-in">
          3M&apos;s AI could spot what was missing from a patient&apos;s chart.{" "}
          <span style={{ color: primaryColor }}>I designed how clinicians act on it.</span>
        </h1>

        <dl className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6 border-t border-gray-200 pt-6">
          {[
            ["Role", "UX Designer, then Advanced UX Designer. Lead designer for two apps."],
            ["Team", "About 30 engineers, PMs, QA and support. I was the only designer and researcher."],
            ["Products", "HCC Collaborate and CDI Collaborate, for documentation specialists and doctors"],
            ["Outcome", "25% higher average HCC risk score with the AI nudges I designed"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="type-eyebrow text-gray-500 mb-1.5">{k}</dt>
              <dd className="type-small text-gray-800">{v}</dd>
            </div>
          ))}
        </dl>

        {/* What this shows: jump links to the chapter that proves each takeaway */}
        <div className="mt-12">
          <p className="type-eyebrow text-gray-500 mb-4">What this case study shows</p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {TAKEAWAYS.map((t) => {
              const ch = CHAPTERS.find((c) => c.id === t.chapter)!
              return (
                <a
                  key={t.key}
                  href={`#${ch.id}`}
                  className="group rounded-xl border border-gray-200 bg-white p-4 md:p-5 transition-colors hover:border-gray-400"
                >
                  <span className="block w-6 h-1 rounded-full mb-3" style={{ backgroundColor: primaryColor }} />
                  <span className="type-h4 block text-gray-900">{t.title}</span>
                  <span className="type-caption text-gray-500 mt-1 block group-hover:underline">
                    Chapter {ch.number} ↓
                  </span>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* ========== Story ========== */}
      <div className="max-w-7xl mx-auto px-6 pb-4 flex flex-wrap items-center gap-4">
        <ReadingToggle quick={quick} onChange={toggleQuick} accent={primaryColor} />
        <span className="type-caption text-gray-500">
          {quick ? "One line per step. Switch back any time." : "Short on time? Quick read trims each step to one line."}
        </span>
      </div>
      <section ref={storyRef} className="relative border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:grid lg:grid-cols-12 lg:gap-12">
          {/* Left: text */}
          <div className="lg:col-span-5 pb-[20vh]">
            {CHAPTERS.map((chapter) => (
              <div key={chapter.id} id={chapter.id} className="scroll-mt-28 pt-16 lg:pt-24">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="font-mono type-caption font-semibold" style={{ color: primaryColor }}>
                    {chapter.number}
                  </span>
                  <span className="type-eyebrow text-gray-500">{chapter.eyebrow}</span>
                </div>
                {chapter.takeaway && (
                  <p className="lg:hidden type-caption text-gray-500 mb-2">
                    Shows: {TAKEAWAYS.find((t) => t.key === chapter.takeaway)!.title.toLowerCase()}
                  </p>
                )}

                {chapter.steps.map((step) => {
                  const isActive = step.id === active
                  return (
                    <article
                      key={step.id}
                      data-step={step.id}
                      className={`py-8 lg:py-0 lg:flex lg:flex-col lg:justify-center transition-opacity duration-500 ${
                        quick ? "lg:min-h-[55vh]" : "lg:min-h-[80vh]"
                      } ${isActive ? "lg:opacity-100" : "lg:opacity-30"}`}
                    >
                      {/* Inline figure below lg */}
                      <figure className="lg:hidden mb-6">
                        <div
                          className="rounded-2xl p-4 sm:p-6 flex items-center justify-center"
                          style={{ backgroundColor: `${primaryColor}0D` }}
                        >
                          <VisualContent visual={step.visual} accent={primaryColor} inPanel={false} />
                        </div>
                        <figcaption className="type-caption text-gray-500 mt-2">{step.caption}</figcaption>
                      </figure>

                      <h2 className="type-h2 mb-4">{step.title}</h2>
                      {quick ? (
                        <p className="type-body text-gray-700">{step.gist}</p>
                      ) : (
                        step.body.map((p, i) => (
                          <p key={i} className="type-body text-gray-700 mb-4 last:mb-0">
                            {p}
                          </p>
                        ))
                      )}
                    </article>
                  )
                })}
              </div>
            ))}
          </div>

          {/* Right: sticky visual panel (lg+) */}
          <div className="hidden lg:block lg:col-span-7">
            <div className="sticky top-28 h-[calc(100vh-9rem)] flex flex-col py-6">
              <div
                className="relative flex-1 rounded-2xl overflow-hidden transition-colors duration-500"
                style={{ backgroundColor: `${primaryColor}0D` }}
              >
                {/* Panel header: where you are in the story */}
                <div className="absolute top-0 inset-x-0 z-10 flex items-center justify-between gap-4 px-6 pt-5">
                  <span className="type-caption font-mono text-gray-500">
                    {activeStep.chapter.number} · {activeStep.chapter.eyebrow}
                  </span>
                  {activeTakeaway && (
                    <span
                      className="type-caption font-semibold px-3 py-1 rounded-full bg-white border"
                      style={{ color: primaryColor, borderColor: `${primaryColor}55` }}
                    >
                      {activeTakeaway.title}
                    </span>
                  )}
                </div>

                {STEPS.map((s) => {
                  const on = s.id === active
                  return (
                    <div
                      key={s.id}
                      aria-hidden={!on}
                      className={`absolute inset-0 px-6 pt-14 pb-12 flex items-center justify-center transition-all duration-500 ease-out ${
                        on ? "opacity-100 scale-100" : "opacity-0 scale-[0.98] pointer-events-none"
                      }`}
                    >
                      <VisualContent visual={s.visual} accent={primaryColor} inPanel />
                    </div>
                  )
                })}

                  {/* Step dots */}
                  <div className="absolute bottom-5 inset-x-0 z-10 flex items-center justify-center gap-1.5" aria-hidden>
                    {STEPS.map((s, i) => (
                      <Fragment key={s.id}>
                        {i > 0 && s.chapter.id !== STEPS[i - 1].chapter.id && <span className="w-1.5" />}
                        <span
                          className="h-1.5 rounded-full transition-all duration-300"
                          style={{
                            width: i === activeIndex ? 16 : 6,
                            backgroundColor: i === activeIndex ? primaryColor : "#d1d5db",
                          }}
                        />
                      </Fragment>
                    ))}
                  </div>
              </div>

              <div className="flex items-start justify-between gap-6 pt-3">
                <p className="type-caption text-gray-500 min-h-[2.5em]">{activeStep.caption}</p>
                <div className="shrink-0">
                  <ReadingToggle quick={quick} onChange={toggleQuick} accent={primaryColor} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating reading toggle below lg while inside the story */}
      <div
        className={`lg:hidden fixed bottom-5 inset-x-0 z-40 flex justify-center transition-all duration-300 ${
          progress > 0.02 && progress < 0.98 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <div className="shadow-lg rounded-full">
          <ReadingToggle quick={quick} onChange={toggleQuick} accent={primaryColor} />
        </div>
      </div>

      {/* ========== Closing ========== */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div
          className="rounded-2xl px-8 py-14 text-center text-white transition-colors duration-500"
          style={{ backgroundColor: primaryColor }}
        >
          <h2 className="type-h2 mb-4">Want to click around the redesign?</h2>
          <p className="type-body text-white/85 max-w-xl mx-auto mb-8">
            The full case study has a working recreation of the review screen, with fictional patient data.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/3m#demo"
              className="px-6 py-3 bg-white rounded-md font-medium hover:opacity-90 transition-opacity"
              style={{ color: primaryColor }}
            >
              Open the interactive demo
            </Link>
            <Link
              href="/"
              className="px-6 py-3 border border-white/60 rounded-md font-medium text-white hover:bg-white/10 transition-colors"
            >
              View more projects
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
