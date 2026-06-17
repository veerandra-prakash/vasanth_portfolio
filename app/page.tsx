import { Sidebar } from "@/components/sidebar"
import { MainContent } from "@/components/main-content"
import { CursorGlow } from "@/components/cursor-glow"
import { skillGroups } from "@/lib/portfolio-data"

const marqueeItems = skillGroups.flatMap((g) => g.items)

export default function Page() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Decorative background */}
      <div className="pointer-events-none fixed inset-0 -z-10 grid-bg opacity-[0.4]" />
      <div className="pointer-events-none fixed left-1/2 top-0 -z-10 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />

      <CursorGlow />

      <div className="mx-auto max-w-6xl px-6 md:px-12 lg:flex lg:gap-12 lg:px-16">
        <Sidebar />
        <MainContent />
      </div>

      {/* Bottom marquee */}
      <div className="relative overflow-hidden border-t border-border bg-card/40 py-4">
        <div className="flex w-max animate-marquee gap-8 whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground"
            >
              {item}
              <span className="ml-8 text-primary">/</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
