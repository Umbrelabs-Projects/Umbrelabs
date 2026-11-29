import type { Metadata } from "next"
import Link from "next/link"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import Reveal from "@/components/reveal"
import CoreValues from "@/components/core-values"
import { absoluteUrl } from "@/lib/site"

export const metadata: Metadata = {
  title: "About",
  description:
    "Umbrelabs is a technology studio in Ghana. Meet the team behind Hostella, Procobiz and UmbyHomes, and how we work.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About · Umbrelabs",
    description:
      "The people and principles behind Umbrelabs, a technology studio in Ghana.",
    url: absoluteUrl("/about"),
  },
}

type Member = {
  name: string
  role: string
  initials: string
  /** Optional portrait in /public/team. Falls back to initials when omitted. */
  image?: string
}

const team: Member[] = [
  { name: "Benjamin Odoi-Lartey", role: "Chief Executive Officer", initials: "BO", image: "/team/ben.png" },
  { name: "Brigid Addai-Mmra", role: "Lead Designer", initials: "BA", image: "/team/brigid.png" },
  { name: "Elvis Gyasi Owusu", role: "Lead Software Engineer", initials: "EG", image: "/team/elvis.png"  },
  { name: "Raymond Antwi Aboagye", role: "Software Engineer", initials: "RA", image: "/team/ray.png" },
]

const principles = [
  { icon: "architecture", title: "Built to keep running", desc: "We plan for the day something fails, so a busy week or a bad request doesn't take your system down." },
  { icon: "shield", title: "Secure from the start", desc: "Roles and permissions from the first release, and payments handled by licensed providers like Paystack." },
  { icon: "bolt", title: "Made for phones first", desc: "Most of your customers arrive on a phone, so we design and test for the small screen first." },
  { icon: "diversity_3", title: "One team, start to finish", desc: "The people who design your product are the people who build it, and they stay on after launch." },
]


export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col text-on-surface overflow-x-hidden bg-background">
      <Navigation />

      <main className="grow">
        {/* ─────────────── Hero ─────────────── */}
        <section className="relative px-5 sm:px-8 pt-40 pb-20 md:pt-48 border-b border-outline-variant/60">
          <div className="relative max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <span className="eyebrow">About Umbrelabs</span>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="text-display text-on-surface mt-6" style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}>
                  A studio that{" "}
                  <span className="serif-italic text-gold">ships</span>.
                </h1>
              </Reveal>
            </div>
            <div className="lg:col-span-4">
              <Reveal delay={160}>
                <p className="text-body-lg text-on-surface-variant leading-relaxed">
                  Umbrelabs is a technology company in Ghana that designs and builds
                  software, founded on a simple idea: keep complex things simple to use.
                  We&apos;ve worked with clients like Hostella and Procobiz, and we run our
                  own product, UmbyHomes, so we know what it takes to keep one live.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ─────────────── Principles ─────────────── */}
        <section className="px-5 sm:px-8 py-24">
          <div className="max-w-[1240px] mx-auto">
            <Reveal className="max-w-2xl mb-16">
              <h2 className="text-h1 text-on-surface">How we build.</h2>
              <p className="text-body-lg text-on-surface-variant mt-5 leading-relaxed">
                Four habits that show up in every project, whatever its size.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {principles.map((p, i) => (
                <Reveal key={p.title} delay={i * 80}>
                  <div className="card-elegant p-8 lg:p-10 h-full">
                    <span className="material-symbols-outlined text-[32px] text-gold" style={{ fontVariationSettings: "'wght' 300" }}>
                      {p.icon}
                    </span>
                    <h3 className="text-h3 text-on-surface mt-5">{p.title}</h3>
                    <p className="text-body-md text-on-surface-variant mt-3 leading-relaxed">{p.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─────────────── Core values ─────────────── */}
        <section className="relative px-5 sm:px-8 py-24 bg-surface border-y border-outline-variant/60 overflow-hidden">
          <div className="relative max-w-[1240px] mx-auto">
            <Reveal className="max-w-2xl mb-16">
              <span className="eyebrow">What we stand for</span>
              <h2 className="text-h1 text-on-surface mt-4">Our core values.</h2>
              <p className="text-body-lg text-on-surface-variant mt-5 leading-relaxed">
                What you can hold us to when you work with us.
              </p>
            </Reveal>
            <CoreValues />
          </div>
        </section>

        {/* ─────────────── Team ─────────────── */}
        <section className="px-5 sm:px-8 py-24 border-b border-outline-variant/60">
          <div className="max-w-[1240px] mx-auto">
            <Reveal className="max-w-2xl mb-16">
              <h2 className="text-h1 text-on-surface">The team.</h2>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {team.map((member, i) => (
                <Reveal key={member.name} delay={i * 80}>
                  <div className="group">
                    <div className="relative aspect-4/5 rounded-[1.25rem] overflow-hidden border border-outline-variant/70 bg-surface-container flex items-center justify-center transition duration-500 group-hover:border-gold/40">
                      {/* Fallback layer: grid + initials (sits beneath any portrait) */}
                      <div
                        className="absolute inset-0 opacity-[0.05]"
                        style={{ backgroundImage: "linear-gradient(var(--m3-on-surface) 1px, transparent 1px), linear-gradient(90deg, var(--m3-on-surface) 1px, transparent 1px)", backgroundSize: "26px 26px" }}
                      />
                      <span className="number-serif text-on-surface/25 text-6xl transition-transform duration-500 group-hover:scale-110">
                        {member.initials}
                      </span>

                      {/* Portrait (covers fallback when present) */}
                      {member.image && (
                        <img
                          src={member.image}
                          alt={member.name}
                          loading="lazy"
                          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      )}
                    </div>
                    <h3 className="text-h3 text-on-surface mt-5">{member.name}</h3>
                    <p className="text-body-md text-gold mt-1">{member.role}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─────────────── CTA ─────────────── */}
        <section className="px-5 sm:px-8 py-24">
          <Reveal className="max-w-[1240px] mx-auto text-center">
            <h2 className="text-h1 text-on-surface max-w-3xl mx-auto">Ready to build with us?</h2>
            <p className="text-body-lg text-on-surface-variant max-w-xl mx-auto mt-6">
              Tell us what you need built. We reply within one business day.
            </p>
            <Link href="/contact" className="inline-flex items-center gap-2 mt-10 bg-on-surface text-background px-8 py-4 rounded-full font-medium hover:opacity-90 transition press-scale">
              Start a project
              <span className="material-symbols-outlined text-[18px]">arrow_outward</span>
            </Link>
          </Reveal>
        </section>
      </main>

      <Footer />
    </div>
  )
}
