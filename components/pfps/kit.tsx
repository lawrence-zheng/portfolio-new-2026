"use client"

/**
 * Building blocks for the Play For People Skills case study variations (/play-for-people-skills/v1-v11).
 * The layout follows the 3M case study: hero, quick-facts strip, embedded prototype, Highlights cards
 * that link to sections, then the story. Every block takes an `accent` so variations can swap palettes.
 * Facts used here are only the ones confirmed in project files (career/about-lawrence.md).
 */
import { useEffect, useRef, useState, type ReactNode, type ComponentType } from "react"
import Image from "next/image"
import Link from "next/link"
import Navbar from "@/components/navbar"
import { TOOLTIP_BUBBLE, TOOLTIP_POINTER } from "@/components/term-tooltip"
import { useColorContext } from "@/context/color-context"
import { IMG, HEURISTICS, TW, type Asset } from "./assets"

/**
 * Site theme, same as the 3M case study: the accent follows the color the visitor picked on the homepage
 * (teal, sunset orange or evening purple). Shell writes these as CSS variables, so blocks and pages can use
 * them without prop drilling: --pf-c accent, --pf-soft pale tint, --pf-light light tint (for text on dark),
 * --pf-deep dark shade (dark panels), --pf-top hero gradient top.
 */
export const C = "var(--pf-c)"
export const SOFT = "var(--pf-soft)"
export const LIGHT = "var(--pf-light)"
export const DEEP = "var(--pf-deep)"
export const HERO_BG = "linear-gradient(to bottom, var(--pf-top), white)"
/** Mix a color with white. Works with CSS variables, unlike hex alpha suffixes. */
export const tint = (color: string, pct: number) => `color-mix(in srgb, ${color} ${pct}%, white)`

const HERO_TOP: Record<string, string> = { "ux-research": "#fdf0e6", "ui-engineering": "#e6e9fd" }
function themeVars(primary: string, tab: string) {
  return `main{--pf-c:${primary};--pf-soft:color-mix(in srgb,${primary} 8%,white);--pf-light:color-mix(in srgb,${primary} 40%,white);--pf-deep:color-mix(in srgb,${primary} 30%,#0b0f14);--pf-top:${HERO_TOP[tab] ?? "#f0f9ff"};}main em{color:var(--pf-c);}`
}

export { IMG, HEURISTICS, TW }
export type { Asset }

export const DEMO = {
  src: "/pfps-demo/booklet.html",
  poster: IMG.protoBooklet,
}

/* ------------------------------------------------------------------ basics */

export function Pic({ a, className = "", rounded = true, priority }: { a: Asset; className?: string; rounded?: boolean; priority?: boolean }) {
  return (
    <Image
      src={a.src}
      alt={a.alt}
      width={a.w}
      height={a.h}
      priority={priority}
      className={`w-full h-auto ${rounded ? "rounded-xl" : ""} ${className}`}
    />
  )
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`type-eyebrow text-gray-500 mb-3 ${className}`}>{children}</p>
}

export function Accent({ children, color }: { children: ReactNode; color: string }) {
  return <span style={{ color }}>{children}</span>
}

type Tone = "white" | "gray" | "tint" | "ink" | "cream"

export function Section({
  id,
  tone = "white",
  accent,
  children,
  className = "",
  narrow,
}: {
  id?: string
  tone?: Tone
  accent?: string
  children: ReactNode
  className?: string
  narrow?: boolean
}) {
  const bg =
    tone === "gray"
      ? { backgroundColor: "#F9FAFB" }
      : tone === "tint"
        ? { backgroundColor: tint(accent ?? C, 8) }
        : tone === "ink"
          ? { backgroundColor: DEEP }
          : tone === "cream"
            ? { backgroundColor: SOFT }
            : undefined
  return (
    <section
      id={id}
      className={`scroll-mt-20 w-full py-16 md:py-20 ${tone === "gray" ? "border-y border-gray-100" : ""} ${tone === "ink" ? "text-white" : ""} ${className}`}
      style={bg}
    >
      <div className={`${narrow ? "max-w-3xl" : "max-w-6xl"} mx-auto px-6`}>{children}</div>
    </section>
  )
}

export function SectionHead({
  eyebrow,
  title,
  intro,
  center,
  dark,
}: {
  eyebrow: ReactNode
  title: ReactNode
  intro?: ReactNode
  center?: boolean
  dark?: boolean
}) {
  return (
    <div className={`${center ? "text-center max-w-3xl mx-auto" : "max-w-3xl"} mb-10 md:mb-12`}>
      <p className={`type-eyebrow mb-3 ${dark ? "text-white/60" : "text-gray-500"}`}>{eyebrow}</p>
      <h2 className="type-h2">{title}</h2>
      {intro && <div className={`type-body mt-4 space-y-4 ${dark ? "text-white/75" : "text-gray-600"}`}>{intro}</div>}
    </div>
  )
}

