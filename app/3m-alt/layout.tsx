import type { Metadata } from "next"

// Exploratory alternate layout of the 3M case study. Not linked from the site and kept out of search.
export const metadata: Metadata = {
  title: "3M · HCC Collaborate (scroll version) | Lawrence Zheng",
  robots: { index: false, follow: false },
}

export default function ThreeMAltLayout({ children }: { children: React.ReactNode }) {
  return children
}
