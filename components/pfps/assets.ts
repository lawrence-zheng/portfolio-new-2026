/**
 * Image assets for the Play For People Skills case study variations.
 * Everything here comes from Lawrence's own 2023-24 portfolio (Webflow archive) or from screenshots
 * of his 2026 Terrible Workers digital prototype. Sizes are the files' real pixel sizes.
 */
export type Asset = { src: string; w: number; h: number; alt: string }

const a = (file: string, w: number, h: number, alt: string): Asset => ({ src: `/pfps/${file}`, w, h, alt })

export const IMG = {
  sfResearch: a("sf-research.webp", 1276, 892, "High schoolers at South Fayette filling in a research board in the cafeteria"),
  sfResearchSetup: a("sf-research-setup.webp", 512, 412, "Research boards set up in the school cafeteria"),
  bucketList: a("bucket-list.webp", 426, 720, "Bucket List app prototype start screen"),
  bucketListFlow: a("bucket-list-flow.webp", 1800, 603, "Bucket List app prototype flow, five screens"),
  lionbot: a("lionbot.webp", 1800, 1407, "LionBot chat prototype: a student asks how to get better at school"),
  magicCircle: a("magic-circle.webp", 858, 538, "Real world (grade-focused mindset) to game world (the magic circle) diagram"),
  handCards: a("hand-cards.webp", 1076, 877, "A hand holding Terrible Workers cards next to the box"),
  cardStoryteller: a("card-storyteller.webp", 309, 425, "Trait card: Is a captivating storyteller"),
  cardCoding: a("card-coding.webp", 658, 912, "Skill card: Has been coding since they were a baby"),
  cardBored: a("card-bored.webp", 658, 912, "Sabotage card: Always looks bored and uninterested"),
  cardFarting: a("card-farting.webp", 658, 912, "Sabotage card: Likes to make fake farting noises"),
  cardWild: a("card-wild.webp", 658, 912, "Wild card: create your own"),
  cardJob: a("card-job.webp", 247, 359, "Job card: Mattress Tester"),
  playtestCafeteria: a("playtest-cafeteria.webp", 944, 526, "Teachers and staff playtesting at a long table"),
  edTogether: a("ed-together.webp", 1000, 1000, "Students playing cards together around a cafeteria table"),
  edSubversive: a("ed-subversive.webp", 1000, 1000, "Sabotage and Trait cards fanned out with a smirking emoji"),
  edIntermixing: a("ed-intermixing.webp", 1000, 1000, "Intermixing: a silly card and a people-skills card side by side"),
  edObfuscating: a("ed-obfuscating.webp", 1000, 1000, "Obfuscating: 'educational' crossed out above 'fun'"),
  edDistancing: a("ed-distancing.webp", 1000, 1000, "Distancing: a Cat Cafe Manager job card"),
  guideCover: a("guide-cover.webp", 1680, 1118, "Play For People Skills design guide, printed cover and pages"),
  guideSpread: a("guide-spread.webp", 1690, 1120, "Design guide spread: create distance from everyday life"),
  teamPresentation: a("team-presentation.webp", 1680, 1118, "The five-person team presenting Play For People Skills"),
  callison: a("callison.webp", 751, 751, "Matthew Callison, Director of Innovation at South Fayette School District"),
  clientMeeting: a("client-meeting.webp", 1400, 1050, "Working session with the South Fayette client"),
  roadmap: a("roadmap.webp", 1288, 844, "Team roadmap with sprints for research and design"),
  affinity: a("affinity.webp", 1264, 844, "Team affinity mapping research notes on a wall"),
  whiteboard: a("whiteboard.webp", 1800, 865, "Transformational game design whiteboard"),
  paperPrototype: a("paper-prototype.webp", 566, 470, "First paper prototype of Terrible Workers on a table"),
  playtestTable: a("playtest-table.webp", 1053, 594, "High schoolers playtesting Terrible Workers around a table"),
  kelley: a("kelley.webp", 250, 240, "Heather Kelley, game designer"),
  productShot: a("product-shot.webp", 1800, 1606, "Terrible Workers box and printed cards"),
  guideSite: a("guide-site.webp", 1800, 1125, "Design guide website on a laptop"),
  sketchNotes: a("sketch-notes.webp", 1678, 1084, "Sketch notes from research synthesis"),
  sdtIdeation: a("sdt-ideation.webp", 1800, 756, "Ideation board organized by autonomy, competence and relatedness"),
  boxDieline: a("box-dieline.webp", 917, 815, "Terrible Workers box dieline"),
  cardsExport: a("cards-export.webp", 1227, 865, "Final card designs: sabotage, trait, skill and job cards"),
  iterColor: a("iter-color.webp", 392, 370, "Card color palette"),
  iterType: a("iter-type.webp", 392, 370, "Card typography sample"),
  iterAccess: a("iter-access.webp", 392, 370, "Card back patterns that differ by shape, not only color"),
  playtestGroup: a("playtest-group.webp", 1000, 556, "Students playtesting at school"),
  goalsBefore: a("goals-before.webp", 1362, 802, "Goals students wrote before playing: mostly academic"),
  goalsAfter: a("goals-after.webp", 1422, 796, "Goals students wrote after playing: many more socio-emotional goals"),
  discordUi: a("discord-ui.webp", 718, 485, "Early UI concept for Terrible Workers as a Discord Activity"),
  denmark: a("denmark.webp", 718, 485, "Presenting Terrible Workers at the ECGBL conference in Denmark"),
  awardBronze: a("award-bronze.png", 76, 68, "Pixel art bronze medal"),
  awardGold: a("award-gold.png", 76, 68, "Pixel art gold medal"),
  portraitTeacher: a("portrait-teacher.png", 250, 250, "Sketch portrait of a teacher"),
  portraitStudent1: a("portrait-student1.png", 250, 250, "Sketch portrait of a student"),
  portraitStudent3: a("portrait-student3.png", 250, 250, "Sketch portrait of a student in a cap"),
  protoBooklet: a("proto-booklet.webp", 1600, 1000, "Terrible Workers digital prototype: picking two cards to pitch yourself as a pilot"),
  protoSabotage: a("proto-booklet-sabotage.webp", 1280, 800, "Terrible Workers digital prototype: the sabotage step, giving a red card to another player"),
  protoArcade: a("proto-arcade.webp", 1280, 800, "Arcade art direction: bright blue, chunky type"),
  protoGameNight: a("proto-gamenight.webp", 1280, 800, "Game Night art direction: dark table, soft glow"),
  protoOffice: a("proto-office.webp", 1280, 800, "Office art direction: memo paper and hiring-committee labels"),
} satisfies Record<string, Asset>