/** A quote with an optional sketch portrait. */
export function Quote({
  children,
  who,
  portrait,
  accent,
  size = "md",
  dark,
}: {
  children: ReactNode
  who: ReactNode
  portrait?: Asset
  accent: string
  size?: "md" | "lg"
  dark?: boolean
}) {
  return (
    <figure
      className={`rounded-xl border p-6 h-full flex flex-col ${dark ? "border-white/15 bg-white/5" : "border-gray-200 bg-white"}`}
    >
      <div aria-hidden className="font-serif leading-none text-5xl -mb-2" style={{ color: accent, opacity: 0.5 }}>
        &ldquo;
      </div>
      <blockquote className={`${size === "lg" ? "type-h3" : "type-body"} ${dark ? "text-white" : "text-gray-900"} mb-5`}>
        {children}
      </blockquote>
      <figcaption className={`mt-auto flex items-center gap-3 type-caption ${dark ? "text-white/60" : "text-gray-500"}`}>
        {portrait && (
          <Image src={portrait.src} alt="" width={40} height={40} className="w-10 h-10 rounded-full border border-gray-200 bg-white object-cover" />
        )}
        <span>{who}</span>
      </figcaption>
    </figure>
  )
}

/* ------------------------------------------------------------------ hero */

export function ProjectChip({ children }: { children?: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2.5 bg-white/80 backdrop-blur border border-gray-200 px-4 py-1.5 rounded-full mb-8 fade-in">
      <Image src="/play_for_people_skills.svg" alt="Play For People Skills logo" width={20} height={20} className="h-4 w-auto" />
      <span className="type-caption text-gray-600">{children ?? "Terrible Workers · Game design for teens · 2023 to now"}</span>
    </div>
  )
}

export type Fact = { label: string; value: ReactNode }

export const DEFAULT_FACTS: Fact[] = [
  { label: "Role", value: "Lead product designer and project manager, then founder" },
  { label: "Team", value: "5 CMU grad students, for South Fayette School District" },
  { label: "Timeline", value: "2023 capstone, then a business" },
  { label: "Outcome", value: "2.15x more people-skills goals after one game" },
]

/** One row of four on desktop, 2x2 on phones (same build as the 3M quick-facts strip). */
export function QuickFacts({ facts = DEFAULT_FACTS, dark }: { facts?: Fact[]; dark?: boolean }) {
  return (
    <dl
      className={`grid grid-cols-2 md:grid-cols-4 w-full max-w-4xl rounded-xl border text-left fade-in [&>div]:px-5 [&>div]:py-4 [&>div:nth-child(odd)]:border-r [&>div:nth-child(-n+2)]:border-b md:[&>div:nth-child(-n+2)]:border-b-0 md:[&>div:not(:last-child)]:border-r ${
        dark ? "border-white/15 bg-white/5 [&>div]:border-white/15" : "border-gray-200 bg-white/70 backdrop-blur [&>div]:border-gray-200"
      }`}
    >
      {facts.map((f) => (
        <div key={f.label}>
          <dt className={`type-eyebrow mb-1 ${dark ? "text-white/55" : "text-gray-500"}`}>{f.label}</dt>
          <dd className={`type-small ${dark ? "text-white" : "text-gray-900"}`}>{f.value}</dd>
        </div>
      ))}
    </dl>
  )
}

/* ------------------------------------------------------------------ prototype */

/** Renders the prototype at a laptop size and scales it to the container, like the 3M demo. */
export function ScaledIframe({ src, title, designWidth = 1280, designHeight = 800 }: { src: string; title: string; designWidth?: number; designHeight?: number }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState<number | null>(null)
  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const update = () => setScale(el.clientWidth / designWidth)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [designWidth])
  return (
    <div
      ref={wrapRef}
      className="w-full overflow-hidden"
      style={{
        height: scale ? designHeight * scale : undefined,
        aspectRatio: scale ? undefined : `${designWidth} / ${designHeight}`,
        backgroundColor: TW.lime,
      }}
    >
      {scale !== null && (
        <iframe
          src={src}
          title={title}
          loading="lazy"
          style={{ width: designWidth, height: designHeight, transform: `scale(${scale})`, transformOrigin: "top left", border: "none" }}
        />
      )}
    </div>
  )
}

/**
 * Browser-chrome frame around the playable Booklet prototype. Tablets and up get the live game;
 * phones get a screenshot that opens the game full screen (it's built for a laptop-sized table).
 */
