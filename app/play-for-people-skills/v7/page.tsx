"use client"

/** V7 · Evidence first: opens on the before/after result, then shows the research that earned it. */
import { Microscope, Lightbulb, FlaskConical, BadgeCheck } from "lucide-react"
import "@/app/animations.css"
import {
  Shell, ProjectChip, QuickFacts, PrototypeFrame, Highlights, Section, SectionHead, Pic, IMG, TW, QuoteFrom, QUOTES,
  ExpectedVsActual, Pitfalls, SdtGrid, HowToPlay, EmbeddedDesign, GoalsBeforeAfter, Awards, Heuristics, Learnings, ClosingCTA,
} from "@/components/pfps/kit"

const c = "#4338CA"

const METHODS = [
  { k: "~30", t: "Interviews and classroom observations", d: "Teachers, students and the school counselor at South Fayette.", img: IMG.sfResearchSetup },
  { k: "Box", t: "Anonymous feedback box", d: "Let students say how they really felt about school, without an adult reading over their shoulder.", img: IMG.sfResearch },
  { k: "Papers", t: "Social psychology research", d: "Weekly “Shareout Fridays” on papers and analogous products. That's where Self Determination Theory came from.", img: IMG.sdtIdeation },
  { k: "22", t: "Early prototypes", d: "Apps, chatbots and games, tested with students. Most failed, usefully.", img: IMG.lionbot },
  { k: "Pre/post", t: "Goal-setting evaluation", d: "Goals before and after one game, purpose hidden, per Sabrina Culyba's Transformational Framework.", img: IMG.goalsAfter },
  { k: "SME", t: "Expert review", d: "Vetted by game designer Heather Kelley and our client's Director of Innovation.", img: IMG.kelley },
]

