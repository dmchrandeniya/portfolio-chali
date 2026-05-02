import { Reveal } from '@/components/ui/reveal';
import { SectionHeader } from '@/components/ui/section-header';
import { experience } from '@/lib/content';

export function Experience() {
  return (
    <section id="experience" className="border-b border-[var(--color-border)]">
      <div className="mx-auto max-w-5xl px-6 py-24 sm:px-8">
        <Reveal>
          <SectionHeader index="05 — Experience" title="Where I've worked." />
        </Reveal>

        <ol className="space-y-px">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.05} as="li">
              <article className="grid gap-2 border-b border-[var(--color-border)] py-8 sm:grid-cols-[180px_1fr] sm:gap-8">
                <div>
                  <p className="font-mono text-xs text-[var(--color-fg-subtle)]">
                    {job.period}
                  </p>
                </div>
                <div>
                  <h3 className="text-base font-medium text-[var(--color-fg)]">
                    {job.role}{' '}
                    <span className="text-[var(--color-fg-muted)]">
                      — {job.company}
                    </span>
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--color-fg-muted)]">
                    {job.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