export function PrototypeFrame({
  accent,
  label = "playable prototype · bots fill the other seats",
  note = "A playable prototype of the digital version I'm designing. You're one of four players; the other three are bots. Click two cards to pitch yourself for the job.",
  dark,
}: {
  accent: string
  label?: string
  note?: string
  dark?: boolean
}) {
  return (
    <div className={`rounded-xl border shadow-2xl ${dark ? "border-white/15 bg-[#2c3036]" : "border-gray-200 bg-white"}`}>
      <div className={`flex items-center gap-3 px-4 py-2.5 border-b rounded-t-xl ${dark ? "border-white/10 bg-[#2c3036]" : "border-gray-200 bg-gray-50"}`}>
        <div className="flex gap-1.5 shrink-0">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="hidden sm:flex flex-1 justify-center">
          <span className="group relative">
            <button
              type="button"
              aria-describedby="proto-note"
              className={`flex items-center gap-1.5 px-4 py-1 border rounded-full text-xs font-mono cursor-default transition-colors ${
                dark ? "bg-white/5 border-white/15 text-white/60" : "bg-white border-gray-200 text-gray-500 group-hover:border-gray-300 group-hover:text-gray-700"
              }`}
            >
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" className="shrink-0">
                <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.5" />
                <path d="M8 7.5v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="8" cy="5.1" r="0.9" fill="currentColor" />
              </svg>
              {label}
            </button>
            <span aria-hidden className={TOOLTIP_POINTER} />
            <span id="proto-note" role="tooltip" className={`${TOOLTIP_BUBBLE} left-1/2 -translate-x-1/2 w-72`}>
              {note}
            </span>
          </span>
        </div>
        <a
          href={DEMO.src}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto shrink-0 text-xs md:text-sm font-medium hover:underline"
          style={{ color: dark ? LIGHT : accent }}
        >
          Play full screen ↗
        </a>
      </div>
      <div className="hidden md:block overflow-hidden rounded-b-xl">
        <ScaledIframe src={DEMO.src} title="Terrible Workers playable prototype" />
      </div>
      <a href={DEMO.src} target="_blank" rel="noopener noreferrer" className="relative block md:hidden overflow-hidden rounded-b-xl">
        <Image src={DEMO.poster.src} alt={DEMO.poster.alt} width={DEMO.poster.w} height={DEMO.poster.h} className="w-full h-auto" />
        <span className="absolute bottom-3 right-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold shadow" style={{ color: accent }}>
          Tap to play ↗
        </span>
      </a>
    </div>
  )
}

/* ------------------------------------------------------------------ highlights */

export type Highlight = {
  icon: ComponentType<{ className?: string }>
  href: string
  title: string
  body: ReactNode
  preview: Asset
  /** Optional: crop the preview to its top (good for tall screenshots). */
  cover?: boolean
}