export default function V7() {
  return (
    <Shell n={7} name="Evidence first" accent={c}>
      <section style={{ background: "linear-gradient(to bottom, #EEF0FD, white)" }}>
        <div className="max-w-5xl mx-auto px-6 pt-24 pb-10 flex flex-col items-center text-center">
          <ProjectChip />
          <p className="type-eyebrow text-gray-500 mb-4 fade-in">“What is a goal you have for yourself?”</p>
          <h1 className="type-h1 mb-6 fade-in">
            <span className="block text-gray-400">Before: “Get into a good college.”</span>
            <span className="block mt-2" style={{ color: c }}>
              After: “Get better at working with other people.”
            </span>
          </h1>
          <p className="type-body text-gray-700 max-w-2xl mb-10 fade-in">
            Same students, one card game apart. I designed Terrible Workers with my CMU team for South Fayette School District, to get
            high schoolers to value people skills. After one game, they set 2.15x more socio-emotional goals, without being told what the
            game was for.
          </p>
          <QuickFacts />
        </div>
      </section>

      <Section className="!pt-4">
        <GoalsBeforeAfter accent={c} />
        <p className="type-caption text-gray-500 mt-6 text-center">Real responses from our evaluation. Socio-emotional goals are tagged green.</p>
      </Section>

      <div id="demo" className="max-w-6xl mx-auto px-4 md:px-6 pb-20 scroll-mt-20">
        <p className="type-eyebrow text-gray-500 mb-4 text-center">The game, playable</p>
        <PrototypeFrame accent={c} />
      </div>

      <Highlights
        accent={c}
        items={[
          { icon: Microscope, href: "#research", preview: IMG.sfResearch, cover: true, title: "Field research with teens", body: "About 30 interviews and observations, plus an anonymous box, so students could be honest." },
          { icon: Lightbulb, href: "#theory", preview: IMG.sdtIdeation, cover: true, title: "Theory-led ideation", body: "I proposed Self Determination Theory to steer 22 prototypes toward real motivation." },
          { icon: FlaskConical, href: "#tests", preview: IMG.bucketList, title: "Failing on purpose", body: "My bucket list app flopped: over half the students still wrote grade goals. That pointed us to games." },
          { icon: BadgeCheck, href: "#validation", preview: IMG.kelley, title: "Validated by experts", body: "Game designer Heather Kelley and our client both vetted the result. Then it won 1st place in Denmark." },
        ]}
      />

      <Section id="research" tone="gray">
        <SectionHead
          eyebrow="How we got the evidence"
          title={<>From field research to validation: <span style={{ color: c }}>how we know</span></>}
          intro={<p>I was lead product designer and project manager on a team of five. I planned the roadmap and research sprints, and kept the client in the loop.</p>}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {METHODS.map((m) => (
            <div key={m.t} className="rounded-xl border border-gray-200 bg-white overflow-hidden flex flex-col">
              <div className="h-32 overflow-hidden bg-gray-50">
                <img src={m.img.src} alt={m.img.alt} className="w-full h-full object-cover object-top" />
              </div>
              <div className="p-5">
                <p className="font-mono text-xs font-semibold mb-1" style={{ color: c }}>
                  {m.k}
                </p>
                <h3 className="type-h4 mb-1">{m.t}</h3>
                <p className="type-small text-gray-600">{m.d}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
          <QuoteFrom q={QUOTES.studentGrades} accent={c} />
          <QuoteFrom q={QUOTES.teacherAfterthought} accent={c} />
        </div>
      </Section>

      <Section id="theory">
        <SectionHead
          eyebrow="Insight"
          title="Undervaluing people skills was a symptom of a grade-focused mindset"
          intro={
            <p>
              So the design target wasn&apos;t teaching skills. It was motivation. Self Determination Theory gave us three needs to design
              for, and later explained why games worked where apps didn&apos;t.
            </p>
          }
        />
        <SdtGrid accent={c} />
      </Section>

      <Section id="tests" tone="gray">
        <SectionHead
          eyebrow="What testing told us"
          title="My bucket list app got the same old schoolwork"
          intro={<p>One of our 22 prototypes. Over half the students we tested with still wrote academic goals.</p>}
        />
        <ExpectedVsActual accent={c} />
        <div className="mt-10">
          <Pitfalls />
        </div>
        <p className="type-h3 mt-12 max-w-3xl">
          Every pitfall pointed the same way: we needed more distance from school. Games create that distance on their own, so we
          pivoted, and I gave the team a crash course in transformational game design.
        </p>
      </Section>

      <Section id="game">
        <SectionHead
          eyebrow="What we built"
          title="Terrible Workers: pitch yourself for jobs you're wrong for"
          intro={<p>I prototyped it alone on paper first. It did well in playtests and became the game we went with.</p>}
        />
        <HowToPlay accent={c} />
        <div className="mt-12">
          <EmbeddedDesign accent={c} />
        </div>
      </Section>

      <Section id="validation" tone="tint" accent={c}>
        <SectionHead eyebrow="Validation" title="Experts, our client, and two award juries agreed" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          <QuoteFrom q={QUOTES.kelley} accent={c} />
          <QuoteFrom q={QUOTES.callison} accent={c} />
        </div>
        <Awards accent={c} />
        <p className="type-body text-gray-600 mt-10 max-w-3xl">
          After the capstone we sold 500+ copies to schools and programs, wrote a design guide with 10 heuristics, and I&apos;m now
          designing the digital version you played above.
        </p>
        <div className="mt-8">
          <Heuristics accent={c} compact />
        </div>
      </Section>

      <Learnings
        accent={c}
        title="What I learned about evidence"
        items={[
          { title: "Hide the purpose to see the truth", body: "Students who know what you're testing give you the answer they think you want. We never told them." },
          { title: "Attitude change needs a plan up front", body: "It's harder to measure than usability, so I looked to Sabrina Culyba's framework for what data to collect." },
          { title: "Failures are data too", body: "The bucket list results were as useful as the final ones. They told us where not to go." },
        ]}
      />
      <ClosingCTA accent={c} title="Want the full research story?" body="I'm happy to walk through the methods, the dead ends, and how we measured the change." />
    </Shell>
  )
}
