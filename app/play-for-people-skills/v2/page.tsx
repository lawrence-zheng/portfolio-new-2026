"use client"

/** V2 · The pivot: the story is the failed first idea and what it taught us. Chapters + a journey strip. */
import { FlaskConical, Gamepad2, LineChart } from "lucide-react"
import "@/app/animations.css"
import {
  Shell, ProjectChip, QuickFacts, PrototypeFrame, Highlights, Section, SectionHead, Pic, IMG, TW, QuoteFrom, QUOTES,
  ExpectedVsActual, Pitfalls, SdtGrid, HowToPlay, EmbeddedDesign, GoalsBeforeAfter, Stat, Awards, Heuristics, Learnings, ClosingCTA,
} from "@/components/pfps/kit"

const c = TW.orangeText

const JOURNEY = [
  { k: "Research", v: "~30 interviews and observations", href: "#ch1" },
  { k: "22 prototypes", v: "Including my bucket list app", href: "#ch2" },
  { k: "The flop", v: "Over half still wrote grade goals", href: "#ch2" },
  { k: "The pivot", v: "Games put distance from school", href: "#ch3" },
  { k: "Terrible Workers", v: "A card game I prototyped solo", href: "#ch4" },
  { k: "Proof", v: "2.15x people-skills goals", href: "#ch5" },
]

function Chapter({ n, title }: { n: number; title: string }) {
  return (
    <p className="font-mono text-xs font-semibold tracking-wider mb-3" style={{ color: c }}>
      CHAPTER {n} · {title.toUpperCase()}
    </p>
  )
}

