"use client"

import {
  profile,
  stats,
  experience,
  projects,
  skillGroups,
  certifications,
  codingProfiles,
  achievements,
  education,
} from "@/lib/portfolio-data"
import { Section, Reveal } from "@/components/section"
import { ArrowUpRight, MapPin } from "lucide-react"

export function MainContent() {
  return (
    <main className="pt-24 lg:w-1/2 lg:py-24">
      {/* Intro / About */}
      <Section id="about" title="About">
        <Reveal>
          <p className="leading-relaxed text-muted-foreground">
            {profile.about}
          </p>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4 text-primary" />
            {profile.location}
          </div>
        </Reveal>

        {/* Stats */}
        <Reveal delay={150}>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-card p-5">
                <dt className="font-heading text-2xl font-bold text-primary">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-muted-foreground">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Section>

      {/* Experience */}
      <Section id="experience" title="Experience">
        <ol className="space-y-4">
          {experience.map((job, i) => (
            <Reveal key={job.org} delay={i * 80}>
              <Card>
                <div className="grid gap-3 sm:grid-cols-[8rem_1fr]">
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    {job.period}
                  </p>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground">
                      {job.title}
                    </h3>
                    <p className="text-sm text-primary">{job.org}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {job.description}
                    </p>
                    <TagList items={job.tech} />
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </ol>

        {/* Education timeline */}
        <Reveal delay={120}>
          <h3 className="mt-10 mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-foreground/80">
            Education
          </h3>
          <ol className="relative space-y-6 border-l border-border pl-6">
            {education.map((edu) => (
              <li key={edu.title} className="relative">
                <span className="absolute -left-[1.6rem] top-1.5 size-2.5 rounded-full border-2 border-primary bg-background" />
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {edu.period}
                </p>
                <p className="mt-1 font-medium text-foreground">{edu.title}</p>
                <p className="text-sm text-muted-foreground">
                  {edu.org} · {edu.detail}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Section>

      {/* Projects */}
      <Section id="projects" title="Projects">
        <div className="space-y-4">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 80}>
              <Card interactive>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-heading font-semibold text-foreground transition-colors group-hover:text-primary">
                        {project.title}
                      </h3>
                      <ArrowUpRight className="size-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>
                    <TagList items={project.tech} />
                  </div>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground">
                    {project.year}
                  </span>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" title="Skills">
        <div className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 70}>
              <Card>
                <h3 className="mb-3 font-heading text-sm font-semibold text-foreground">
                  {group.title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs text-foreground/90 transition-colors hover:border-primary hover:text-primary"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>

        {/* Certifications */}
        <Reveal delay={120}>
          <h3 className="mt-10 mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-foreground/80">
            Certifications
          </h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className="rounded-lg border border-border bg-card p-4 text-center"
              >
                <p className="text-sm font-medium text-foreground">
                  {cert.title}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {cert.issuer}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      {/* Achievements + coding profiles */}
      <Section id="achievements" title="Achievements">
        <div className="space-y-4">
          {achievements.map((a, i) => (
            <Reveal key={a.title} delay={i * 80}>
              <Card>
                <h3 className="font-heading font-semibold text-foreground">
                  {a.title}
                </h3>
                <p className="text-sm text-primary">{a.org}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {a.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <h3 className="mt-10 mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-foreground/80">
            Coding Profiles
          </h3>
          <div className="grid gap-3 sm:grid-cols-3">
            {codingProfiles.map((p) => (
              <div
                key={p.platform}
                className="rounded-lg border border-border bg-card p-4"
              >
                <p className="font-heading font-semibold text-primary">
                  {p.platform}
                </p>
                <p className="mt-1 text-xs leading-snug text-muted-foreground">
                  {p.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      {/* Contact footer */}
      <footer className="border-t border-border py-12">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
            Get in touch
          </p>
          <h2 className="mt-4 max-w-md font-heading text-2xl font-bold text-balance sm:text-3xl">
            Let&apos;s build something worth shipping.
          </h2>
          <div className="mt-6 flex flex-col gap-3 text-sm">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex w-fit items-center gap-2 text-foreground transition-colors hover:text-primary"
            >
              {profile.email}
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="w-fit text-muted-foreground transition-colors hover:text-primary"
            >
              {profile.phone}
            </a>
          </div>
          <p className="mt-10 text-xs text-muted-foreground">
            Designed &amp; built by {profile.name}. Built with Next.js &amp;
            Tailwind CSS.
          </p>
        </Reveal>
      </footer>
    </main>
  )
}

function Card({
  children,
  interactive = false,
}: {
  children: React.ReactNode
  interactive?: boolean
}) {
  return (
    <div
      className={`group rounded-xl border border-border bg-card/60 p-5 transition-all duration-300 ${
        interactive
          ? "hover:-translate-y-1 hover:border-primary/50 hover:bg-card hover:shadow-lg hover:shadow-primary/5"
          : "hover:border-border/80"
      }`}
    >
      {children}
    </div>
  )
}

function TagList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full bg-primary/10 px-3 py-1 font-mono text-xs text-primary"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}
