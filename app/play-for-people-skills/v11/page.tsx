"use client"

/**
 * V11 · The pivot, for learners: V2's chapter story (the flop, the pivot, the proof) told through V6's
 * learning-product lens (motivation as the product, the core loop with the practice under each step).
 */
import { FlaskConical, Repeat, LineChart, BookOpen } from "lucide-react"
import "@/app/animations.css"
import {
  C, SOFT, tint, HERO_BG, Shell, ProjectChip, QuickFacts, PrototypeFrame, Highlights, Section, SectionHead, Pic, IMG, QuoteFrom, QUOTES,
  ExpectedVsActual, Pitfalls, SdtGrid, EmbeddedDesign, GoalsBeforeAfter, Stat, Awards, Heuristics, ArtDirections, Learnings, ClosingCTA,
} from "@/components/pfps/kit"

const c = C

const JOURNEY = [
  { k: "The learner", v: "Teens who tune out anything like school", href: "#ch1" },
  { k: "The flop", v: "My bucket list app got grade goals", href: "#ch2" },
  { k: "The pivot", v: "Motivation first, so a game", href: "#ch3" },
  { k: "The loop", v: "Silly on top, practice underneath", href: "#ch4" },
  { k: "The proof", v: "2.15x people-skills goals", href: "#ch5" },
  { k: "The reach", v: "500+ copies, now going digital", href: "#ch6" },
]

const LOOP = [
  { step: "Draw a job", what: "The boss flips a job card: pilot, party planner, cat cafe manager.", practice: "Think about what a role actually needs from a person.", img: IMG.cardJob },
  { step: "Pick two cards", what: "Choose two skills and traits from your hand that fit the job.", practice: "Weigh your own strengths against the role.", img: IMG.cardStoryteller },
  { step: "Pitch out loud", what: "Sell yourself to the boss, in front of everyone.", practice: "Speak up and persuade, with nothing real at stake.", img: IMG.cardCoding },
  { step: "Get sabotaged", what: "A rival hands you a red card like “always looks bored”.", practice: "Recover from a setback on the spot, and laugh about it.", img: IMG.cardBored },
  { step: "Boss hires", what: "The boss picks whoever fits the job best.", practice: "Judge fit from the hiring side of the table.", img: IMG.handCards },
]

function Chapter({ n, title }: { n: number; title: string }) {
  return (
    <p className="font-mono text-xs font-semibold tracking-wider mb-3" style={{ color: c }}>
      CHAPTER {n} · {title.toUpperCase()}
    </p>
  )
}

