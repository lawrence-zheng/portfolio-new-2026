"use client"

/** V5 · Booklet: the page borrows the prototype's own look (lime, ink, orange, "fig." captions), so the case study feels like the game. */
import type { ReactNode } from "react"
import { Gamepad2, Brain, LineChart, Package } from "lucide-react"
import "@/app/animations.css"
import {
  Shell, QuickFacts, PrototypeFrame, Highlights, Section, Pic, IMG, TW, QuoteFrom, QUOTES,
  ExpectedVsActual, Pitfalls, SdtGrid, EmbeddedDesign, CardDecisions, GoalsBeforeAfter, Awards, Heuristics, ArtDirections, Learnings, DEFAULT_LEARNINGS, ClosingCTA,
} from "@/components/pfps/kit"

const c = TW.orangeText

/** Section header in the prototype's voice: a mono "fig." label over a heavy sans headline. */
function Fig({ n, label, title, children, dark }: { n: number | string; label: string; title: ReactNode; children?: ReactNode; dark?: boolean }) {
  return (
    <div className="max-w-3xl mb-10">
      <p className={`font-mono text-sm mb-3 ${dark ? "text-white/60" : "text-[#23262B]/70"}`}>
        fig. {n} — {label}
      </p>
      <h2 className={`font-sans font-extrabold tracking-tight text-3xl md:text-5xl leading-[1.05] uppercase ${dark ? "text-white" : "text-[#23262B]"}`}>
        {title}
      </h2>
      {children && <div className={`type-body mt-5 space-y-4 ${dark ? "text-white/75" : "text-[#23262B]/80"}`}>{children}</div>}
    </div>
  )
}

