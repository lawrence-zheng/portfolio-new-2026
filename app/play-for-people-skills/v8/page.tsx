"use client"

/**
 * V8 · Here's my hand: the page plays by the game's own rules. The reader is the boss, the Highlights are
 * Skill / Trait / Sabotage / Job cards (flip on hover or tap), and the story backs up each card.
 */
import { useState, type ReactNode } from "react"
import "@/app/animations.css"
import {
  QuickFacts, PrototypeFrame, Section, SectionHead, Pic, IMG, TW, QuoteFrom, QUOTES, Shell,
  ExpectedVsActual, Pitfalls, SdtGrid, HowToPlay, EmbeddedDesign, CardDecisions, GoalsBeforeAfter, Stat, Awards, Heuristics, ArtDirections, Learnings, DEFAULT_LEARNINGS, ClosingCTA,
} from "@/components/pfps/kit"

const c = TW.orangeText

type Kind = "Skill" | "Trait" | "Sabotage" | "Job"
const KIND: Record<Kind, { face: string; text: string; tag: string; back: string }> = {
  Skill: { face: "#FFFFFF", text: TW.ink, tag: "#6B7280", back: "#E5E7EB" },
  Trait: { face: "#FFFFFF", text: "#3F6B12", tag: "#3F6B12", back: TW.trait },
  Sabotage: { face: "#FFFFFF", text: "#C2410C", tag: "#C2410C", back: TW.orange },
  Job: { face: TW.ink, text: "#FFFFFF", tag: TW.lime, back: TW.ink },
}

/** A Terrible Workers-style card. Front: the claim. Back: the proof and a link to it. */
function PlayCard({ kind, front, back, href, tilt }: { kind: Kind; front: string; back: ReactNode; href: string; tilt: string }) {
  const [flipped, setFlipped] = useState(false)
  const k = KIND[kind]
  return (
    <div
      className={`group [perspective:1200px] ${tilt} hover:rotate-0 transition-transform duration-300`}
      onClick={() => setFlipped((f) => !f)}
    >
      <div
        className={`relative aspect-[5/7] w-full transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] motion-reduce:transition-none ${flipped ? "[transform:rotateY(180deg)]" : ""}`}
      >
        {/* Front */}
        <div
          className="absolute inset-0 rounded-2xl border-2 shadow-xl p-5 flex flex-col [backface-visibility:hidden]"
          style={{ backgroundColor: k.face, borderColor: kind === "Skill" ? "#E5E7EB" : k.back }}
        >
          <p className="font-sans font-bold text-xl md:text-2xl leading-tight" style={{ color: k.text }}>
            {front}
          </p>
          <p className="mt-auto text-right text-xs font-semibold" style={{ color: k.tag }}>
            {kind}
          </p>
        </div>
        {/* Back */}
        <div
          className="absolute inset-0 rounded-2xl shadow-xl p-5 flex flex-col [backface-visibility:hidden] [transform:rotateY(180deg)]"
          style={{ backgroundColor: k.back, color: kind === "Skill" ? TW.ink : "#FFFFFF" }}
        >
          <p className="text-[11px] font-mono uppercase tracking-wider opacity-80 mb-2">The proof</p>
          <p className="type-small leading-snug">{back}</p>
          <a href={href} onClick={(e) => e.stopPropagation()} className="mt-auto text-sm font-semibold underline underline-offset-2">
            See it below ↓
          </a>
        </div>
      </div>
    </div>
  )
}

