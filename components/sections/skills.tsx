import { Reveal } from '@/components/ui/reveal';
import { SectionHeader } from '@/components/ui/section-header';
import { skills } from '@/lib/content';

export function Skills() {
  return (
    <section id="skills" className="border-b border-[var(--color-border)]">
      <div className="mx-auto max-w-5xl px-6 py-24 sm:px-8">
        <Reveal>
          <SectionHeader
            index="04 — Capabilities"
            title="What I work with."
            description="The tools I reach for, and the patterns I've internalized along the way."
          />
        </Reveal>

        <div className="grid gap-px overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-border)] sm:grid-cols-2">
          {skills.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.05}>
              <div className="h-full bg-[var(--color-bg)] p-6">
                <h3 className="text-sm font-medium text-[var(--color-fg)]">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-fg-muted)]">
                  {group.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-fg-muted)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
