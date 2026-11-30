"use client"

/**
 * V6 · Learning by playing: framed for consumer learning products. The core of the page is the play loop
 * and how each step turns a silly moment into people-skills practice, plus the evidence it worked.
 */
import { Repeat, EyeOff, LineChart, BookOpen } from "lucide-react"
import "@/app/animations.css"
import {
  Shell, ProjectChip, QuickFacts, PrototypeFrame, Highlights, Section, SectionHead, Pic, IMG, TW, QuoteFrom, QUOTES,
  ExpectedVsActual, Pitfalls, SdtGrid, EmbeddedDesign, GoalsBeforeAfter, Stat, Heuristics, Awards, ArtDirections, Learnings, ClosingCTA,
} from "@/components/pfps/kit"

const c = "#3F7A23"

const LOOP = [
  { step: "Draw a job", what: "The boss flips a job card: pilot, party planner, cat cafe manager.", practice: "Think about what a role actually needs from a person.", img: IMG.cardJob },
  { step: "Pick two cards", what: "Choose two cards from your hand, skills and traits, that fit the job.", practice: "Weigh your own strengths against the role.", img: IMG.cardStoryteller },
  { step: "Pitch out loud", what: "Sell yourself to the boss, in front of everyone.", practice: "Speak up and persuade, with zero real stakes.", img: IMG.cardCoding },
  { step: "Get sabotaged", what: "A rival hands you a red card like “always looks bored”.", practice: "Recover from a setback on the spot, and laugh about it.", img: IMG.cardBored },
  { step: "Boss hires", what: "The boss picks whoever fits the job best.", practice: "Judge fit from the hiring side of the table.", img: IMG.handCards },
]

