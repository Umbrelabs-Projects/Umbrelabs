import type { Metadata } from "next"
import Link from "next/link"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import Reveal from "@/components/reveal"
import WaveFlow from "@/components/wave-flow"
import { absoluteUrl } from "@/lib/site"

export const metadata: Metadata = {
  title: "Services",
  description:
    "Umbrelabs designs and builds web platforms, company websites, dashboards and products, and advises on technology choices.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services · Umbrelabs",
    description:
      "Technology development, design, data and consulting from one team in Ghana.",
    url: absoluteUrl("/services"),
  },
}

const services = [
  {
    n: "01",
    id: "technology",
    icon: "code",
    title: "Technology Development",
    desc: "Web platforms and internal tools built end to end: the database, the API, the screens, and the payments that tie them together.",
    items: ["Full-stack web apps", "Payments (Paystack, MoMo)", "Admin dashboards", "Hosting & deployment"],
  },
  {
    n: "02",
    id: "design",
    icon: "draw",
    title: "Creative Design",
    desc: "Interfaces, brand identities and company websites that make a business easy to understand and trust at first glance.",
    items: ["Product & UX design", "Company websites", "Brand identity", "Design systems"],
  },
  {
    n: "03",
    id: "data",
    icon: "insights",
    title: "Data & Analytics",
    desc: "Reports and dashboards that show what is happening in your business, built on the data your systems already collect.",
    items: ["Reporting dashboards", "Data pipelines", "Business intelligence", "Applied AI"],
  },
  {
    n: "04",
    id: "consulting",
    icon: "hub",
    title: "Digital Consulting",
    desc: "A second opinion on your stack, your vendors or your roadmap, from people who build and run software every day.",
    items: ["Tech stack audits", "Vendor selection", "Digital roadmaps", "Fractional CTO"],
  },
]

const steps = [
  { badge: "01", icon: "travel_explore", title: "Discover", desc: "We learn your goals, your users and your constraints, and agree what to build first." },
  { badge: "02", icon: "architecture", title: "Architect", desc: "We design the screens and the system together, so what you approve is what we can ship." },
  { badge: "03", icon: "construction", title: "Build", desc: "We ship in short rounds you can click through, with progress you can see each week." },
  { badge: "04", icon: "trending_up", title: "Evolve", desc: "After launch we watch how it is used, fix what gets in the way and add what is next." },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col text-on-surface overflow-x-hidden bg-background">
      <Navigation />

      <main className="grow">
        {/* ─────────────── Hero ─────────────── */}
        <section className="relative px-5 sm:px-8 pt-40 pb-20 md:pt-48 border-b border-outline-variant/60">
          <div className="relative max-w-[1240px] mx-auto">
            <Reveal>
              <span className="eyebrow">Services</span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="text-display text-on-surface mt-6 max-w-4xl" style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}>
                Engineering and design,{" "}
                <span className="serif-italic text-gold">under one roof</span>.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="text-body-lg text-on-surface-variant max-w-2xl mt-8">
                Four things we do well, from the first sketch to the system running in
                production. One team designs it and builds it.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ─────────────── Service rows ─────────────── */}
        <section className="px-5 sm:px-8">
          <div className="max-w-[1240px] mx-auto divide-y divide-outline-variant/60">
            {services.map((s) => (
              <Reveal key={s.n}>
                <div id={s.id} className="scroll-mt-24 group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 py-12 md:py-14">
                  <div className="lg:col-span-4 flex items-start gap-5">
                    <span className="number-serif text-gold text-xl pt-1">{s.n}</span>
                    <div>
                      <span className="material-symbols-outlined text-[30px] text-on-surface mb-3 block" style={{ fontVariationSettings: "'wght' 300" }}>
                        {s.icon}
                      </span>
                      <h2 className="text-h2 text-on-surface">{s.title}</h2>
                    </div>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-body-lg text-on-surface-variant leading-relaxed max-w-xl">{s.desc}</p>
                  </div>
                  <div className="lg:col-span-3">
                    <ul className="flex flex-col gap-2.5">
                      {s.items.map((item) => (
                        <li key={item} className="flex items-center gap-3 text-on-surface-variant">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold/70 shrink-0" />
                          <span className="text-body-md">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ─────────────── Process ─────────────── */}
        <section className="relative px-5 sm:px-8 py-24 bg-surface border-y border-outline-variant/60 overflow-hidden">
          <div className="relative max-w-[1240px] mx-auto">
            <Reveal className="max-w-2xl mb-16">
              <span className="eyebrow">How we work</span>
              <h2 className="text-h1 text-on-surface mt-4">Four steps, from idea to launch.</h2>
            </Reveal>
            <WaveFlow items={steps} ariaLabel="Our process: Discover, Architect, Build, and Evolve." />
          </div>
        </section>

        {/* ─────────────── CTA ─────────────── */}
        <section className="px-5 sm:px-8 py-24">
          <Reveal className="max-w-[1240px] mx-auto text-center">
            <h2 className="text-h1 text-on-surface max-w-3xl mx-auto">
              Have something you need built?
            </h2>
            <p className="text-body-lg text-on-surface-variant max-w-xl mx-auto mt-6">
              Tell us about it. We reply within one business day with questions and a
              first idea of timeline and cost.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className="inline-flex items-center gap-2 bg-on-surface text-background px-7 py-3.5 rounded-full font-medium hover:opacity-90 transition press-scale">
                Schedule a discovery call
                <span className="material-symbols-outlined text-[18px]">arrow_outward</span>
              </Link>
              <Link href="/portfolio" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-medium border border-outline-variant text-on-surface hover:border-on-surface/40 hover:bg-on-surface/5 transition press-scale">
                See our work
              </Link>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer />
    </div>
  )
}
