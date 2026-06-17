"use client"

import type { ReactNode } from "react"
import { useReveal } from "@/hooks/use-reveal"

export function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      className="scroll-mt-16 py-12 lg:py-20"
      aria-label={title}
    >
      <div className="sticky top-0 z-20 -mx-6 mb-8 bg-background/70 px-6 py-4 backdrop-blur lg:relative lg:top-auto lg:mx-0 lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none">
        <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
          {title}
        </h2>
      </div>
      {children}
    </section>
  )
}

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const ref = useReveal()
  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}
