"use client"

/** V10 · In their words: the story is a conversation. Each beat opens with what a teacher, student or client said, then what I did about it. */
import type { ReactNode } from "react"
import Image from "next/image"
import "@/app/animations.css"
import {
  C, SOFT, LIGHT, DEEP, Shell, QuickFacts, PrototypeFrame, Section, SectionHead, Pic, IMG, TW, QUOTES, type Asset,
  ExpectedVsActual, SdtGrid, HowToPlay, EmbeddedDesign, CardDecisions, GoalsBeforeAfter, Stat, Awards, Heuristics, ArtDirections, Learnings, DEFAULT_LEARNINGS, ClosingCTA,
} from "@/components/pfps/kit"

const c = C

/** One beat of the conversation: their words on the left, my response on the right. */
function Beat({
  id,
  n,
  quote,
  who,
  portrait,
  heading,
  children,
  tone = "white",
}: {
  id: string
  n: number
  quote: string
  who: string
  portrait?: Asset
  heading: ReactNode
  children: ReactNode
  tone?: "white" | "gray" | "cream"
}) {
  return (
    <Section id={id} tone={tone}>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 mb-10">
        <div className="lg:col-span-2">
          <p className="font-mono text-xs font-semibold mb-4" style={{ color: c }}>
            0{n} · THEY SAID
          </p>
          <blockquote className="type-h2 text-gray-900 mb-5">&ldquo;{quote}&rdquo;</blockquote>
          <div className="flex items-center gap-3 type-caption text-gray-500">
            {portrait && <Image src={portrait.src} alt="" width={40} height={40} className="w-10 h-10 rounded-full border border-gray-200 bg-white" />}
            {who}
          </div>
        </div>
        <div className="lg:col-span-3 lg:border-l lg:pl-10 border-gray-200">
          <p className="font-mono text-xs font-semibold mb-4 text-gray-400">SO I…</p>
          <h2 className="type-h3 mb-4">{heading}</h2>
          <div className="type-body text-gray-600 space-y-4">{children}</div>
        </div>
      </div>
    </Section>
  )
}

