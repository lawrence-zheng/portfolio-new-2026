"use client"

/** V4 · Zero to one: told as a product that shipped and is still growing, from capstone to business to digital. */
import { Rocket, Package, Trophy, MonitorSmartphone } from "lucide-react"
import Image from "next/image"
import "@/app/animations.css"
import {
  C, LIGHT, DEEP, tint, Shell, ProjectChip, PrototypeFrame, Highlights, Section, SectionHead, Pic, IMG, TW, QuoteFrom, QUOTES,
  Pitfalls, HowToPlay, CardDecisions, GoalsBeforeAfter, Awards, Heuristics, ArtDirections, Learnings, ClosingCTA,
} from "@/components/pfps/kit"

const c = C

const NUMBERS = [
  { v: "22", l: "early prototypes before we pivoted to games" },
  { v: "2.15x", l: "more people-skills goals after one game" },
  { v: "500+", l: "copies sold in the first print run" },
  { v: "2", l: "awards, including 1st place in Denmark" },
]

export default function V4() {
  return (
    <Shell n={4} name="Zero to one" accent={c}>
      <div className="pt-16 px-2 md:px-4">
      <section className="text-white rounded-3xl" style={{ backgroundColor: DEEP }}>
        <div className="max-w-5xl mx-auto px-6 pt-14 pb-12 flex flex-col items-center text-center">
          <ProjectChip>Founder · Terrible Workers · 2023 to now</ProjectChip>
          <h1 className="type-h1 mb-6 fade-in">
            <span className="block">A grad school project</span>
            <span className="block">that schools bought.</span>
          </h1>
          <p className="type-body text-white/75 max-w-2xl mb-12 fade-in">
            Terrible Workers started as our CMU capstone for South Fayette School District: help teens care about people skills. I
            designed the card game that worked, then kept going after graduation. We&apos;ve sold it to schools across the US, won two
            awards, and I&apos;m now designing the digital version. You can play it right below.
          </p>
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-px w-full max-w-4xl rounded-xl overflow-hidden bg-white/10 fade-in">
            {NUMBERS.map((n) => (
              <div key={n.l} className="px-5 py-5 text-left" style={{ backgroundColor: DEEP }}>
                <dt className="font-serif text-4xl leading-none mb-2" style={{ color: LIGHT }}>
                  {n.v}
                </dt>
                <dd className="type-caption text-white/65">{n.l}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div id="demo" className="max-w-6xl mx-auto px-4 md:px-6 pb-20 scroll-mt-20">
          <PrototypeFrame accent={c} dark />
        </div>
      </section>
      </div>

      <div className="pt-16" />
      <Highlights
        accent={c}
        label="What I owned"
        items={[
          { icon: Rocket, href: "#origin", preview: IMG.paperPrototype, title: "The 0 to 1 bet", body: "I prototyped the game alone, on paper, to prove a fun people-skills game didn't need months of engineering." },
          { icon: Package, href: "#product", preview: IMG.cardsExport, title: "The physical product", body: "Cards, packaging, color and type, tuned with teen playtesters until it felt fun but not childish." },
          { icon: Trophy, href: "#market", preview: IMG.denmark, title: "Taking it to market", body: "500+ copies sold, a design guide for educators, and first place at an international games award." },
          { icon: MonitorSmartphone, href: "#digital", preview: IMG.protoBooklet, title: "What's next: digital", body: "Four art directions explored for a version friends can play on a call. Booklet won." },
        ]}
      />

      <Section id="origin" tone="gray">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <SectionHead
            eyebrow="Where it started"
            title={<>The client wanted better people skills. Students wanted <span style={{ color: c }}>anything but more school</span>.</>}
            intro={
              <>
                <p>
                  I was lead product designer and project manager on a team of five CMU grad students. After about 30 interviews and
                  classroom observations, the real problem was motivation: teens only cared about what affected their grades.
                </p>
                <p>
                  We built 22 early prototypes. My bucket list app was one of them, and over half the students still filled it with
                  academic goals. Every self-improvement idea hit the same walls.
                </p>
              </>
            }
          />
          <div className="grid grid-cols-2 gap-4">
            <Pic a={IMG.bucketList} className="shadow-md" />
            <div className="flex flex-col gap-4">
              <Pic a={IMG.affinity} />
              <Pic a={IMG.roadmap} />
            </div>
          </div>
        </div>
        <div className="mt-10">
          <Pitfalls />
        </div>
        <p className="type-h3 mt-12 max-w-3xl">
          Games fix all three: you play because it&apos;s fun, failing is free, and you&apos;re with friends. So I gave the team a crash course
          in transformational game design and pitched{" "}
          <span style={{ color: c }}>a card game where you get hired for jobs you&apos;re terrible at</span>.
        </p>
      </Section>

      <Section id="product">
        <SectionHead
          eyebrow="The product"
          title="From paper scraps to a boxed game"
          intro={
            <p>
              My first prototype was hand-written cards. Through rounds of playtesting with students we settled the rules, then designed the
              cards and the box for print.
            </p>
          }
        />
        <HowToPlay accent={c} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 items-center">
          <figure>
            <Pic a={IMG.paperPrototype} />
            <figcaption className="type-caption text-gray-500 mt-2">First paper prototype</figcaption>
          </figure>
          <figure>
            <Pic a={IMG.cardsExport} />
            <figcaption className="type-caption text-gray-500 mt-2">Final card system: job, skill, trait, sabotage</figcaption>
          </figure>
          <figure>
            <Pic a={IMG.boxDieline} />
            <figcaption className="type-caption text-gray-500 mt-2">Box dieline for print</figcaption>
          </figure>
        </div>
        <div className="mt-12">
          <CardDecisions accent={c} />
        </div>
      </Section>

      <Section id="proof" tone="gray">
        <SectionHead
          eyebrow="Proof it works"
          title={<>After one game, socio-emotional goal setting <span style={{ color: c }}>more than doubled</span></>}
          intro={
            <p>
              We asked students for personal goals before and after playing, without saying what the game was for. Before: college and
              grades. After: working with others, speaking up, meeting new people.
            </p>
          }
        />
        <GoalsBeforeAfter accent={c} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
          <QuoteFrom q={QUOTES.studentThanksgiving} accent={c} />
          <QuoteFrom q={QUOTES.kelley} accent={c} />
        </div>
      </Section>

      <Section id="market">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <SectionHead
            eyebrow="Going to market"
            title="We kept going after graduation"
            intro={
              <>
                <p>
                  We turned the capstone into a business. Schools and educational programs across the US (and even internationally!)
                  bought the first print run of 500+ copies.
                </p>
                <p>
                  I flew to Denmark for the first time in my life to present it at ECGBL, and we won first place for non-digital games.
                  We also published a design guide with 10 heuristics for educators and designers.
                </p>
              </>
            }
          />
          <Pic a={IMG.productShot} />
        </div>
        <div className="mt-10">
          <Awards accent={c} />
        </div>
        <div className="mt-10">
          <Heuristics accent={c} />
        </div>
      </Section>

      <Section id="digital" tone="tint" accent={c}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
          <SectionHead
            eyebrow="Now"
            title="Taking a table game online"
            intro={
              <p>
                Terrible Workers is social at its core, so the digital version is built for friends on a call, not solo play. My first
                concept was a Discord Activity. This year I explored four art directions and built the Booklet one into the playable
                prototype at the top of the page.
              </p>
            }
          />
          <Pic a={IMG.discordUi} />
        </div>
        <ArtDirections accent={c} />
      </Section>

      <Learnings
        accent={c}
        title="What running it as a product taught me"
        items={[
          { title: "Prototype cheaply to win the argument", body: "A stack of paper cards convinced my team faster than any slide could have." },
          { title: "Shipping is a design problem too", body: "A capstone ends at the final presentation. A product needs a box, a print run and people who want it, so I kept designing after the grade was in." },
          { title: "Scale the thinking, not just the product", body: "The design guide lets educators build their own games. That reaches further than one box." },
        ]}
      />
      <ClosingCTA accent={c} dark title="I like building things that ship" body="Ask me about taking a capstone to print, or why the digital version is built for friends on a call." />
    </Shell>
  )
}
