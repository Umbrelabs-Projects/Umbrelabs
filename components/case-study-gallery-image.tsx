"use client"

import { useState } from "react"

type Variant = "standard" | "wide" | "mobile"

type Props = {
  src: string
  alt: string
  accentFrom: string
  accentTo: string
  variant?: Variant
  /** Domain shown in the browser frame's address pill, e.g. "umbyhomes.com" */
  domain?: string
  /** Full-strength accent gradient behind the frame (used for the cover) */
  bold?: boolean
  /** Stage shape; defaults from the variant */
  aspect?: "wide" | "standard"
  eager?: boolean
}

/** A screenshot presented in a browser window (or a phone for "mobile") on a tinted stage. */
export default function CaseStudyGalleryImage({
  src,
  alt,
  accentFrom,
  accentTo,
  variant = "standard",
  domain,
  bold = false,
  aspect,
  eager = false,
}: Props) {
  const [failed, setFailed] = useState(false)
  const shape = aspect ?? (variant === "wide" ? "wide" : "standard")

  const stageBg = bold
    ? `linear-gradient(135deg, ${accentFrom}, ${accentTo})`
    : `radial-gradient(90% 85% at 50% 0%, ${accentTo}38, transparent 70%), var(--m3-surface-container)`

  const img = (className: string) =>
    failed ? null : (
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        className={className}
        onError={() => setFailed(true)}
      />
    )

  return (
    <div
      className={`relative overflow-hidden rounded-[1.5rem] border border-outline-variant/60 ${
        shape === "wide" ? "aspect-video sm:aspect-21/9" : "aspect-video sm:aspect-16/10"
      }`}
      style={{ background: stageBg }}
    >
      {variant === "mobile" ? (
        <div className="absolute top-[8%] left-1/2 -translate-x-1/2 h-[125%] aspect-[9/19.5] rounded-[2.4rem] bg-[#14110a] p-[7px] shadow-[0_30px_70px_-20px_rgba(20,17,10,0.55)] transition-transform duration-300 ease-out group-hover:-translate-y-1.5">
          {/* status-bar strip keeps the notch off the screenshot's own header */}
          <div className="relative h-full w-full overflow-hidden rounded-[1.95rem] bg-white pt-[30px]">
            {img("block w-full h-auto")}
            <span className="absolute top-2 left-1/2 -translate-x-1/2 h-[18px] w-[30%] rounded-full bg-[#14110a]" />
          </div>
        </div>
      ) : (
        <div className="absolute inset-x-[6%] top-[9%] sm:inset-x-[8%] rounded-t-xl rounded-b-md overflow-hidden bg-surface-container-lowest border border-black/5 shadow-[0_30px_70px_-24px_rgba(20,17,10,0.5)] transition-transform duration-300 ease-out group-hover:-translate-y-1.5">
          <div className="flex items-center gap-1.5 h-7 sm:h-8 px-3 bg-surface-container-low border-b border-outline-variant/60">
            <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-outline-variant" />
            <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-outline-variant" />
            <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-outline-variant" />
            {domain && (
              <span className="mx-auto -translate-x-4 max-w-[60%] truncate rounded-full bg-surface-container px-3 py-0.5 text-[10px] sm:text-[11px] text-on-surface-variant">
                {domain}
              </span>
            )}
          </div>
          {img("block w-full h-auto")}
          {failed && <div className="aspect-16/10 bg-surface-container" />}
        </div>
      )}
    </div>
  )
}