export default function V10() {
  return (
    <Shell n={10} name="In their words" accent={c}>
      <div className="pt-16 px-2 md:px-4">
      <section className="text-white rounded-3xl" style={{ backgroundColor: DEEP }}>
        <div className="max-w-5xl mx-auto px-6 pt-14 pb-12 flex flex-col items-center text-center">
          <p className="type-eyebrow text-white/50 mb-6">A high schooler, when we asked about educational games</p>
          <h1 className="type-h1 mb-6 fade-in">
            &ldquo;They give the vibe of something my mom would force me to play.&rdquo;
          </h1>
          <p className="type-h2 mb-8 fade-in" style={{ color: LIGHT }}>
            So I designed one that doesn&apos;t feel like that.
          </p>
          <p className="type-body text-white/75 max-w-2xl mb-10 fade-in">
            Terrible Workers is a card game about pitching yourself for jobs you&apos;re wrong for. I designed it with my CMU team for South
            Fayette School District to get students thinking about people skills. After one game, the socio-emotional goals they set more
            than doubled.
          </p>
          <QuickFacts dark />
        </div>
        <div id="demo" className="max-w-6xl mx-auto px-4 md:px-6 pb-20 scroll-mt-20">
          <PrototypeFrame accent={c} dark />
        </div>
      </section>
      </div>

      {/* Conversation index: the beats as a scannable list */}
      <section className="max-w-6xl mx-auto px-6 py-14">
        <p className="type-eyebrow text-gray-500 mb-6 text-center">The conversation that shaped the game</p>
        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            ["#b1", "A teacher", "“an afterthought”", "Why people skills got squeezed out"],
            ["#b2", "A student", "“Anything that doesn't impact my grades doesn't matter”", "Why my first idea failed"],
            ["#b3", "A student", "“something my mom would force me to play”", "How the game hides its lesson"],
            ["#b4", "A student", "“I would love to play it after Thanksgiving dinner!”", "What changed after one game"],
          ].map(([href, who, q, what]) => (
            <li key={href}>
              <a href={href} className="block h-full rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
                <p className="type-caption text-gray-500 mb-2">{who}</p>
                <p className="type-h4 mb-3">{q}</p>
                <p className="type-caption font-medium" style={{ color: c }}>
                  {what} ↓
                </p>
              </a>
            </li>
          ))}
        </ol>
      </section>

      <Beat
        id="b1"
        n={1}
        tone="gray"
        quote={QUOTES.teacherAfterthought.text}
        who={QUOTES.teacherAfterthought.who}
        portrait={QUOTES.teacherAfterthought.portrait}
        heading="…went to the cafeteria to find out why"
      >
        <p>
          South Fayette asked our team of five CMU grad students to help its high schoolers build people skills. I led design and project
          management. We ran about 30 interviews and classroom observations, and set out an anonymous box so students could tell us how
          they really felt about school.
        </p>
        <p>(I never thought I&apos;d set foot in a high school cafeteria again.) Teachers cared, but had no room. Students cared about grades.</p>
      </Beat>
      <div className="max-w-6xl mx-auto px-6 -mt-6 mb-6">
        <Pic a={IMG.sfResearch} className="max-h-[420px] object-cover" />
      </div>

      <Beat
        id="b2"
        n={2}
        quote={QUOTES.studentGrades.text}
        who={QUOTES.studentGrades.who}
        portrait={QUOTES.studentGrades.portrait}
        heading="…built a bucket list app to get them dreaming past school. It didn't work."
      >
        <p>
          It was one of our 22 early prototypes. Over half the students still wrote academic goals. Even the school counselor told us she
          struggled to get students to open up about life goals.
        </p>
        <p>
          I&apos;d proposed Self Determination Theory as our lens, and it explained the miss: our apps felt like homework, felt high pressure, and were
          easy to mock. A game can be fun, low stakes and social instead. So we pivoted.
        </p>
      </Beat>
      <div className="max-w-6xl mx-auto px-6 pb-16 space-y-10">
        <ExpectedVsActual accent={c} />
        <SdtGrid accent={c} />
      </div>

      <Beat
        id="b3"
        n={3}
        tone="cream"
        quote={QUOTES.studentMom.text}
        who={QUOTES.studentMom.who}
        portrait={QUOTES.studentMom.portrait}
        heading="…designed a game that never admits it's educational"
      >
        <p>
          I prototyped Terrible Workers alone, on paper, to show the team we could make people skills fun without months in Unity. You
          pitch yourself for a job with the cards you&apos;re dealt, while rivals sabotage you.
        </p>
        <p>
          I used the Embedded Design Model to keep the learning out of sight. We swapped a comic-book font for a plain one when teens said
          it felt childish.
        </p>
      </Beat>
      <div className="w-full pb-16" style={{ backgroundColor: SOFT }}>
        <div className="max-w-6xl mx-auto px-6 space-y-12">
          <HowToPlay accent={c} />
          <EmbeddedDesign accent={c} />
        </div>
      </div>

      <Beat
        id="b4"
        n={4}
        quote={QUOTES.studentThanksgiving.text}
        who={QUOTES.studentThanksgiving.who}
        portrait={QUOTES.studentThanksgiving.portrait}
        heading="…checked whether it changed anything beyond the fun"
      >
        <p>
          Using Sabrina Culyba&apos;s Transformational Framework, we asked students for personal goals before and after one game, without
          saying what it was for. Their goals shifted from grades toward working with others and speaking up.
        </p>
      </Beat>
      <div className="max-w-6xl mx-auto px-6 pb-16">
        <div className="mb-10">
          <Stat value="2.15x" label="socio-emotional goals after one game" accent={c} />
        </div>
        <GoalsBeforeAfter accent={c} />
      </div>

      <Section tone="gray">
        <SectionHead
          eyebrow="And then the grown-ups weighed in"
          title="Our client, a veteran game designer, and two award juries"
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-10">
          {[QUOTES.callison, QUOTES.kelley].map((q) => (
            <figure key={q.who} className="rounded-xl border border-gray-200 bg-white p-6 flex flex-col">
              <blockquote className="type-h3 text-gray-900 mb-5">&ldquo;{q.text}&rdquo;</blockquote>
              <figcaption className="mt-auto flex items-center gap-3 type-caption text-gray-500">
                <Image src={q.portrait.src} alt="" width={40} height={40} className="w-10 h-10 rounded-full object-cover" />
                {q.who}
              </figcaption>
            </figure>
          ))}
        </div>
        <Awards accent={c} />
      </Section>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-10">
          <SectionHead
            eyebrow="What we did with it"
            title="500+ copies, a design guide, and a digital version"
            intro={
              <p>
                Schools and programs across the US (and even internationally!) bought the first print run. We turned our research into 10
                design heuristics for educators. And I&apos;m designing the digital version you played at the top, built for friends on a
                call.
              </p>
            }
          />
          <Pic a={IMG.productShot} />
        </div>
        <Heuristics accent={c} />
        <div className="mt-10">
          <ArtDirections accent={c} />
        </div>
      </Section>

      <Learnings accent={c} items={DEFAULT_LEARNINGS} />
      <ClosingCTA accent={c} dark title="I'd love to hear what you'd say" body="About the game, the case study, or a product you think could use more play. Reach out :)" />
    </Shell>
  )
}