export default function V2() {
  return (
    <Shell n={2} name="The pivot" accent={c}>
      <section style={{ background: `linear-gradient(to bottom, #FDF1EA, white)` }}>
        <div className="max-w-5xl mx-auto px-6 pt-24 pb-10 flex flex-col items-center text-center">
          <ProjectChip />
          <h1 className="type-h1 mb-6 fade-in">
            <span className="block">I built an app to get teens dreaming past school.</span>
            <span className="block mt-4 type-h2" style={{ color: c }}>
              They filled it with math tests. So we built a game.
            </span>
          </h1>
          <p className="type-body text-gray-700 max-w-2xl mb-10 fade-in">
            Our CMU team set out to help South Fayette high schoolers care about people skills. I prototyped a bucket list app to get
            them dreaming past school, and they filled it with math tests. That failure pointed us to games, and to Terrible
            Workers, the card game I designed. It more than doubled the people-skills goals students set, and schools bought 500+ copies.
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
                className={`block h-full rounded-xl border p-4 transition-shadow hover:shadow-md ${i === 2 ? "bg-[#FDF1EA]" : "bg-white"}`}
                style={{ borderColor: i === 2 ? c : "#E5E7EB" }}
              >
                <span className="font-mono text-[11px] text-gray-400">0{i + 1}</span>
                <span className="block type-h4 mt-1" style={i === 2 ? { color: c } : undefined}>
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
        cols={3}
        label="What this shows about how I work"
        items={[
          { icon: FlaskConical, href: "#ch2", preview: IMG.bucketList, title: "I test my own ideas hardest", body: "The bucket list app was mine. Students filled it with grade goals, so I treated that as a finding, not a setback." },
          { icon: Gamepad2, href: "#ch3", preview: IMG.magicCircle, title: "I follow the evidence somewhere new", body: "Nobody planned on a game. The research kept pointing there, so I taught the team transformational game design." },
          { icon: LineChart, href: "#ch5", preview: IMG.goalsAfter, cover: true, title: "I check that it changed something", body: "Students set 2.15x more people-skills goals after playing, measured before and after with no hints." },
        ]}
      />

      <Section id="ch1" tone="gray">
        <Chapter n={1} title="The brief" />
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-center">
          <div className="lg:col-span-3">
            <SectionHead
              eyebrow="South Fayette School District"
              title="Help high schoolers get better at people skills"
              intro={
                <>
                  <p>
                    Leadership, teamwork, critical thinking. Everyone agreed they mattered. We ran about 30 interviews and classroom
                    observations, and found nobody had room for them: teachers had too much on their plate, and students only cared
                    about what showed up on a report card.
                  </p>
                  <p>
                    (We started out calling them “soft skills”, then switched to “people skills” after learning the old term has sexist
                    undertones.)
                  </p>
                </>
              }
            />
          </div>
          <div className="lg:col-span-2">
            <Pic a={IMG.sfResearch} />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <QuoteFrom q={QUOTES.teacherUnsure} accent={c} />
          <QuoteFrom q={QUOTES.studentWall} accent={c} />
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
                  Personal goal setting kept coming up as a way to give students a sense of choice and pride. So I prototyped a bucket
                  list app, one of our 22 early prototypes. The name was the trick: dream big, not “set goals”.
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

      <Section id="ch3" tone="tint" accent={TW.orange}>
        <Chapter n={3} title="The pivot" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
          <SectionHead
            eyebrow="Why games"
            title="We needed distance from school. Games come with it built in."
            intro={
              <>
                <p>
                  A game creates a magic circle: for a while, the normal rules are off, and so is the pressure. I never expected us to
                  pivot to games, but every sign pointed there.
                </p>
                <p>
                  I&apos;d already proposed Self Determination Theory as our guide, and it explained why. Games hit all three needs our apps
                  had missed.
                </p>
              </>
            }
          />
          <Pic a={IMG.magicCircle} />
        </div>
        <SdtGrid accent={c} showMechanic={false} />
      </Section>

      <Section id="ch4">
        <Chapter n={4} title="The game" />
        <SectionHead
          eyebrow="Terrible Workers"
          title="A game about getting hired for jobs you're wrong for"
          intro={
            <>
              <p>
                I made the first version alone, on paper, to prove we could make people skills fun without months in Unity. Of the game
                concepts we tested, it&apos;s the one we went with.
              </p>
              <p>
                It also had to beat a stigma. One student told us educational games feel “like something my mom would force me to play”.
                So I used the Embedded Design Model to keep the lesson out of sight.
              </p>
            </>
          }
        />
        <HowToPlay accent={c} />
        <div className="mt-12">
          <EmbeddedDesign accent={c} />
        </div>
      </Section>

      <Section id="ch5" tone="gray">
        <Chapter n={5} title="The proof" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start mb-12">
          <div className="lg:col-span-2">
            <SectionHead
              eyebrow="Before and after"
              title="Goal setting sank the bucket list. After the game, it told a different story."
              intro={
                <p>
                  We asked students to write personal goals, played one game, and asked again. We never told them what the game was
                  for. The goals that came back were about working with people, speaking up, and meeting new people.
                </p>
              }
            />
          </div>
          <Stat value="2.15x" label="socio-emotional goals after one game" accent={c} />
        </div>
        <GoalsBeforeAfter accent={c} />
      </Section>

      <Section id="ch6">
        <Chapter n={6} title="What happened next" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <SectionHead
            eyebrow="From capstone to business"
            title="We printed it, sold 500+ copies, and took it to Denmark"
            intro={
              <p>
                Schools and programs across the US (and even internationally!) bought the first print run. We also turned our research
                into a design guide with 10 heuristics, and I&apos;m now designing the digital version you played above.
              </p>
            }
          />
          <Pic a={IMG.denmark} />
        </div>
        <div className="mt-10">
          <Awards accent={c} />
        </div>
      </Section>

      <Section id="guide" tone="gray">
        <SectionHead
          eyebrow="What we learned, packaged"
          title="10 heuristics so others don't have to flop first"
          intro={<p>We turned six months of research, including the flop, into a design guide for educators and designers. Tap a card to flip it.</p>}
        />
        <Heuristics accent={c} />
      </Section>

      <Learnings
        accent={c}
        title="What the flop taught me"
        items={[
          { title: "A flop is a finding", body: "The bucket list app didn't work, and that told us something a success couldn't: anything that felt like school was dead on arrival." },
          { title: "Follow the signs somewhere you didn't plan", body: "I never expected us to make a game. Research and testing kept pointing there, so we went, and I taught the team what I knew about game design." },
          { title: "Decide how you'll measure change early", body: "Attitude change is harder to measure than usability. I leaned on Sabrina Culyba's Transformational Framework to decide what to collect before we needed it." },
        ]}
      />
      <ClosingCTA accent={c} title="Ask me about the other 21 prototypes" body="Happy to walk you through the whole messy path, including the ideas that didn't make it." />
    </Shell>
  )
}
