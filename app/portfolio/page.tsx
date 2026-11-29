"use client"

import Link from "next/link"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import Reveal from "@/components/reveal"


type Project = {
  id: string
  category: string
  title: string
  desc: string
  tech: string[]
  result: string
  from: string
  to: string
  wide?: boolean
  /** Optional screenshot in /public/projects. Falls back to the gradient if omitted/missing. */
  image?: string
  /** When set, "View case study" links to /portfolio/<slug> */
  slug?: string
}

const projects: Project[] = [
  {
    id: "01",
    category: "Our product",
    title: "UmbyHomes",
    desc: "Our own product: hostel management software for student hostels and guesthouses. Bed map, MoMo and card payments, and a booking website for every hostel, in one simple app.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Paystack", "MTN MoMo"],
    result: "Live product",
    from: "#14161c",
    to: "#3a2f12",
    wide: true,
    image: "/projects/umbyhomes.png",
    slug: "umbyhomes",
  },
  {
    id: "02",
    category: "Web platform",
    title: "Hostella",
    desc: "A hostel management platform where students book rooms, pay fees online and track their bookings.",
    tech: ["Express.js", "Tawk.to", "Next.js", "Node.js", "PostgreSQL", "Tailwind CSS", "TypeScript", "Paystack"],
    result: "Live",
    from: "#1a160e",
    to: "#4a3a12",
    image: "/projects/hostella.png",
    slug: "hostella",
  },
  {
    id: "03",
    category: "Company website",
    title: "Procobiz",
    desc: "A company website for a procurement and supply firm, built to explain its services clearly and earn trust with corporate buyers.",
    tech: ["Next.js", "Tailwind CSS", "TypeScript", "Shadcn UI", "Vercel"],
    result: "Live",
    from: "#0b3b38",
    to: "#0b6b63",
    image: "/projects/procobiz.png",
    slug: "procobiz",
  },
]

export default function PortfolioPage() {

  return (
    <div className="min-h-screen flex flex-col text-on-surface overflow-x-hidden bg-background">
      <Navigation />

      <main className="grow">
        {/* ─────────────── Hero ─────────────── */}
        <section className="relative px-5 sm:px-8 pt-40 pb-16 md:pt-48">
          <div className="relative max-w-[1240px] mx-auto">
            <Reveal>
              <span className="eyebrow">Our work</span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="text-display text-on-surface mt-6 max-w-4xl" style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}>
                Work that is{" "}
                <span className="serif-italic text-gold">live today</span>.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="text-body-lg text-on-surface-variant max-w-2xl mt-8">
                A product of our own and the platforms and websites we have built for
                clients. Each one is in use now.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ─────────────── Grid ─────────────── */}
        <section className="px-5 sm:px-8 pb-24">
          <div className="max-w-[1240px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
            {projects.map((p, i) => (
              <Reveal key={p.id} delay={i * 70} className={p.wide ? "md:col-span-2" : ""}>
                <Link href={p.slug ? `/portfolio/${p.slug}` : "/contact"} className="card-elegant group block overflow-hidden h-full">
                  <div
                    className={`relative overflow-hidden ${p.wide ? "aspect-21/9" : "aspect-16/10"}`}
                    style={{ background: `linear-gradient(135deg, ${p.from}, ${p.to})` }}
                  >
                    {/* Fallback layer: grid + serif number (sits beneath any screenshot) */}
                    <div
                      className="absolute inset-0 opacity-[0.07]"
                      style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)", backgroundSize: "36px 36px" }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="number-serif text-white/12 text-[8rem] leading-none">{p.id}</span>
                    </div>

                    {/* Screenshot (covers fallback when present; hides itself if the file is missing) */}
                    {p.image && (
                      <img
                        src={p.image}
                        alt={`${p.title} — project screenshot`}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                        onError={(e) => {
                          ;(e.currentTarget as HTMLImageElement).style.display = "none"
                        }}
                      />
                    )}

                    {/* Readability scrim for badges over imagery */}
                    <div className="absolute inset-0 bg-linear-to-b from-black/25 via-transparent to-black/30 pointer-events-none" />

                    <span className="absolute top-5 left-5 text-xs uppercase tracking-widest text-white/90 bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full">
                      {p.category}
                    </span>
                    <span className="absolute bottom-5 right-5 text-sm text-white/95 bg-black/35 backdrop-blur-sm px-3 py-1.5 rounded-full">
                      {p.result}
                    </span>
                  </div>
                  <div className="p-8 lg:p-10">
                    <h3 className="text-h2 text-on-surface">{p.title}</h3>
                    <p className="text-body-md text-on-surface-variant mt-3 leading-relaxed max-w-2xl">{p.desc}</p>
                    <div className="mt-6 flex items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {p.tech.map((t) => (
                          <span key={t} className="text-xs px-3 py-1 rounded-full border border-outline-variant text-on-surface-variant">
                            {t}
                          </span>
                        ))}
                      </div>
                      <span className="link-underline text-on-surface font-medium shrink-0">
                        View case study
                        <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ─────────────── CTA ─────────────── */}
        <section className="px-5 sm:px-8 pb-24">
          <Reveal className="max-w-[1240px] mx-auto">
            <div className="relative overflow-hidden rounded-[1.75rem] bg-inverse-surface text-inverse-on-surface px-8 py-20 md:px-16 md:py-24 text-center">
              <div className="relative">
                <h2 className="text-h1">Have something you need built?</h2>
                <p className="text-body-lg opacity-80 max-w-xl mx-auto mt-6">
                  Tell us what you need built. We reply within one business day.
                </p>
                <Link href="/contact" className="inline-flex items-center gap-2 mt-10 bg-primary-container text-on-primary-container px-8 py-4 rounded-full font-medium hover:brightness-105 transition press-scale">
                  Start a conversation
                  <span className="material-symbols-outlined text-[18px]">arrow_outward</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer />
    </div>
  )
}
