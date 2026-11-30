"use client"

/** V3 · Motivation design: Self Determination Theory is the spine. Built for teams who design for motivation and habit. */
import { Compass, Puzzle, Users, LineChart } from "lucide-react"
import "@/app/animations.css"
import {
  Shell, ProjectChip, QuickFacts, PrototypeFrame, Highlights, Section, SectionHead, Pic, IMG, TW, QuoteFrom, QUOTES,
  ExpectedVsActual, HowToPlay, EmbeddedDesign, CardDecisions, GoalsBeforeAfter, Stat, Awards, Heuristics, Learnings, ClosingCTA,
} from "@/components/pfps/kit"

const c = TW.olive

const MAP = [
  {
    need: "Autonomy",
    feel: "I chose this",
    broke: "Apps assigned by adults felt like homework. Students said they'd only open one if a teacher made them.",
    fix: "You pick which two cards to play and how to spin your pitch. Nobody grades the answer.",
  },
  {
    need: "Competence",
    feel: "I can do this",
    broke: "Activities pushed by adults felt high pressure. That is not a safe place to try something you might be bad at.",
    fix: "Rounds are short and silly. A bad pitch costs nothing, so trying a new angle is safe.",
  },
  {
    need: "Relatedness",
    feel: "I'm in this with others",
    broke: "Personal growth apps are a solo activity, and even the school counselor struggled to get students to open up about life goals.",
    fix: "You pitch to friends, out loud. Sabotage cards give everyone a reason to react and laugh together.",
  },
]