export default function V11() {
  return (
    <Shell n={11} name="The pivot, for learners" accent={c}>
      <section style={{ background: HERO_BG }}>
        <div className="max-w-5xl mx-auto px-6 pt-24 pb-10 flex flex-col items-center text-center">
          <ProjectChip />
          <h1 className="type-h1 mb-6 fade-in">
            <span className="block">I built an app to get teens dreaming past school.</span>
            <span className="block mt-4 type-h2" style={{ color: c }}>
              They filled it with math tests. So I designed learning that doesn&apos;t feel like learning.
            </span>
          </h1>
          <p className="type-body text-gray-700 max-w-2xl mb-10 fade-in">
            Our CMU team set out to help South Fayette high schoolers care about people skills. My first idea flopped, and it taught us
            the real problem was motivation, not content. That led to Terrible Workers, a party game where you pitch yourself for
            ridiculous jobs. After one game, students set 2.15x more people-skills goals, and schools bought 500+ copies.
          </p>
          <QuickFacts />
        </div>
        <div id="demo" className="max-w-6xl mx-auto px-4 md:px-6 pb-16 scroll-mt-20">
          <PrototypeFrame accent={c} />
        </div>
      </section>

      {/* Journey strip: the whole story in one scan */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <p className="type-eyebrow text-gray-500 mb-6 text-center">The short version</p>
        <ol className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {JOURNEY.map((j, i) => (
            <li key={j.k}>
              <a
                href={j.href}
                className="block h-full rounded-xl border p-4 transition-shadow hover:shadow-md bg-white"
                style={{ borderColor: i === 1 ? c : "#E5E7EB", backgroundColor: i === 1 ? SOFT : undefined }}
              >
                <span className="font-mono text-[11px] text-gray-400">0{i + 1}</span>
                <span className="block type-h4 mt-1" style={i === 1 ? { color: c } : undefined}>
                  {j.k}
                </span>
                <span className="block type-caption text-gray-600 mt-1">{j.v}</span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      <Highlights
        accent={c}
        label="What this shows about how I design for learners"
        items={[
          { icon: FlaskConical, href: "#ch2", preview: IMG.bucketList, title: "I test my own ideas hardest", body: "The bucket list app was mine. Students filled it with grade goals, so I treated that as a finding, not a setback." },
          { icon: Repeat, href: "#ch4", preview: IMG.edTogether, cover: true, title: "A loop people want to repeat", body: "Short rounds, a little chaos, everyone talking. One student wanted to play it after Thanksgiving dinner." },
          { icon: LineChart, href: "#ch5", preview: IMG.goalsAfter, cover: true, title: "Learning, measured", body: "Students set 2.15x more people-skills goals after one game, without being told what it was for." },
          { icon: BookOpen, href: "#guide", preview: IMG.guideCover, cover: true, title: "Principles others can use", body: "We turned the research into 10 heuristics for designing learning games for teens." },
        ]}
      />

      <Section id="ch1" tone="gray">
        <Chapter n={1} title="The learner" />
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-center mb-10">
          <div className="lg:col-span-3">
            <SectionHead
              eyebrow="South Fayette School District"
              title={<>Teens weren&apos;t short on ability. They were short on <span style={{ color: c }}>a reason to care</span>.</>}
              intro={
                <>
                  <p>
                    The district wanted its high schoolers to get better at leadership, teamwork and critical thinking. In about 30
                    interviews and classroom observations, we found nobody had room for them. Teachers had too much on their plate,
                    and students only cared about what showed up on a report card.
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <QuoteFrom q={QUOTES.teacherAfterthought} accent={c} />
          <QuoteFrom q={QUOTES.studentGrades} accent={c} />
        </div>
      </Section>

      <Section id="ch2">
        <Chapter n={2} title="The flop" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start mb-10">
          <div className="lg:col-span-2">
            <SectionHead
              eyebrow="Bucket list app"
              title="I asked for life dreams and got math tests"
              intro={
                <p>
                  Personal goal setting kept coming up as a way to give students a sense of choice. So I prototyped a bucket list app,
                  one of our 22 early prototypes. The name was the trick: dream big, not “set goals”.
                </p>
              }
            />
          </div>
          <div className="max-w-[200px] mx-auto">
            <Pic a={IMG.bucketList} className="shadow-lg" />
          </div>
        </div>
        <ExpectedVsActual accent={c} />
        <div className="mt-12">
          <p className="type-h3 mb-6">It wasn&apos;t just my app. Every self-improvement idea we tested hit the same three walls:</p>
          <Pitfalls />
        </div>
      </Section>

      <Section id="ch3" tone="tint" accent={c}>
        <Chapter n={3} title="The pivot" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
          <SectionHead
            eyebrow="Motivation first, content second"
            title="The content was never the hard part. Getting teens to want to show up was."
            intro={
              <>
                <p>
                  I&apos;d proposed Self Determination Theory as our design lens, and it explained the flop. Our apps felt assigned,
                  high pressure and solo, so they missed all three needs that make people want to do something.
                </p>
                <p>
                  A game could meet every one, and it comes with a magic circle: for a while, the normal rules are off, and so is the
                  pressure of school. I never expected us to pivot to games, but every sign pointed there.
                </p>
              </>
            }
          />
          <Pic a={IMG.magicCircle} />
        </div>
        <SdtGrid accent={c} showMechanic={false} />
      </Section>

      <Section id="ch4">
        <Chapter n={4} title="The loop" />
        <SectionHead
          eyebrow="Terrible Workers"
          title={<>Every round is silly on top and <span style={{ color: c }}>practice underneath</span></>}
          intro={
            <p>
              I made the first version alone, on paper, to prove we could make people skills fun without months in Unity. Of the game
              concepts we tested, it&apos;s the one we went with. Here&apos;s a round, and what players are practicing while they laugh:
            </p>
          }
        />
        <ol className="relative grid grid-cols-1 md:grid-cols-5 gap-4">
          {LOOP.map((l, i) => (
            <li key={l.step} className="relative rounded-xl border border-gray-200 bg-white p-5 flex flex-col">
              <div className="h-28 flex items-center justify-center mb-4 rounded-lg" style={{ backgroundColor: tint(c, 6) }}>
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
        <div className="mt-16">
          <SectionHead
            eyebrow="Hiding the lesson"
            title="The game never says it's educational"
            intro={<p>Teens push back the moment they feel lectured. I used the Embedded Design Model to keep the learning inside the play.</p>}
          />
          <EmbeddedDesign accent={c} />
        </div>
      </Section>

      <Section id="ch5" tone="gray">
        <Chapter n={5} title="The proof" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start mb-12">
          <div className="lg:col-span-2">
            <SectionHead
              eyebrow="Did they learn?"
              title="Goal setting sank the bucket list. After the game, it told a different story."
              intro={
                <p>
                  Fun shows up in a playtest. A change in what students value doesn&apos;t, so I leaned on Sabrina Culyba&apos;s
                  Transformational Framework. Students wrote personal goals, played one game, and wrote them again, with no hint of what
                  the game was for. The goals that came back were about working with people, speaking up, and meeting new people.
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

      <Section id="ch6">
        <Chapter n={6} title="The reach" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <SectionHead
            eyebrow="From one classroom to schools across the US"
            title="We printed it, sold 500+ copies, and took it to Denmark"
            intro={
              <p>
                Schools and programs across the US (and even internationally!) bought the first print run, and it won first place at the
                12th International Educational Game Awards. To reach more players, I&apos;m designing a digital version for friends on a
                call. I explored four art directions before building Booklet, the one at the top of this page.
              </p>
            }
          />
          <Pic a={IMG.denmark} />
        </div>
        <div className="mt-10">
          <Awards accent={c} />
        </div>
        <div className="mt-12">
          <ArtDirections accent={c} />
        </div>
      </Section>

      <Section id="guide" tone="gray">
        <SectionHead
          eyebrow="Making it repeatable"
          title="10 heuristics so others don't have to flop first"
          intro={<p>We turned six months of research, including the flop, into a design guide for educators and designers. Tap a card to flip it.</p>}
        />
        <Heuristics accent={c} />
      </Section>

      <Learnings
        accent={c}
        title="What the flop taught me about designing for learners"
        items={[
          { title: "Motivation is the product", body: "The bucket list app had the right content and nobody wanted it. Diagnosing why, with SDT, mattered more than any feature." },
          { title: "Play first, explain later", body: "It became one of our heuristics because students resisted anything that looked educational up front." },
          { title: "Prove the change, not the fun", body: "A good playtest feels great. Measuring goals before and after told us whether anyone actually learned anything." },
        ]}
      />
      <ClosingCTA accent={c} title="Ask me about the other 21 prototypes" body="Happy to walk you through the whole messy path, including the ideas that didn't make it, and what I'd bring to a learning product." />
    </Shell>
  )
}
