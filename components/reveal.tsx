"use client"

import { useEffect, useRef, useState, type ReactNode, type ElementType } from "react"

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  as?: ElementType
}

/** Content on the first screen enters once on load; anything below it shows without a scroll fade. */
export default function Reveal({ children, className = "", delay = 0, as: Tag = "div" }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const [state, setState] = useState<"hidden" | "enter" | "static">("hidden")

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (el.getBoundingClientRect().top > window.innerHeight) {
      setState("static")
      return
    }
    const frame = requestAnimationFrame(() => setState("enter"))
    return () => cancelAnimationFrame(frame)
  }, [])

  const cls = state === "hidden" ? "" : state === "enter" ? "is-visible" : "is-visible reveal-static"

  return (
    <Tag
      ref={ref}
      className={`reveal ${cls} ${className}`}
      style={delay && state === "enter" ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