export default function V6() {
  return (
    <Shell n={6} name="Learning by playing" accent={c}>
      <section style={{ background: "linear-gradient(to bottom, #EEF6E6, white)" }}>
        <div className="max-w-5xl mx-auto px-6 pt-24 pb-10 flex flex-col items-center text-center">
          <ProjectChip />
          <h1 className="type-h1 mb-6 fade-in">
            <span className="block">Learning that doesn&apos;t feel like learning.</span>
            <span className="block mt-4 type-h2" style={{ color: c }}>
              For the toughest audience there is: teenagers.
            </span>
          </h1>
          <p className="type-body text-gray-700 max-w-2xl mb-10 fade-in">
            High schoolers ignore anything that smells like school. I designed Terrible Workers, a party game where you pitch yourself for
            ridiculous jobs, so they&apos;d practice people skills without noticing. After one game, the socio-emotional goals they set
            more than doubled.
          </p>
          <QuickFacts />
        </div>
        <div id="demo" className="max-w-6xl mx-auto px-4 md:px-6 pb-20 scroll-mt-20">
          <PrototypeFrame accent={c} />
        </div>
      </section>

      <Highlights
        accent={c}
        items={[
          { icon: Repeat, href: "#loop", preview: IMG.edTogether, cover: true, title: "A loop people want to repeat", body: "Short rounds, a little chaos, and everyone talking at once. One student wanted to play it after Thanksgiving dinner." },
          { icon: EyeOff, href: "#disguise", preview: IMG.edObfuscating, title: "Lesson in disguise", body: "The Embedded Design Model kept the learning inside the play, where teens don't resist it." },
          { icon: LineChart, href: "#proof", preview: IMG.goalsAfter, cover: true, title: "Measured, not assumed", body: "Before-and-after goals showed a 2.15x jump in people-skills goals after one game." },
          { icon: BookOpen, href: "#guide", preview: IMG.guideCover, cover: true, title: "Principles others can use", body: "10 heuristics for designing learning games for teens, in a guide for educators and designers." },
        ]}
      />

      <Section id="learner" tone="gray">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-center mb-10">
          <div className="lg:col-span-3">
            <SectionHead
              eyebrow="The learner"
              title={<>Teens weren&apos;t short on ability. They were short on <span style={{ color: c }}>motivation</span>.</>}
              intro={
                <>
                  <p>
                    South Fayette School District asked our CMU team to help its high schoolers build people skills. In about 30
                    interviews and classroom observations, students told us plainly: if it doesn&apos;t affect my grade, it doesn&apos;t
                    matter.
                  </p>
                  <p>Then they told us what they thought of educational games.</p>
                </>
              }
            />
          </div>
          <div className="lg:col-span-2">
            <QuoteFrom q={QUOTES.studentMom} accent={c} size="lg" />
          </div>
        </div>
        <ExpectedVsActual accent={c} />
        <div className="mt-10">
          <Pitfalls />
        </div>
      </Section>

      <Section id="why">
        <SectionHead
          eyebrow="Why a game"
          title="Motivation first, content second"
          intro={
            <p>
              I proposed Self Determination Theory as our design lens. Our self-improvement apps (22 early prototypes, including my bucket
              list app) failed all three of its needs. A social game could meet every one, and it comes with a magic circle that keeps
              school at a distance.
            </p>
          }
        />
        <SdtGrid accent={c} showMechanic={false} />
      </Section>

      {/* The loop: what happens each round, and the people skill underneath it */}
      <Section id="loop" tone="tint" accent={c}>
        <SectionHead
          eyebrow="The core loop"
          title={<>Every round is silly on top and <span style={{ color: c }}>practice underneath</span></>}
          intro={<p>I prototyped the first version alone, on paper. Here&apos;s a round, and what players are actually doing while they laugh:</p>}
        />
        <ol className="relative grid grid-cols-1 md:grid-cols-5 gap-4">
          {LOOP.map((l, i) => (
            <li key={l.step} className="relative rounded-xl border border-gray-200 bg-white p-5 flex flex-col">
              <div className="h-28 flex items-center justify-center mb-4 rounded-lg" style={{ backgroundColor: `${c}10` }}>
                <img src={l.img.src} alt={l.img.alt} className="h-24 w-auto rounded-md shadow-md -rotate-3" />
              </div>
              <p className="font-mono text-xs font-semibold mb-1" style={{ color: c }}>
                {i + 1} · {l.step}
              </p>
              <p className="type-small text-gray-700 mb-3">{l.what}</p>
              <p className="type-small border-t border-gray-100 pt-3 mt-auto">
                <span className="font-semibold" style={{ color: c }}>
                  Practice:{" "}
                </span>
                <span className="text-gray-600">{l.practice}</span>
              </p>
              {i < LOOP.length - 1 && (
                <span aria-hidden className="hidden md:block absolute -right-3 top-14 z-10 text-gray-300 text-lg">
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
        <p className="type-caption text-gray-500 mt-4 text-center">↻ Then a new job card, and the next round starts.</p>
      </Section>

      <Section id="disguise">
        <SectionHead
          eyebrow="Hiding the lesson"
          title="Three tactics from the Embedded Design Model"
          intro={<p>Teens push back the moment they feel lectured. So the game never states its point; it lets players find it.</p>}
        />
        <EmbeddedDesign accent={c} />
      </Section>

      <Section id="proof" tone="gray">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start mb-12">
          <div className="lg:col-span-2">
            <SectionHead
              eyebrow="Did they learn?"
              title="We checked whether attitudes moved, not just whether they had fun"
              intro={
                <p>
                  Fun shows up in a playtest. A change in what students value doesn&apos;t, so I leaned on Sabrina Culyba&apos;s
                  Transformational Framework. Students wrote personal goals before and after one game, with no hint of what it was for.
                </p>
              }
            />
          </div>
          <Stat value="2.15x" label="socio-emotional goals after one game" accent={c} />
        </div>
        <GoalsBeforeAfter accent={c} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
          <QuoteFrom q={QUOTES.studentThanksgiving} accent={c} />
          <QuoteFrom q={QUOTES.kelley} accent={c} />
        </div>
      </Section>

      <Section id="guide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-10">
          <SectionHead
            eyebrow="Making it repeatable"
            title="10 heuristics for designing learning games for teens"
            intro={
              <p>
                We condensed over six months of research into a design guide, so educators and designers can build the next game without
                us. Our client called the heuristics an extra layer that created meaningful change.
              </p>
            }
          />
          <Pic a={IMG.guideSpread} />
        </div>
        <Heuristics accent={c} />
      </Section>

      <Section id="next" tone="tint" accent={TW.lime}>
        <SectionHead
          eyebrow="Reach"
          title="From one classroom to schools across the US, and now online"
          intro={
            <p>
              We sold 500+ copies in the first print run and won first place at the 12th International Educational Game Awards in Denmark.
              To reach more players, I&apos;m designing a digital version for friends on a call. I explored four art directions before
              building Booklet, the one at the top of this page.
            </p>
          }
        />
        <Awards accent={c} />
        <div className="mt-10">
          <ArtDirections accent={c} />
        </div>
      </Section>

      <Learnings
        accent={c}
        title="What I learned about designing for learners"
        items={[
          { title: "Motivation is the product", body: "The content was never the hard part. Getting a teenager to want to show up was." },
          { title: "Play first, explain later", body: "It became one of our heuristics because students resisted anything that looked educational up front." },
          { title: "Prove the change", body: "Fun is necessary, not sufficient. Measuring goals before and after kept us honest about whether anyone learned anything." },
        ]}
      />
      <ClosingCTA accent={c} title="I want to make learning this fun at scale" body="I'd love to bring social psychology and play to a product millions of people open every day. Let's talk." />
    </Shell>
  )
}
