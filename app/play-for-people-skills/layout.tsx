import type { Metadata } from "next"
import type { ReactNode } from "react"

// Draft variations of this case study: keep them out of search results.
export const metadata: Metadata = {
  title: "Play For People Skills · Lawrence Zheng",
  robots: { index: false, follow: false },
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
