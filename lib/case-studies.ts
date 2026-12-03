/**
 * Case study titles, written once.
 *
 * Pattern ("headline + dek"): the homepage card and the top of the case study page show the
 * same label, the same headline and the same one-sentence dek, word for word. Edit them here,
 * never in the page or the card, so the two can't drift apart.
 *
 * - label: "Company · Field". No years: the timeline lives in each page's quick facts.
 * - headline: what Lawrence did, in first person. The page's H1.
 * - dek: one or two plain sentences under the headline.
 */
export type CaseStudyTitle = {
  company: string
  field: string
  headline: string
  dek: string
}

export const CASE_STUDIES = {
  "3m": {
    company: "3M",
    field: "Clinical AI",
    headline: "I designed how clinicians act on 3M’s AI suggestions.",
    dek: "As the only designer and researcher on a team of about 30, I redesigned how clinicians review the AI’s suggestions, from the specialist’s worklist to the doctor’s notes.",
  },
  "play-for-people-skills": {
    company: "Play For People Skills",
    field: "Educational games",
    headline: "I designed learning that doesn’t feel like learning.",
    dek: "Our CMU team’s first idea flopped. The pivot became Terrible Workers, a party game where you pitch yourself for ridiculous jobs.",
  },
  "icpsr-project": {
    company: "ICPSR",
    field: "Research data search",
    headline: "I led the redesign of how researchers search ICPSR.",
    dek: "Our team redesigned search for the University of Michigan’s social science data archive. Later, on my own, I started its design system.",
  },
} satisfies Record<string, CaseStudyTitle>

export type CaseStudyId = keyof typeof CASE_STUDIES

/** "3M · Clinical AI" */
export const caseStudyLabel = (t: CaseStudyTitle) => `${t.company} · ${t.field}`
