"use client"

/** V1 · Classic: the 3M case study structure, ported as closely as possible. */
import { Brain, FlaskConical, LineChart, Package } from "lucide-react"
import { useColorContext } from "@/context/color-context"
import "@/app/animations.css"
import {
  Shell, ProjectChip, QuickFacts, PrototypeFrame, Highlights, Section, SectionHead, Pic, IMG, QuoteFrom, QUOTES,
  ExpectedVsActual, Pitfalls, SdtGrid, HowToPlay, EmbeddedDesign, CardDecisions, GoalsBeforeAfter, Stat, Heuristics,
  Awards, ArtDirections, Learnings, DEFAULT_LEARNINGS, ClosingCTA,
} from "@/components/pfps/kit"

export default function V1() {
  const { primaryColor: c } = useColorContext()
  return (
    <Shell n={1} name="Classic" accent={c}>
      <section style={{ background: "linear-gradient(to bottom, #f0f9ff, white)" }}>
        <div className="max-w-5xl mx-auto px-6 pt-24 pb-10 flex flex-col items-center text-center">
          <ProjectChip />
          <h1 className="type-h1 mb-6 fade-in">
            <span className="block">Teens tuned out anything that felt like school.</span>
            <span className="block mt-4 type-h2" style={{ color: c }}>
              So I designed a game that doesn&apos;t.
            </span>
          </h1>
          <p className="type-body text-gray-700 max-w-2xl mb-10 fade-in">
            South Fayette School District asked our CMU team to help high schoolers build people skills like teamwork and
            leadership. Our first ideas felt like homework, and students treated them that way. So I pitched a card game where
            you get hired for ridiculous jobs. After one game, socio-emotional goal setting more than doubled.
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
          { icon: Brain, href: "#games", preview: IMG.sdtIdeation, cover: true, title: "Designing for motivation", body: "I brought in Self Determination Theory to steer ideas toward what makes people want to do something." },
          { icon: FlaskConical, href: "#pivot", preview: IMG.bucketList, title: "Letting the data kill my idea", body: "My bucket list app flopped in testing. Over half the students still wrote grade goals, so we pivoted." },
          { icon: LineChart, href: "#results", preview: IMG.goalsAfter, cover: true, title: "Measuring behavior change", body: "Students set 2.15x more people-skills goals after one game, without being told what it was for." },
          { icon: Package, href: "#launch", preview: IMG.productShot, title: "Shipping past the capstone", body: "500+ copies sold in the first print run, two awards, and a digital version in progress." },
        ]}
      />

      <Section id="problem" tone="gray">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-center">
          <div className="lg:col-span-3">
            <SectionHead
              eyebrow="The problem"
              title={<>People skills were <span style={{ color: c }}>an afterthought</span> in high school</>}
              intro={
                <>
                  <p>
                    South Fayette wanted its high schoolers to get better at leadership, teamwork and critical thinking. We ran about
                    30 interviews and classroom observations to see how that was going. (Before this project I never thought I&apos;d set
                    foot in a high school cafeteria again.)
                  </p>
                  <p>Teachers cared, but had no room for it. Students cared about grades.</p>
                </>
              }
            />
          </div>
          <div className="lg:col-span-2">
            <Pic a={IMG.sfResearch} className="shadow-sm" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <QuoteFrom q={QUOTES.teacherAfterthought} accent={c} />
          <QuoteFrom q={QUOTES.studentGrades} accent={c} />
        </div>
      </Section>

      <Section id="pivot">
        <SectionHead
          eyebrow="First attempt"
          title={<>My bucket list app got <span style={{ color: c }}>the same old schoolwork</span></>}
          intro={
            <p>
              To give students a sense of choice, I prototyped a bucket list app (one of our 22 early prototypes). Framing it as a bucket
              list instead of goal setting was supposed to get them dreaming past school. It didn&apos;t.
            </p>
          }
        />
        <ExpectedVsActual accent={c} />
        <div className="mt-12">
          <p className="type-h3 mb-6">Across our prototypes, the same three things kept going wrong:</p>
          <Pitfalls />
        </div>
      </Section>

      <Section id="games" tone="tint" accent={c}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
          <div>
            <SectionHead
              eyebrow="The pivot"
              title={<>Games can do what apps couldn&apos;t: <span style={{ color: c }}>put distance between teens and school</span></>}
              intro={
                <>
                  <p>
                    Games create a magic circle, a space where the normal rules are off for a while. That was the distance from school
                    life our earlier ideas were missing.
                  </p>
                  <p>
                    I&apos;d already proposed Self Determination Theory to guide our ideas. As the team&apos;s resident game nerd, I gave
                    everyone a crash course in transformational game design and mapped each need to what a game could do for it.
                  </p>
                </>
              }
            />
          </div>
          <Pic a={IMG.magicCircle} />
        </div>
        <SdtGrid accent={c} />
      </Section>

      <Section id="design">
        <SectionHead
          eyebrow="The game"
          title={<>Terrible Workers: <span style={{ color: c }}>pitch yourself for a job</span> you&apos;re hilariously wrong for</>}
          intro={
            <p>
              I built the first version alone, on paper, to show the team we could make something fun about people skills without months
              in Unity. It did well in playtests and became the game we went with.
            </p>
          }
        />
        <HowToPlay accent={c} />
        <div className="mt-16">
          <SectionHead
            eyebrow="Hiding the lesson"
            title="Students told us educational games feel like a chore. So the game never says it's one."
            intro={<p>I used the Embedded Design Model to work the learning into play instead of stating it outright.</p>}
          />
          <EmbeddedDesign accent={c} />
        </div>
        <div className="mt-16">
          <SectionHead eyebrow="Card design" title="Fun enough for teens, never childish" />
          <CardDecisions accent={c} />
        </div>
      </Section>

      <Section id="results" tone="gray">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start mb-12">
          <div className="lg:col-span-2">
            <SectionHead
              eyebrow="Did it work?"
              title={<>After one game, students set <span style={{ color: c }}>2.15x more people-skills goals</span></>}
              intro={
                <p>
                  Fun is easy to see in a playtest. Changed attitudes are not. Using Sabrina Culyba&apos;s Transformational Framework, we
                  asked students to write personal goals before and after playing, without telling them what the game was for.
                </p>
              }
            />
          </div>
          <Stat value="2.15x" label="socio-emotional goals after playing, compared with before" accent={c} />
        </div>
        <GoalsBeforeAfter accent={c} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
          <QuoteFrom q={QUOTES.studentThanksgiving} accent={c} />
          <QuoteFrom q={QUOTES.kelley} accent={c} />
        </div>
      </Section>

      <Section id="launch">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHead
              eyebrow="After the capstone"
              title={<>We kept going, and <span style={{ color: c }}>turned it into a business</span></>}
              intro={
                <>
                  <p>
                    We sold 500+ copies in the first print run to schools and programs across the US (and even internationally!). I traveled to
                    Denmark for the first time in my life to present it, and we came home with first place.
                  </p>
                  <p>
                    We also wrote a design guide with 10 heuristics, so educators and designers can make games like this without us.
                  </p>
                </>
              }
            />
          </div>
          <Pic a={IMG.productShot} />
        </div>
        <div className="mt-10">
          <Awards accent={c} />
        </div>
        <div className="mt-12">
          <Heuristics accent={c} compact />
        </div>
        <div className="mt-16">
          <SectionHead
            eyebrow="What's next"
            title="Taking it digital"
            intro={
              <p>
                The game is social by nature, so I&apos;m designing a digital version friends can play together on a call. I explored four
                art directions and picked Booklet, the one you played at the top of the page.
              </p>
            }
          />
          <ArtDirections accent={c} />
        </div>
      </Section>

      <Section narrow className="text-center">
        <QuoteFrom q={QUOTES.callison} accent={c} size="lg" />
      </Section>

      <Learnings accent={c} items={DEFAULT_LEARNINGS} />
      <ClosingCTA accent={c} />
    </Shell>
  )
}
