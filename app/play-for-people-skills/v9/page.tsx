"use client"

/**
 * V9 · Quick read: a 60-second version by default (four story frames + the result), with a toggle that
 * expands the full case study in place. Built for recruiters skimming between calls.
 */
import { useEffect, useState } from "react"
import { Target, Lightbulb, Gamepad2, LineChart } from "lucide-react"
import { useColorContext } from "@/context/color-context"
import "@/app/animations.css"
import {
  Shell, ProjectChip, QuickFacts, PrototypeFrame, Section, SectionHead, Pic, IMG, QuoteFrom, QUOTES,
  ExpectedVsActual, Pitfalls, SdtGrid, HowToPlay, EmbeddedDesign, CardDecisions, GoalsBeforeAfter, Awards, Heuristics, ArtDirections, Learnings, DEFAULT_LEARNINGS, ClosingCTA,
} from "@/components/pfps/kit"

export default function V9() {
  const { primaryColor: c } = useColorContext()
  const [full, setFull] = useState(false)

  // Remember the reader's choice for this page (best effort; storage can be blocked).
  useEffect(() => {
    try {
      if (localStorage.getItem("pfps-v9-full") === "1") setFull(true)
    } catch {}
  }, [])
  const choose = (v: boolean) => {
    setFull(v)
    try {
      localStorage.setItem("pfps-v9-full", v ? "1" : "0")
    } catch {}
  }

  const FRAMES = [
    { icon: Target, k: "Problem", t: "Teens only cared about grades", d: "South Fayette wanted students to build people skills. ~30 interviews said students ignored anything off the report card.", img: IMG.sfResearch },
    { icon: Lightbulb, k: "Insight", t: "Anything that felt like school failed", d: "My bucket list app (1 of 22 prototypes) still got grade goals from over half the students.", img: IMG.bucketList },
    { icon: Gamepad2, k: "Solution", t: "A card game with the lesson hidden", d: "Terrible Workers: pitch yourself for silly jobs. Self Determination Theory and Embedded Design shaped every mechanic.", img: IMG.cardsExport },
    { icon: LineChart, k: "Result", t: "2.15x more people-skills goals", d: "After one game. Then 500+ copies sold and 1st place at an international games award.", img: IMG.goalsAfter },
  ]

  return (
    <Shell n={9} name="Quick read" accent={c}>
      <section style={{ background: "linear-gradient(to bottom, #f0f9ff, white)" }}>
        <div className="max-w-5xl mx-auto px-6 pt-24 pb-8 flex flex-col items-center text-center">
          <ProjectChip />
          <h1 className="type-h1 mb-6 fade-in">
            <span className="block">I designed a card game that got teens</span>
            <span className="block" style={{ color: c }}>
              to care about people skills.
            </span>
          </h1>
          <p className="type-body text-gray-700 max-w-2xl mb-8 fade-in">
            For a school district, with my CMU team. It more than doubled the people-skills goals students set, then became a business.
          </p>

          {/* Read-mode toggle */}
          <div role="radiogroup" aria-label="Reading mode" className="inline-flex rounded-full border border-gray-200 bg-white p-1 mb-10 shadow-sm">
            {[
              { v: false, l: "60-second version" },
              { v: true, l: "Full story" },
            ].map((o) => (
              <button
                key={o.l}
                role="radio"
                aria-checked={full === o.v}
                onClick={() => choose(o.v)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${full === o.v ? "text-white" : "text-gray-600 hover:text-gray-900"}`}
                style={full === o.v ? { backgroundColor: c } : undefined}
              >
                {o.l}
              </button>
            ))}
          </div>
          <QuickFacts />
        </div>
        <div id="demo" className="max-w-6xl mx-auto px-4 md:px-6 pb-16 scroll-mt-20">
          <PrototypeFrame accent={c} />
        </div>
      </section>

      {/* Four frames: always visible, they are the quick read */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <p className="type-eyebrow text-gray-500 mb-6 text-center">The story in four frames</p>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FRAMES.map((f, i) => (
            <li key={f.k} className="rounded-xl border border-gray-200 bg-white overflow-hidden flex flex-col">
              <div className="h-36 bg-gray-50 overflow-hidden">
                <img src={f.img.src} alt={f.img.alt} className="w-full h-full object-cover object-top" />
              </div>
              <div className="p-5">
                <p className="flex items-center gap-2 font-mono text-xs font-semibold mb-2" style={{ color: c }}>
                  <f.icon className="w-3.5 h-3.5" aria-hidden /> {i + 1} · {f.k}
                </p>
                <h3 className="type-h3 mb-2">{f.t}</h3>
                <p className="type-small text-gray-600">{f.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {!full && (
        <>
          <Section tone="gray">
            <SectionHead center eyebrow="The proof, in their own words" title="Before one game, and after" />
            <GoalsBeforeAfter accent={c} />
          </Section>
          <Section>
            <p className="type-eyebrow text-gray-500 mb-6 text-center">What I&apos;d want you to know about me from this</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                ["I design for motivation", "Self Determination Theory was my lens, from ideation to the last mechanic."],
                ["I let evidence change my mind", "My own prototype failed, and I followed the data somewhere none of us planned: a game."],
                ["I ship and measure", "A measured 2.15x shift, 500+ copies sold, and a digital version in progress."],
              ].map(([t, d]) => (
                <div key={t} className="rounded-xl border border-gray-200 p-6" style={{ backgroundColor: `${c}08` }}>
                  <h3 className="type-h3 mb-2">{t}</h3>
                  <p className="type-small text-gray-600">{d}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <button onClick={() => choose(true)} className="px-6 py-3 rounded-md font-medium text-white" style={{ backgroundColor: c }}>
                Read the full story ↓
              </button>
            </div>
          </Section>
        </>
      )}

      {full && (
        <>
          <Section id="problem" tone="gray">
            <SectionHead
              eyebrow="1 · Problem"
              title="People skills were an afterthought"
              intro={<p>We ran about 30 interviews and classroom observations at South Fayette. Teachers cared but had no room. Students cared about grades.</p>}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <QuoteFrom q={QUOTES.teacherAfterthought} accent={c} />
              <QuoteFrom q={QUOTES.studentGrades} accent={c} />
            </div>
          </Section>
          <Section id="insight">
            <SectionHead
              eyebrow="2 · Insight"
              title="My bucket list app got the same old schoolwork"
              intro={<p>One of our 22 early prototypes. The lesson: anything that felt like school was dead on arrival.</p>}
            />
            <ExpectedVsActual accent={c} />
            <div className="mt-10">
              <Pitfalls />
            </div>
          </Section>
          <Section id="pivot" tone="tint" accent={c}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-10">
              <SectionHead
                eyebrow="3 · Pivot"
                title="Games put distance between teens and school"
                intro={<p>A game&apos;s magic circle switches off real-world rules for a while. Self Determination Theory, which I&apos;d proposed early on, explained why games could work where apps didn&apos;t.</p>}
              />
              <Pic a={IMG.magicCircle} />
            </div>
            <SdtGrid accent={c} />
          </Section>
          <Section id="solution">
            <SectionHead
              eyebrow="4 · Solution"
              title="Terrible Workers"
              intro={<p>I prototyped it alone on paper, then we refined it with student playtests. The Embedded Design Model kept the lesson hidden.</p>}
            />
            <HowToPlay accent={c} />
            <div className="mt-12">
              <EmbeddedDesign accent={c} />
            </div>
            <div className="mt-12">
              <CardDecisions accent={c} />
            </div>
          </Section>
          <Section id="result" tone="gray">
            <SectionHead
              eyebrow="5 · Result"
              title="2.15x more people-skills goals after one game"
              intro={<p>Goals before and after playing, purpose hidden, following Sabrina Culyba&apos;s Transformational Framework.</p>}
            />
            <GoalsBeforeAfter accent={c} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
              <QuoteFrom q={QUOTES.kelley} accent={c} />
              <QuoteFrom q={QUOTES.callison} accent={c} />
            </div>
          </Section>
          <Section id="next">
            <SectionHead
              eyebrow="6 · After"
              title="500+ copies, two awards, a design guide, and a digital version"
              intro={<p>We kept going after the capstone. The design guide has 10 heuristics for educators and designers. The digital version is the prototype at the top.</p>}
            />
            <Awards accent={c} />
            <div className="mt-10">
              <Heuristics accent={c} />
            </div>
            <div className="mt-10">
              <ArtDirections accent={c} />
            </div>
          </Section>
          <Learnings accent={c} items={DEFAULT_LEARNINGS} />
        </>
      )}

      <ClosingCTA accent={c} />
    </Shell>
  )
}