/**
 * The ten heuristics from the Play For People Skills design guide (playforpeopleskills.com), in the guide's order.
 * Art and the overview/recommendation wording come from that site. Each evidence line is backed by Lawrence's
 * own case study material: research findings, playtest feedback, or how Terrible Workers applies it.
 */
export type Heuristic = {
  n: number
  title: string
  need: "Autonomy" | "Competence" | "Relatedness" | "Fun"
  img: Asset
  overview: string
  tip: string
  evidence: { kind: "Research" | "Playtest" | "In the game"; text: string }
}

const h = (n: number, size = 480) => a(`heuristics/h${n}.webp`, n === 7 ? 138 : size, n === 7 ? 135 : size, "")

export const HEURISTICS: Heuristic[] = [
  { n: 1, title: "Give teens freedom and autonomy", need: "Autonomy", img: h(1),
    overview: "Feeling forced into an activity turns it into a chore instead of real engagement.",
    tip: "Use metaphors and roles to shift attitudes from a third-person view, instead of calling out behavior.",
    evidence: { kind: "Research", text: "Students said they'd only use a self-improvement app if a teacher made them." } },
  { n: 2, title: "Create distance from daily life", need: "Fun", img: h(2),
    overview: "Handle serious topics indirectly, so students feel safe instead of confronted.",
    tip: "Make learning less “work-related” by adding make-believe.",
    evidence: { kind: "Research", text: "Over half the students still wrote grade goals in my bucket list app." } },
  { n: 3, title: "Keep stakes low", need: "Competence", img: h(3),
    overview: "A safe space to experiment, without fear of failure, is where real learning happens.",
    tip: "Keep activities short, and don't grade them.",
    evidence: { kind: "Research", text: "Activities pushed by adults felt high pressure in our early prototype tests." } },
  { n: 4, title: "Play first, explain later", need: "Fun", img: h(4),
    overview: "Students are less likely to join anything labeled “educational”, so let them discover the point.",
    tip: "Let students reflect on the activity on their own before explaining it.",
    evidence: { kind: "Research", text: "“Educational games give the vibe of something my mom would force me to play!” (student)" } },
  { n: 5, title: "Make it fun and silly", need: "Fun", img: h(5),
    overview: "When students joke and laugh, it stops feeling like a chore, and they come back willingly.",
    tip: "Don't make the learning goal explicit right away.",
    evidence: { kind: "Playtest", text: "“This game is so fun!! I would love to play it after Thanksgiving dinner!” (student)" } },
  { n: 6, title: "Stimulate social connection", need: "Relatedness", img: h(6),
    overview: "Belonging boosts motivation, but tech-based socializing can leave teens feeling disconnected.",
    tip: "Challenge students socially, but don't push them to talk to total strangers.",
    evidence: { kind: "Playtest", text: "Our client saw students “totally, authentically engaged” with the game." } },
  { n: 7, title: "Give a sense of anticipation and surprise", need: "Fun", img: h(7),
    overview: "Surprise and replayability break the routine and make students want to come back.",
    tip: "Build in “create your own” moments, like wild cards in Uno.",
    evidence: { kind: "In the game", text: "Wild cards let players write their own skill or trait." } },
  { n: 8, title: "Respect teens for their maturity", need: "Autonomy", img: h(8),
    overview: "Activities that feel made for little kids are demotivating for teens.",
    tip: "Avoid cute visuals and patronizing language.",
    evidence: { kind: "Playtest", text: "Teens called our comic-book font childish, so we switched to a plain sans." } },
  { n: 9, title: "Leverage love for competition", need: "Relatedness", img: h(9),
    overview: "Light competition adds excitement and purpose, and keeps teens engaged longer.",
    tip: "Keep the challenge fair, and put enjoyment ahead of winning.",
    evidence: { kind: "In the game", text: "Each round, the boss hires one candidate, and players collect the jobs they win." } },
  { n: 10, title: "Promote active thinking during gameplay", need: "Competence", img: h(10),
    overview: "Strategy, decisions and collaboration build people skills without anyone getting bored.",
    tip: "Give clear instructions, then feedback and rewards.",
    evidence: { kind: "In the game", text: "Players pick the two cards that best fit the job, then argue their case out loud." } },
]

/** Brand colors pulled from the Terrible Workers cards and the Booklet prototype. */
export const TW = {
  lime: "#BCD253",
  limeSoft: "#EEF3D2",
  olive: "#55701A", // lime darkened for text on white (AA)
  ink: "#23262B",
  orange: "#E8531F",
  orangeText: "#C2410C",
  trait: "#7BA23F",
  cream: "#F6F3EA",
}