export default function V8() {
  return (
    <Shell n={8} name="Here's my hand" accent={c}>
      <section style={{ backgroundColor: TW.cream }}>
        <div className="max-w-6xl mx-auto px-6 pt-24 pb-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="type-eyebrow text-gray-500 mb-4">Terrible Workers · Play For People Skills · 2023 to now</p>
            <h1 className="type-h1 mb-6 fade-in">
              In my game, you pitch yourself for a job with the cards you&apos;re dealt.{" "}
              <span style={{ color: c }}>Here&apos;s my hand.</span>
            </h1>
            <p className="type-body text-gray-700 mb-8 fade-in">
              I designed Terrible Workers with my CMU team to get high schoolers to care about people skills, without it feeling like
              school. After one game, the socio-emotional goals they set more than doubled. We sold 500+ copies and won 1st place in
              Denmark. You&apos;re the boss this round.
            </p>
          </div>
          <div className="relative h-64 sm:h-80 overflow-hidden lg:overflow-visible" aria-hidden>
            {[IMG.cardJob, IMG.cardStoryteller, IMG.cardCoding, IMG.cardFarting].map((a, i) => (
              <img
                key={a.src}
                src={a.src}
                alt=""
                className="absolute top-1/2 left-1/2 h-48 sm:h-72 w-auto rounded-xl shadow-2xl bg-white"
                style={{ transform: `translate(-50%, -50%) translateX(${(i - 1.5) * 48}px) rotate(${(i - 1.5) * 8}deg)` }}
              />
            ))}
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-6 pb-12 flex justify-center">
          <QuickFacts />
        </div>
      </section>

      {/* The hand: highlight cards */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <p className="type-eyebrow text-gray-500 mb-2 text-center">My hand</p>
        <p className="type-caption text-gray-500 mb-8 text-center">Hover or tap a card to flip it</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
          <PlayCard
            kind="Skill"
            tilt="-rotate-2"
            front="Designs for what makes people want to do things"
            back="I proposed Self Determination Theory to steer our ideas toward autonomy, competence and relatedness, not just features."
            href="#motivation"
          />
          <PlayCard
            kind="Trait"
            tilt="rotate-1"
            front="Will kill a favorite idea when the data says so"
            back="My own bucket list app flopped: over half the students still wrote grade goals. So we pivoted to games."
            href="#flop"
          />
          <PlayCard
            kind="Sabotage"
            tilt="-rotate-1"
            front="Is the team's resident video game nerd"
            back="Turns out that's useful. I gave the team a crash course in transformational game design and prototyped the game on paper."
            href="#game"
          />
          <PlayCard
            kind="Job"
            tilt="rotate-2"
            front="Now hiring: a product designer who ships"
            back="2.15x more people-skills goals after one game. 500+ copies sold. 1st place at the 12th International Educational Game Awards."
            href="#proof"
          />
        </div>
      </section>

      <div id="demo" className="max-w-6xl mx-auto px-4 md:px-6 pb-20 scroll-mt-20">
        <p className="type-eyebrow text-gray-500 mb-4 text-center">Now you try. You&apos;re a player this time.</p>
        <PrototypeFrame accent={c} />
      </div>

      <Section id="flop" tone="gray">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-center mb-10">
          <div className="lg:col-span-3">
            <SectionHead
              eyebrow="The brief"
              title="Get teens to care about people skills. They only cared about grades."
              intro={
                <p>
                  South Fayette School District came to our team of five CMU grad students. I led design and project management. After
                  about 30 interviews and observations, we tried 22 early prototypes. My bucket list app was one of them.
                </p>
              }
            />
          </div>
          <div className="lg:col-span-2">
            <QuoteFrom q={QUOTES.studentGrades} accent={c} />
          </div>
        </div>
        <ExpectedVsActual accent={c} />
        <div className="mt-10">
          <Pitfalls />
        </div>
      </Section>

      <Section id="motivation">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
          <SectionHead
            eyebrow="The pivot"
            title="Games make a magic circle: school stays outside"
            intro={
              <p>
                Self Determination Theory, which I&apos;d brought in to guide ideation, explained why our apps failed. A social game could
                meet all three needs at once.
              </p>
            }
          />
          <Pic a={IMG.magicCircle} />
        </div>
        <SdtGrid accent={c} />
      </Section>

      <Section id="game" tone="cream">
        <SectionHead
          eyebrow="The game"
          title="Pitch yourself, get sabotaged, get hired (or not)"
          intro={
            <p>
              I prototyped Terrible Workers alone, on paper, to show we could make people skills fun without months in Unity. To get past
              the “educational game” stigma, I used the Embedded Design Model to keep the lesson hidden.
            </p>
          }
        />
        <HowToPlay accent={c} />
        <div className="mt-12">
          <EmbeddedDesign accent={c} />
        </div>
      </Section>

      <Section id="proof">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start mb-12">
          <div className="lg:col-span-2">
            <SectionHead
              eyebrow="The hire"
              title="One game later, students wanted different things"
              intro={
                <p>
                  We asked for personal goals before and after playing, without revealing the purpose. After: working with others,
                  speaking with confidence, meeting new people.
                </p>
              }
            />
          </div>
          <Stat value="2.15x" label="socio-emotional goals after one game" accent={c} />
        </div>
        <GoalsBeforeAfter accent={c} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
          <QuoteFrom q={QUOTES.studentThanksgiving} accent={c} />
          <QuoteFrom q={QUOTES.callison} accent={c} />
        </div>
        <div className="mt-12">
          <Awards accent={c} />
        </div>
      </Section>

      <Section tone="tint" accent={TW.lime}>
        <SectionHead
          eyebrow="Next round"
          title="Taking it digital"
          intro={
            <p>
              500+ copies later, I&apos;m designing a digital version for friends on a call. I tried four art directions and built the
              Booklet one into the prototype above.
            </p>
          }
        />
        <ArtDirections accent={c} />
      </Section>

      <Section id="guide" tone="cream">
        <SectionHead
          eyebrow="Bonus deck"
          title="10 heuristics from our design guide"
          intro={<p>The rules we learned for making games teens want to play. Flip a card for the idea and the evidence behind it.</p>}
        />
        <Heuristics accent={c} />
      </Section>

      <Learnings accent={c} items={DEFAULT_LEARNINGS} />
      <ClosingCTA accent={c} title="So, boss. Who are you hiring?" body="If it's me, I'd love to hear from you. Happy to walk through any card in this hand." />
    </Shell>
  )
}