export default function V5() {
  return (
    <Shell n={5} name="Booklet" accent={c}>
      <div className="fixed left-0 top-0 bottom-0 w-2 z-40" style={{ backgroundColor: TW.orange }} aria-hidden />
      <section style={{ backgroundColor: TW.lime }}>
        <div className="max-w-5xl mx-auto px-6 pt-28 pb-10 flex flex-col items-center text-center">
          <p className="font-mono text-sm text-[#23262B]/70 mb-4">Terrible Workers · Play For People Skills · 2023 to now</p>
          <h1 className="font-sans font-extrabold uppercase tracking-tight text-[#23262B] text-5xl md:text-7xl leading-[0.95] mb-6 fade-in">
            Pick two cards.
            <br />
            Pitch yourself.
            <br />
            Get hired.
          </h1>
          <p className="type-body text-[#23262B]/85 max-w-2xl mb-10 fade-in">
            That&apos;s the whole game, and it&apos;s secretly about people skills. I designed Terrible Workers to get high schoolers thinking
            about people skills without it feeling like school. After one game, the people-skills goals they set more than doubled. Try a
            round:
          </p>
        </div>
        <div id="demo" className="max-w-6xl mx-auto px-4 md:px-6 pb-12 scroll-mt-20">
          <PrototypeFrame accent={TW.ink} />
        </div>
        <div className="max-w-5xl mx-auto px-6 pb-16 flex justify-center">
          <QuickFacts />
        </div>
      </section>

      <div className="pt-16" />
      <Highlights
        accent={TW.olive}
        label="fig. 0 — the cheat sheet"
        items={[
          { icon: Brain, href: "#f2", preview: IMG.sdtIdeation, cover: true, title: "Designing for motivation", body: "Self Determination Theory showed us what our apps were missing: choice, safety to fail, and friends." },
          { icon: Gamepad2, href: "#f3", preview: IMG.edObfuscating, title: "Learning in disguise", body: "Students said educational games feel forced. This one never says it's educational." },
          { icon: LineChart, href: "#f4", preview: IMG.goalsAfter, cover: true, title: "It changed what they wanted", body: "2.15x more people-skills goals after one game, measured before and after." },
          { icon: Package, href: "#f5", preview: IMG.productShot, title: "It shipped", body: "500+ copies, 1st place in Denmark, and a digital version on the way." },
        ]}
      />

      <Section id="f1" tone="cream">
        <Fig n={1} label="the problem" title={<>Teens only cared about <span style={{ color: c }}>grades</span></>}>
          <p>
            South Fayette School District asked our five-person CMU team to help its high schoolers build people skills. From about 30
            interviews and classroom observations: teachers had no room for it, and students ignored anything that didn&apos;t hit the
            report card.
          </p>
        </Fig>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          <div className="md:col-span-1">
            <Pic a={IMG.sfResearch} className="h-full object-cover" />
          </div>
          <QuoteFrom q={QUOTES.studentGrades} accent={c} />
          <QuoteFrom q={QUOTES.teacherAfterthought} accent={c} />
        </div>
      </Section>

      <Section id="f2">
        <Fig n={2} label="the flop" title={<>My bucket list app got <span style={{ color: c }}>math tests</span></>}>
          <p>
            One of our 22 early prototypes. I framed goal setting as a bucket list to get students dreaming past school. Over half still
            wrote academic goals.
          </p>
        </Fig>
        <ExpectedVsActual accent={c} />
        <div className="mt-10">
          <Pitfalls />
        </div>
        <div className="mt-16">
          <Fig n="2b" label="the pivot" title="Games: distance from school, built in">
            <p>
              Games create a magic circle where real-world rules are off for a while. With Self Determination Theory as our lens, I
              mapped what a game could do for each need our apps had missed.
            </p>
          </Fig>
          <SdtGrid accent={c} />
        </div>
      </Section>

      <Section id="f3" tone="ink">
        <Fig n={3} label="the game" dark title={<>A job interview <span style={{ color: TW.lime }}>you&apos;re terrible for</span></>}>
          <p>
            The boss flips a job card. Everyone pitches themselves with two cards from their hand, then sabotages a rival with a red card.
            The boss hires. I made the first version on paper, alone, to show the team we didn&apos;t need months in Unity.
          </p>
          <p>
            “Educational games give the vibe of something my mom would force me to play,” one student told us. So I used the Embedded
            Design Model to keep the lesson hidden.
          </p>
        </Fig>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[IMG.cardJob, IMG.cardStoryteller, IMG.cardCoding, IMG.cardFarting].map((a, i) => (
            <div key={a.src} className={`bg-white rounded-xl p-3 shadow-xl ${["-rotate-3", "rotate-2", "-rotate-1", "rotate-3"][i]}`}>
              <Pic a={a} rounded={false} />
            </div>
          ))}
        </div>
        <EmbeddedDesign accent={c} />
      </Section>

      <Section id="f3b" tone="cream">
        <Fig n="3b" label="the cards" title="Fun, never childish">
          <p>Teens told us the comic-book font felt babyish. Color carries the fun; text and patterns make it work for colorblind players.</p>
        </Fig>
        <CardDecisions accent={c} />
      </Section>

      <Section id="f4">
        <Fig n={4} label="the proof" title={<>2.15x more <span style={{ color: c }}>people-skills goals</span></>}>
          <p>
            Long-term attitude change is harder to measure than usability. Following Sabrina Culyba&apos;s Transformational Framework, we
            asked for goals before and after one game, without saying what it was for.
          </p>
        </Fig>
        <GoalsBeforeAfter accent={c} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
          <QuoteFrom q={QUOTES.studentThanksgiving} accent={c} />
          <QuoteFrom q={QUOTES.callison} accent={c} />
        </div>
      </Section>

      <Section id="f5" tone="tint" accent={TW.lime}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-10">
          <Fig n={5} label="after the capstone" title="It shipped. It's going digital.">
            <p>
              500+ copies sold in the first print run to schools and programs across the US (and even internationally!). First place at
              the 12th International Educational Game Awards in Denmark. Now I&apos;m designing the version you played above, for friends on
              a call. Booklet was one of four art directions I tried.
            </p>
          </Fig>
          <Pic a={IMG.productShot} />
        </div>
        <Awards accent={c} />
        <div className="mt-10">
          <ArtDirections accent={TW.ink} />
        </div>
      </Section>

      <Section id="f5b" tone="cream">
        <Fig n="5b" label="the guide" title="10 rules for games teens will play">
          <p>We condensed our research into a design guide for educators and designers. Tap a card to flip it.</p>
        </Fig>
        <Heuristics accent={TW.ink} />
      </Section>

      <Learnings accent={c} items={DEFAULT_LEARNINGS} title="fig. 6 — what I took away" />
      <ClosingCTA accent={c} dark title="Want a rematch?" body="I'm happy to walk you through the playtests and the pivots, or play a round with you live :)" />
    </Shell>
  )
}
