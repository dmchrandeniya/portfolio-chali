import { Reveal } from '@/components/ui/reveal';
import { SectionHeader } from '@/components/ui/section-header';
import { about } from '@/lib/content';

export function About() {
  return (
    <section id="about" className="border-b border-[var(--color-border)]">
      <div className="mx-auto max-w-5xl px-6 py-24 sm:px-8">
        <Reveal>
          <SectionHeader index="02 — About" title="A little about me." />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <Reveal>
            <div className="space-y-5">
              {about.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-[15px] leading-relaxed text-[var(--color-fg-muted)]"
                >
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-border)]">
              {about.highlights.map((h) => (
                <div key={h.label} className="bg-[var(--color-bg-subtle)] p-4">
                  <dt className="text-mono">{h.label}</dt>
                  <dd className="text-serif mt-1.5 text-2xl text-[var(--color-fg)]">
                    {h.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