export default function V3() {
  return (
    <Shell n={3} name="Motivation design" accent={c}>
      <section style={{ background: `linear-gradient(to bottom, ${TW.limeSoft}, white)` }}>
        <div className="max-w-5xl mx-auto px-6 pt-24 pb-10 flex flex-col items-center text-center">
          <ProjectChip />
          <h1 className="type-h1 mb-6 fade-in">
            <span className="block">Nobody wants to practice people skills.</span>
            <span className="block mt-4 type-h2" style={{ color: c }}>
              I designed a reason to.
            </span>
          </h1>
          <p className="type-body text-gray-700 max-w-2xl mb-10 fade-in">
            High schoolers at South Fayette knew teamwork and leadership mattered. They just weren&apos;t motivated to work on them,
            because grades were all that counted. I used Self Determination Theory to figure out why our first ideas didn&apos;t work,
            and to design Terrible Workers, a card game that more than doubled the people-skills goals students set.
          </p>
          <QuickFacts
            facts={[
              { label: "Role", value: "Lead product designer and project manager" },
              { label: "Method", value: "Self Determination Theory, Embedded Design" },
              { label: "Users", value: "High schoolers, plus their teachers" },
              { label: "Outcome", value: "2.15x more people-skills goals after one game" },
            ]}
          />
        </div>
        <div id="demo" className="max-w-6xl mx-auto px-4 md:px-6 pb-20 scroll-mt-20">
          <PrototypeFrame accent={c} />
        </div>
      </section>

      <Highlights
        accent={c}
        items={[
          { icon: Compass, href: "#motivation", preview: IMG.sdtIdeation, cover: true, title: "Starting from motivation", body: "I brought Self Determination Theory into ideation, so ideas had to earn autonomy, competence and relatedness." },
          { icon: Puzzle, href: "#hide", preview: IMG.edObfuscating, title: "Hiding the vegetables", body: "Teens resist anything that looks educational, so the learning lives inside the pitching, not the rules." },
          { icon: Users, href: "#motivation", preview: IMG.edTogether, cover: true, title: "Social by design", body: "Relatedness was the need our apps never met. The game is played out loud, with friends." },
          { icon: LineChart, href: "#proof", preview: IMG.goalsAfter, cover: true, title: "Proving attitudes moved", body: "Students wrote 2.15x more people-skills goals after one game, without knowing what it was for." },
        ]}
      />

      <Section id="gap" tone="gray">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-center mb-10">
          <div className="lg:col-span-3">
            <SectionHead
              eyebrow="The motivation gap"
              title={<>Students didn&apos;t lack the skills. They lacked <span style={{ color: c }}>a reason to care</span>.</>}
              intro={
                <p>
                  Across about 30 interviews and classroom observations, the pattern was clear: undervaluing people skills was a symptom
                  of a grade-focused mindset. If it didn&apos;t touch the report card, it didn&apos;t matter.
                </p>
              }
            />
          </div>
          <div className="lg:col-span-2">
            <Pic a={IMG.sfResearch} />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <QuoteFrom q={QUOTES.studentGrades} accent={c} />
          <QuoteFrom q={QUOTES.studentWall} accent={c} />
        </div>
        <p className="type-small text-gray-600 mt-8 max-w-3xl">
          Parents and teachers shape that mindset too. I argued for starting with students themselves and working outward, since they&apos;re
          the ones who have to want it.
        </p>
      </Section>

      <Section id="motivation">
        <SectionHead
          eyebrow="The framework"
          title={<>Self Determination Theory told us <span style={{ color: c }}>why our apps failed</span>, and what a fix needed</>}
          intro={
            <>
              <p>
                SDT says people are motivated when three needs are met: autonomy, competence and relatedness. I proposed it as our lens
                early on because it overlapped so much with our design goals.
              </p>
              <p>
                When my bucket list app flopped (over half the students still wrote grade goals), SDT explained it. The same lens then
                shaped every mechanic in the game.
              </p>
            </>
          }
        />
        <div className="mb-12">
          <ExpectedVsActual accent={c} />
        </div>

        {/* Motivation map: one row per need */}
        <div className="rounded-xl border border-gray-200 overflow-hidden">
          <div className="hidden md:grid grid-cols-[1fr_2fr_2fr] bg-gray-50 border-b border-gray-200 type-eyebrow text-gray-500">
            <div className="px-5 py-3">Need</div>
            <div className="px-5 py-3 border-l border-gray-200">Why our apps missed it</div>
            <div className="px-5 py-3 border-l border-gray-200" style={{ color: c }}>
              How the game meets it
            </div>
          </div>
          {MAP.map((m, i) => (
            <div key={m.need} className={`grid grid-cols-1 md:grid-cols-[1fr_2fr_2fr] ${i ? "border-t border-gray-200" : ""}`}>
              <div className="px-5 py-5">
                <p className="type-h3" style={{ color: c }}>
                  {m.need}
                </p>
                <p className="type-caption text-gray-500 italic">&ldquo;{m.feel}&rdquo;</p>
              </div>
              <div className="px-5 pb-4 md:py-5 md:border-l border-gray-200">
                <p className="md:hidden type-eyebrow text-gray-400 mb-1">Apps</p>
                <p className="type-small text-gray-500">{m.broke}</p>
              </div>
              <div className="px-5 pb-5 md:py-5 md:border-l border-gray-200" style={{ backgroundColor: `${TW.lime}1A` }}>
                <p className="md:hidden type-eyebrow mb-1 pt-3" style={{ color: c }}>
                  Game
                </p>
                <p className="type-small text-gray-800">{m.fix}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="game" tone="tint" accent={TW.lime}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
          <SectionHead
            eyebrow="The game"
            title="Terrible Workers: a magic circle with a job interview inside"
            intro={
              <>
                <p>
                  Games create a magic circle, a space where real-world rules (and grades) are off for a while. That distance was what our
                  apps were missing.
                </p>
                <p>
                  I prototyped the card game alone first, as proof we could make people skills fun without months of engineering.
                </p>
              </>
            }
          />
          <Pic a={IMG.magicCircle} />
        </div>
        <HowToPlay accent={c} />
      </Section>

      <Section id="hide">
        <SectionHead
          eyebrow="Getting past the stigma"
          title="“Educational games give the vibe of something my mom would force me to play”"
          intro={<p>So I used the Embedded Design Model to keep the learning out of sight, and tuned the cards so they felt fun but not childish.</p>}
        />
        <EmbeddedDesign accent={c} />
      </Section>

      <Section id="proof" tone="gray">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start mb-12">
          <div className="lg:col-span-2">
            <SectionHead
              eyebrow="Did motivation actually shift?"
              title="We measured attitude, not just enjoyment"
              intro={
                <p>
                  Long-term attitude change is harder to measure than usability. Using Sabrina Culyba&apos;s Transformational Framework,
                  we had students write personal goals before and after playing, without revealing the game&apos;s purpose.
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
      </Section>

      <Section id="scale">
        <SectionHead
          eyebrow="Beyond one game"
          title="10 heuristics so others can design for motivation too"
          intro={
            <p>
              We condensed six months of research into a design guide for educators and designers. The game sold 500+ copies in its first
              print run and won two awards, and I&apos;m now designing the digital version you played above.
            </p>
          }
        />
        <Heuristics accent={c} />
        <div className="mt-10">
          <Awards accent={c} />
        </div>
      </Section>

      <Learnings
        accent={c}
        title="What I'd bring to the next motivation problem"
        items={[
          { title: "Diagnose the need before the feature", body: "SDT turned “students don't care” into three specific gaps we could design for and test against." },
          { title: "Fun is a delivery mechanism", body: "The game works because students want to play it. The learning rides along. Lead with the lesson and you lose them." },
          { title: "Measure the shift, not the smiles", body: "A good playtest feels great. Before-and-after goals told us whether anything actually changed." },
        ]}
      />
      <ClosingCTA accent={c} title="Designing for motivation is my favorite problem" body="I'd love to bring social psychology and play into more products. Let's talk." />
    </Shell>
  )
}
