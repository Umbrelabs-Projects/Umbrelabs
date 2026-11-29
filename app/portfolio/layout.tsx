import type { Metadata } from "next"
import type { ReactNode } from "react"
import { absoluteUrl } from "@/lib/site"

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Work from Umbrelabs: UmbyHomes, our own hostel management product, plus Hostella and Procobiz, built for clients.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "Our Work · Umbrelabs",
    description:
      "UmbyHomes, Hostella and Procobiz: products, platforms and websites by Umbrelabs.",
    url: absoluteUrl("/portfolio"),
  },
}

export default function PortfolioLayout({ children }: { children: ReactNode }) {
  return children
}
