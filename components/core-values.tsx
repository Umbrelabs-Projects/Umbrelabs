"use client"

import WaveFlow, { type WaveItem } from "@/components/wave-flow"

const values: WaveItem[] = [
  {
    title: "Excellence",
    desc: "We check our own work before you have to, and we finish what we start.",
    icon: "workspace_premium",
  },
  {
    title: "Partnership",
    desc: "We work inside your team's tools and rhythms, and we stay on after launch.",
    icon: "handshake",
  },
  {
    title: "Innovation",
    desc: "We try new tools on our own products first, then bring what works to yours.",
    icon: "lightbulb",
  },
  {
    title: "Integrity",
    desc: "Clear estimates, honest progress reports, and no surprises on the invoice.",
    icon: "balance",
  },
]

export default function CoreValues() {
  return (
    <WaveFlow
      items={values}
      ariaLabel="Umbrelabs core values: Excellence, Partnership, Innovation, and Integrity."
    />
  )
}