/** Same interaction as the 3M Highlights: icon by default, preview from the linked section on hover/focus. */
export function Highlights({
  items,
  accent,
  label = "Highlights",
  cols = 4,
  link = "See how ↓",
}: {
  items: Highlight[]
  accent: string
  label?: string
  cols?: 3 | 4
  link?: string
}) {
  return (
    <section className="max-w-6xl mx-auto px-6 pb-16">
      <p className="type-eyebrow text-gray-500 mb-6 text-center">{label}</p>
      <div className={`grid grid-cols-1 sm:grid-cols-2 ${cols === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"} gap-4`}>
        {items.map((t) => (
          <a
            key={t.title}
            href={t.href}
            className="group relative flex flex-col rounded-xl border border-gray-200 bg-white p-6 transition-colors hover:border-gray-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-300"
          >
            <span aria-hidden className="relative block h-40 -mx-2 -mt-2 mb-5 overflow-hidden rounded-lg" style={{ backgroundColor: tint(accent, 7) }}>
              <span className="absolute inset-0 flex items-center justify-center" style={{ color: accent }}>
                <t.icon className="w-8 h-8" />
              </span>
              <span className="absolute inset-0 bg-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100 motion-reduce:transition-none">
                <Image src={t.preview.src} alt="" width={t.preview.w} height={t.preview.h} className={`w-full h-full ${t.cover ? "object-cover object-top" : "object-contain"}`} />
              </span>
              <span
                className="absolute right-2 bottom-2 flex items-center justify-center w-7 h-7 rounded-md bg-white/90 shadow-sm opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100 motion-reduce:transition-none"
                style={{ color: accent }}
              >
                <t.icon className="w-4 h-4" />
              </span>
            </span>
            <h3 className="type-h3 mb-2">{t.title}</h3>
            <p className="type-small text-gray-600 mb-4">{t.body}</p>
            <span className="mt-auto type-caption font-medium group-hover:underline" style={{ color: accent }}>
              {link}
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ story blocks */

export const QUOTES = {
  teacherAfterthought: {
    text: "Teaching people skills is still more of an afterthought compared to subject knowledge like math and science.",
    who: "High school teacher",
    portrait: IMG.portraitTeacher,
  },
  teacherUnsure: {
    text: "We adults all agree teaching soft skills is important, but we're never quite sure how best to integrate it into the curriculum.",
    who: "High school teacher",
    portrait: IMG.portraitTeacher,
  },
  studentGrades: {
    text: "I'm not very focused on what I'm learning, but rather the grades I get. Anything that doesn't impact my grades doesn't matter.",
    who: "High school student",
    portrait: IMG.portraitStudent1,
  },
  studentWall: {
    text: "[People skills] feel like something that teachers stick on a wall and expect you to do, not something you actually take seriously.",
    who: "High school student",
    portrait: IMG.portraitStudent3,
  },
  studentMom: {
    text: "Educational games give the vibe of something my mom would force me to play!",
    who: "High school student, in an interview",
    portrait: IMG.portraitStudent1,
  },
  studentThanksgiving: {
    text: "This game is so fun!! I would love to play it after Thanksgiving dinner!",
    who: "High school student, after a playtest",
    portrait: IMG.portraitStudent3,
  },
  callison: {
    text: "You navigated this project with such creativity, going above and beyond in adding an extra layer to create meaningful change with the design heuristics. The students were totally, authentically engaged.",
    who: "Matthew Callison, Director of Innovation, South Fayette School District (our client)",
    portrait: IMG.callison,
  },
  kelley: {
    text: "It will be a memorable experience and change the way the students interact.",
    who: "Heather Kelley, game designer, Women in Gaming Innovator Award 2013",
    portrait: IMG.kelley,
  },
}

export function QuoteFrom({ q, accent, size, dark }: { q: (typeof QUOTES)[keyof typeof QUOTES]; accent: string; size?: "md" | "lg"; dark?: boolean }) {
  return (
    <Quote who={q.who} portrait={q.portrait} accent={accent} size={size} dark={dark}>
      {q.text}
    </Quote>
  )
}

/** Bucket list prototype: what I expected vs what happened. */
export function ExpectedVsActual({ accent }: { accent: string }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <p className="type-eyebrow text-gray-500 mb-2">What I expected</p>
        <p className="type-h3 mb-3">&ldquo;I want to perform live music in a band&rdquo;</p>
        <p className="type-small text-gray-600">
          Call it a bucket list instead of a goal-setting app, and students would dream past school. Then we could help them see the
          people skills those dreams need.
        </p>
      </div>
      <div className="rounded-xl border border-gray-200 border-t-2 bg-white p-6" style={{ borderTopColor: C }}>
        <p className="type-eyebrow mb-2" style={{ color: C }}>
          What actually happened
        </p>
        <p className="type-h3 mb-3">&ldquo;I want to get an A on the next math test&rdquo;</p>
        <p className="type-small text-gray-600">
          Over half the students still wrote academic goals. The school counselor told us she hit the same wall getting students to
          open up about life goals. Same old schoolwork :(
        </p>
      </div>
    </div>
  )
}

export const PITFALLS = [
  { label: "Tedious and boring", text: "Self-improvement apps felt like homework. Students said they'd only use one if a teacher made them." },
  { label: "High pressure", text: "Activities pushed by adults took away choice, and nobody changes behavior with an adult watching." },
  { label: "Not taken seriously", text: "Give teens a chance to be funny or subversive and many will take it. (One wrote down a joke career goal I can't repeat here.)" },
]

export function Pitfalls({ accent }: { accent?: string }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {PITFALLS.map((p, i) => (
        <div key={p.label} className="rounded-xl border border-gray-200 border-t-2 bg-white p-6" style={{ borderTopColor: accent ?? C }}>
          <p className="font-mono text-xs font-semibold mb-2" style={{ color: accent ?? C }}>
            0{i + 1}
          </p>
          <h3 className="type-h3 mb-2">{p.label}</h3>
          <p className="type-small text-gray-600">{p.text}</p>
        </div>
      ))}
    </div>
  )
}

export const SDT = [
  {
    need: "Autonomy",
    feel: "I feel free to make my own choices",
    game: "If the game is fun, students want to play it. Nobody has to make them.",
    mechanic: "You choose which two cards to pitch with, and how to spin them.",
  },
  {
    need: "Competence",
    feel: "I feel like I can do this",
    game: "Games are quick to learn and failing costs nothing, so it's safe to try.",
    mechanic: "Rounds are short. A bad pitch just means another shot next round.",
  },
  {
    need: "Relatedness",
    feel: "I feel connected to others",
    game: "Games are played together, so support comes from friends, not adults.",
    mechanic: "Everyone pitches out loud to friends and reacts to each other's sabotage.",
  },
]

/** Self Determination Theory: the three needs and what each one asked of the design. */
export function SdtGrid({ accent, showMechanic = true, dark }: { accent: string; showMechanic?: boolean; dark?: boolean }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {SDT.map((s) => (
        <div key={s.need} className={`rounded-xl border p-6 ${dark ? "border-white/15 bg-white/5" : "border-gray-200 bg-white"}`}>
          <h3 className="type-h3 mb-1" style={{ color: dark ? LIGHT : accent }}>
            {s.need}
          </h3>
          <p className={`type-small italic mb-4 ${dark ? "text-white/60" : "text-gray-500"}`}>&ldquo;{s.feel}&rdquo;</p>
          <p className={`type-small mb-3 ${dark ? "text-white/85" : "text-gray-700"}`}>{s.game}</p>
          {showMechanic && (
            <p className={`type-small border-t pt-3 ${dark ? "border-white/10 text-white/70" : "border-gray-100 text-gray-600"}`}>
              <span className="font-semibold">In the game: </span>
              {s.mechanic}
            </p>
          )}
        </div>
      ))}
    </div>
  )
}

export const EMBEDDED = [
  { title: "Intermixing", img: IMG.edIntermixing, text: "Silly cards sit next to people-skills cards, so the lesson never shows up alone." },
  { title: "Obfuscating", img: IMG.edObfuscating, text: "The cards never call themselves educational. The learning hides in the pitching, not the rules." },
  { title: "Distancing", img: IMG.edDistancing, text: "Cat cafe manager, mattress tester, astrophysicist: jobs far enough from school that nobody feels graded." },
]

/** The Embedded Design Model tactics I used to slip the learning in. */
export function EmbeddedDesign({ accent }: { accent: string }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {EMBEDDED.map((e) => (
        <div key={e.title} className="rounded-xl border border-gray-200 bg-white overflow-hidden">
          <Image src={e.img.src} alt={e.img.alt} width={e.img.w} height={e.img.h} className="w-full h-auto" />
          <div className="p-6">
            <h3 className="type-h3 mb-2" style={{ color: accent }}>
              {e.title}
            </h3>
            <p className="type-small text-gray-600">{e.text}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

/** How a round works, with the real card art. */
export function HowToPlay({ accent }: { accent: string }) {
  const steps = [
    { n: "1", title: "The boss draws a job", text: "One player is the boss. They flip a Job card: party planner, pilot, cat cafe manager.", img: IMG.cardJob },
    { n: "2", title: "Everyone pitches", text: "Each player picks two cards from their hand, skills and traits, and pitches themselves for the role out loud.", img: IMG.cardStoryteller },
    { n: "3", title: "Then the sabotage", text: "You hand a red Sabotage card to a rival, and they have to talk their way around it.", img: IMG.cardBored },
    { n: "4", title: "The boss hires", text: "The boss hires whoever fits best. Arguing about who fits is a conversation about people skills that nobody calls one.", img: IMG.cardCoding },
  ]
  return (
    <ol className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {steps.map((s) => (
        <li key={s.n} className="rounded-xl border border-gray-200 bg-white p-5 flex flex-col">
          <div className="h-52 flex items-center justify-center mb-4 rounded-lg" style={{ backgroundColor: tint(accent, 6) }}>
            <Image src={s.img.src} alt={s.img.alt} width={s.img.w} height={s.img.h} className="h-44 w-auto rounded-md shadow-md rotate-[-3deg]" />
          </div>
          <p className="font-mono text-xs font-semibold mb-1" style={{ color: accent }}>
            Step {s.n}
          </p>
          <h3 className="type-h4 mb-1">{s.title}</h3>
          <p className="type-small text-gray-600">{s.text}</p>
        </li>
      ))}
    </ol>
  )
}

/** Card visual design decisions: color, type, accessibility. */
export function CardDecisions({ accent }: { accent: string }) {
  const items = [
    { img: IMG.iterColor, title: "Bright color", text: "A loud palette so it reads as a game night, not a worksheet, and failing feels safe." },
    { img: IMG.iterType, title: "Plain type", text: "We tried a comic-book font first. Teens called it childish, so we switched to a clean sans." },
    { img: IMG.iterAccess, title: "Not color alone", text: "Green and red backs tell good cards from sabotage, with text and patterns too, for colorblind players." },
  ]
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {items.map((i) => (
        <div key={i.title} className="rounded-xl border border-gray-200 bg-white overflow-hidden">
          <Image src={i.img.src} alt={i.img.alt} width={i.img.w} height={i.img.h} className="w-full h-auto" />
          <div className="p-5">
            <h3 className="type-h4 mb-1" style={{ color: accent }}>
              {i.title}
            </h3>
            <p className="type-small text-gray-600">{i.text}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

/** Before/after goal sheets from the evaluation. */
export function GoalsBeforeAfter({ accent }: { accent: string }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <figure>
        <div className="rounded-xl border border-gray-200 bg-white p-2 shadow-sm">
          <Pic a={IMG.goalsBefore} className="grayscale" />
        </div>
        <figcaption className="type-caption text-gray-500 mt-3">
          <span className="font-semibold text-gray-700">Before playing.</span> Mostly “get into a good college” and grade goals.
        </figcaption>
      </figure>
      <figure>
        <div className="rounded-xl border-2 bg-white p-2 shadow-lg" style={{ borderColor: accent }}>
          <Pic a={IMG.goalsAfter} />
        </div>
        <figcaption className="type-caption text-gray-500 mt-3">
          <span className="font-semibold text-gray-700">After one game.</span> “Get better at working with others”, “be a more confident
          speaker”. Socio-emotional goals highlighted in green.
        </figcaption>
      </figure>
    </div>
  )
}

/** Big stat callout. */
export function Stat({ value, label, accent, dark }: { value: ReactNode; label: ReactNode; accent: string; dark?: boolean }) {
  return (
    <div>
      <div className="font-serif leading-none text-6xl md:text-7xl mb-2" style={{ color: dark ? LIGHT : accent }}>
        {value}
      </div>
      <p className={`type-small max-w-[16rem] ${dark ? "text-white/70" : "text-gray-600"}`}>{label}</p>
    </div>
  )
}

const NEED_COLOR: Record<string, string> = { Autonomy: "#2F4FA8", Competence: "#1F7A6B", Relatedness: "#A8432F", Fun: "#9A6B12" }
const EVIDENCE_LABEL = { Research: "From research", Playtest: "From playtests", "In the game": "In Terrible Workers" }

/** One heuristic as a flash card: art + title on the front; click (or Enter/Space) to flip to the idea, a tip and evidence. */
function HeuristicCard({ h, flipped, onFlip }: { h: (typeof HEURISTICS)[number]; flipped: boolean; onFlip: () => void }) {
  const tag = NEED_COLOR[h.need]
  return (
    <button
      type="button"
      onClick={onFlip}
      aria-pressed={flipped}
      aria-label={`${h.title}. ${flipped ? "Showing details" : "Show details"}`}
      className="group block w-full text-left [perspective:1200px] focus-visible:outline-none"
    >
      <span
        className={`relative block aspect-[5/7] w-full transition-transform duration-500 [transform-style:preserve-3d] motion-reduce:transition-none ${
          flipped ? "[transform:rotateY(180deg)]" : "group-hover:-translate-y-1"
        }`}
      >
        {/* Front */}
        <span className="absolute inset-0 flex flex-col rounded-2xl border border-gray-200 bg-white p-3 shadow-sm group-hover:shadow-md group-focus-visible:ring-2 group-focus-visible:ring-gray-400 [backface-visibility:hidden]">
          <span className="flex items-center justify-between mb-2">
            <span className="font-mono text-[11px] text-gray-400">{String(h.n).padStart(2, "0")}/10</span>
            <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: tag }}>
              {h.need}
            </span>
          </span>
          <span className="relative flex-1 min-h-0 rounded-xl" style={{ backgroundColor: SOFT }}>
            <Image src={h.img.src} alt="" width={h.img.w} height={h.img.h} className="absolute inset-0 h-full w-full object-contain p-3" />
          </span>
          <span className="block font-sans font-semibold text-[15px] leading-snug text-gray-900 mt-3 min-h-[2.6em]">{h.title}</span>
          <span className="block text-[11px] text-gray-400 mt-1">Tap to flip ↻</span>
        </span>
        {/* Back */}
        <span className="absolute inset-0 flex flex-col rounded-2xl p-4 text-white shadow-md [backface-visibility:hidden] [transform:rotateY(180deg)] overflow-hidden" style={{ backgroundColor: DEEP }}>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-white/60 mb-1">
            {String(h.n).padStart(2, "0")} · {h.need}
          </span>
          <span className="block text-[13px] leading-snug text-white/90">{h.overview}</span>
          <span className="block text-[12.5px] leading-snug text-white/75 mt-2">
            <span className="font-semibold text-white">Try: </span>
            {h.tip}
          </span>
          <span className="mt-auto block rounded-lg bg-white/10 p-2.5">
            <span className="block text-[10px] font-semibold uppercase tracking-wider mb-0.5" style={{ color: LIGHT }}>
              {EVIDENCE_LABEL[h.evidence.kind]}
            </span>
            <span className="block text-[12px] leading-snug text-white">{h.evidence.text}</span>
          </span>
        </span>
      </span>
    </button>
  )
}

/** The design guide's 10 heuristics as flip cards, with a filter by need and a flip-all toggle. */
export function Heuristics({ accent }: { accent: string; compact?: boolean }) {
  const [open, setOpen] = useState<Set<number>>(new Set())
  const [need, setNeed] = useState<string>("All")
  const needs = ["All", "Autonomy", "Competence", "Relatedness", "Fun"]
  const shown = HEURISTICS.filter((h) => need === "All" || h.need === need)
  const allOpen = shown.every((h) => open.has(h.n))
  const toggle = (n: number) =>
    setOpen((s) => {
      const next = new Set(s)
      next.has(n) ? next.delete(n) : next.add(n)
      return next
    })
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-5">
        {needs.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setNeed(k)}
            aria-pressed={need === k}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${need === k ? "text-white border-transparent" : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"}`}
            style={need === k ? { backgroundColor: accent } : undefined}
          >
            {k}
            {k !== "All" && <span className="opacity-60"> ({HEURISTICS.filter((h) => h.need === k).length})</span>}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setOpen(allOpen ? new Set() : new Set(HEURISTICS.map((h) => h.n)))}
          className="ml-auto text-xs font-medium underline underline-offset-2"
          style={{ color: accent }}
        >
          {allOpen ? "Flip all back" : "Flip all"}
        </button>
      </div>
      {/* Phones and tablets: a swipeable deck. Desktop: a grid of five. */}
      <div className="-mx-6 px-6 flex gap-3 overflow-x-auto snap-x snap-mandatory pb-3 lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible">
        {shown.map((h) => (
          <div key={h.n} className="w-[230px] shrink-0 snap-start lg:w-auto">
            <HeuristicCard h={h} flipped={open.has(h.n)} onFlip={() => toggle(h.n)} />
          </div>
        ))}
      </div>
      <p className="lg:hidden type-caption text-gray-400 mt-1">Swipe for more →</p>
      <p className="type-caption text-gray-500 mt-4">
        From our design guide at{" "}
        <a href="https://www.playforpeopleskills.com/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
          playforpeopleskills.com
        </a>
        , grouped by the Self Determination Theory need each one serves (plus fun).
      </p>
    </div>
  )
}

export function Awards({ accent, dark }: { accent: string; dark?: boolean }) {
  const items = [
    { img: IMG.awardGold, title: "1st place, non-digital games", sub: "12th International Educational Game Awards, ECGBL 2024, Denmark" },
    { img: IMG.awardBronze, title: "Bronze (3rd prize)", sub: "Serious Play Awards 2024" },
  ]
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {items.map((i) => (
        <div key={i.title} className={`flex items-center gap-4 rounded-xl border p-5 ${dark ? "border-white/15 bg-white/5" : "border-gray-200 bg-white"}`}>
          <Image src={i.img.src} alt={i.img.alt} width={i.img.w} height={i.img.h} className="w-12 h-auto [image-rendering:pixelated]" />
          <div>
            <p className={`type-h4 ${dark ? "text-white" : ""}`}>{i.title}</p>
            <p className={`type-caption ${dark ? "text-white/60" : "text-gray-500"}`}>{i.sub}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

/** The four art directions explored for the digital version, Booklet marked as the pick. */
export function ArtDirections({ accent }: { accent: string }) {
  const dirs = [
    { a: IMG.protoBooklet, name: "Booklet", pick: true },
    { a: IMG.protoArcade, name: "Arcade" },
    { a: IMG.protoGameNight, name: "Game Night" },
    { a: IMG.protoOffice, name: "Office" },
  ]
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {dirs.map((d) => (
        <figure key={d.name} className={`rounded-xl overflow-hidden border bg-white ${d.pick ? "shadow-lg" : "border-gray-200"}`} style={d.pick ? { borderColor: accent, borderWidth: 2 } : undefined}>
          <Image src={d.a.src} alt={d.a.alt} width={d.a.w} height={d.a.h} className={`w-full h-auto ${d.pick ? "" : "opacity-80"}`} />
          <figcaption className="flex items-center justify-between px-4 py-3">
            <span className="type-h4">{d.name}</span>
            <span
              className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${d.pick ? "text-white" : "bg-gray-100 text-gray-500"}`}
              style={d.pick ? { backgroundColor: accent } : undefined}
            >
              {d.pick ? "Picked" : "Explored"}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

export function Learnings({ items, accent, title = "What this project taught me" }: { items: { title: string; body: ReactNode }[]; accent: string; title?: string }) {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <Eyebrow>Learnings</Eyebrow>
        <h2 className="type-h2">{title}</h2>
      </div>
      <div className={`grid grid-cols-1 ${items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"} gap-6`}>
        {items.map((l, i) => (
          <div key={l.title} className="rounded-xl border border-gray-200 p-6" style={{ backgroundColor: tint(accent, 4) }}>
            <div className="font-mono text-xs font-semibold mb-3" style={{ color: accent }}>
              0{i + 1}
            </div>
            <h3 className="type-h3 mb-2">{l.title}</h3>
            <p className="type-small text-gray-600">{l.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export const DEFAULT_LEARNINGS = [
  {
    title: "A failed prototype is a finding",
    body: "The bucket list app flopped, and the flop told us exactly what to avoid: anything that smells like school. Learning what doesn't work counts as much as learning what does.",
  },
  {
    title: "Teens can smell a lesson from across the room",
    body: "The moment something looked educational, students tuned out. “Play first, explain later” became one of our 10 design heuristics.",
  },
  {
    title: "Measure the change, not just the fun",
    body: "Fun is easy to see in a playtest. I worried about success metrics from day one, so we built in a before-and-after goal exercise to see if attitudes actually moved.",
  },
]

export function ClosingCTA({ accent, title = "Want to hear how a round actually goes?", body, dark }: { accent: string; title?: string; body?: ReactNode; dark?: boolean }) {
  return (
    <section className="max-w-6xl mx-auto px-6 pb-20">
      <div className="rounded-2xl px-8 py-14 text-center text-white" style={{ backgroundColor: dark ? DEEP : accent }}>
        <h2 className="type-h2 mb-4">{title}</h2>
        <p className="type-body text-white/85 max-w-xl mx-auto mb-8">
          {body ?? "I'm happy to walk you through the playtests, the pivots and the parts that didn't work. Or play a round with me :)"}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/" className="px-6 py-3 bg-white rounded-md font-medium hover:opacity-90 transition-opacity" style={{ color: dark ? DEEP : accent }}>
            View more projects
          </Link>
          <a href="mailto:lxzhengdesign@gmail.com" className="px-6 py-3 border border-white/60 rounded-md font-medium text-white hover:bg-white/10 transition-colors">
            Contact me
          </a>
        </div>
      </div>
    </section>
  )
}

/** Floating pill on every variation so reviewers can hop between them. Not part of the design. */
const SWATCHES = [
  { tab: "product-design", color: "#22A3B4", label: "Teal" },
  { tab: "ux-research", color: "#d97944", label: "Sunset orange" },
  { tab: "ui-engineering", color: "#4e3380", label: "Evening purple" },
]

export function VariationBar({ n, name, count = 11 }: { n: number; name: string; count?: number }) {
  const { activeTab, setActiveTab } = useColorContext()
  return (
    <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-[60] max-w-[calc(100vw-24px)] rounded-full bg-[#23262B]/95 text-white text-xs shadow-xl backdrop-blur">
      <div className="px-3 py-1.5 flex items-center gap-3 overflow-x-auto">
        <Link href="/play-for-people-skills/variations" className="shrink-0 font-semibold hover:underline" style={{ color: LIGHT }}>
          All
        </Link>
        <span className="shrink-0 text-white/70 hidden sm:inline">
          V{n} · {name}
        </span>
        <span className="flex gap-0.5 shrink-0">
          {Array.from({ length: count }, (_, i) => i + 1).map((i) => (
            <Link
              key={i}
              href={`/play-for-people-skills/v${i}`}
              aria-current={i === n ? "page" : undefined}
              className={`w-6 h-6 grid place-items-center rounded-full ${i === n ? "bg-white text-[#23262B] font-semibold" : "text-white/70 hover:bg-white/10"}`}
            >
              {i}
            </Link>
          ))}
        </span>
        <span className="flex gap-1.5 shrink-0 pl-2 border-l border-white/20" role="group" aria-label="Site color">
          {SWATCHES.map((s) => (
            <button
              key={s.tab}
              type="button"
              title={`${s.label} (same switch as the homepage)`}
              aria-label={s.label}
              aria-pressed={activeTab === s.tab}
              onClick={() => setActiveTab(s.tab)}
              className={`w-4 h-4 rounded-full ${activeTab === s.tab ? "ring-2 ring-white ring-offset-1 ring-offset-[#23262B]" : "opacity-70 hover:opacity-100"}`}
              style={{ backgroundColor: s.color }}
            />
          ))}
        </span>
      </div>
    </div>
  )
}

/** Page wrapper: navbar, accent color for <em>, and the variation switcher. */
export function Shell({ n, name, children, bg = "bg-white" }: { n: number; name: string; accent?: string; children: ReactNode; bg?: string }) {
  const { primaryColor, activeTab } = useColorContext()
  return (
    <main className={`min-h-screen ${bg} text-black pb-12 [&_section]:transition-colors`}>
      <style>{themeVars(primaryColor, activeTab)}</style>
      <Navbar />
      {children}
      <VariationBar n={n} name={name} />
    </main>
  )
}
