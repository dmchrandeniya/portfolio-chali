import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';
import { projects } from '@/lib/content';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <article>
      {/* Header */}
      <header className="border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:px-8 sm:py-24">
          <Reveal>
            <Link
              href="/#work"
              className="inline-flex items-center gap-1.5 text-sm text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-fg)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All work
            </Link>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="mt-12 flex items-center gap-3">
              <span className="font-mono text-xs text-[var(--color-fg-subtle)]">
                {project.index}
              </span>
              <span className="font-mono text-xs text-[var(--color-fg-subtle)]">
                ·
              </span>
              <span className="font-mono text-xs text-[var(--color-fg-subtle)]">
                {project.year}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="text-serif mt-4 text-4xl leading-tight sm:text-6xl">
              {project.title}
            </h1>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-6 max-w-2xl text-lg text-[var(--color-fg-muted)]">
              {project.summary}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-12 grid gap-8 border-t border-[var(--color-border)] pt-8 sm:grid-cols-3">
              <div>
                <dt className="text-mono">Role</dt>
                <dd className="mt-1.5 text-sm text-[var(--color-fg)]">
                  {project.role}
                </dd>
              </div>
              <div>
                <dt className="text-mono">Year</dt>
                <dd className="mt-1.5 text-sm text-[var(--color-fg)]">
                  {project.year}
                </dd>
              </div>
              <div>
                <dt className="text-mono">Stack</dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--color-fg-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </header>

      {/* Body */}
      <div className="mx-auto max-w-4xl px-6 py-20 sm:px-8">
        <div className="space-y-16">
          {/* Problem */}
          <Reveal>
            <section>
              <h2 className="text-mono">The problem</h2>
              <p className="text-serif mt-3 text-2xl leading-snug text-[var(--color-fg)] sm:text-3xl">
                {project.problem}
              </p>
            </section>
          </Reveal>

          {/* Approach */}
          <Reveal>
            <section>
              <h2 className="text-mono">Approach</h2>
              <ol className="mt-6 space-y-6">
                {project.approach.map((step, i) => (
                  <li
                    key={i}
                    className="grid grid-cols-[40px_1fr] gap-4 border-t border-[var(--color-border)] pt-6"
                  >
                    <span className="font-mono text-xs text-[var(--color-fg-subtle)]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p className="text-[15px] leading-relaxed text-[var(--color-fg-muted)]">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>

          {/* Outcome */}
          <Reveal>
            <section>
              <h2 className="text-mono">Outcome</h2>
              <ul className="mt-6 space-y-4">
                {project.outcome.map((item, i) => (
                  <li
                    key={i}
                    className="flex gap-3 border-l-2 border-[var(--color-accent)] bg-[var(--color-bg-subtle)] px-4 py-3"
                  >
                    <span className="text-[15px] leading-relaxed text-[var(--color-fg)]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          {/* Highlights */}
          <Reveal>
            <section>
              <h2 className="text-mono">Technical highlights</h2>
              <ul className="mt-6 space-y-3">
                {project.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="flex gap-3 text-[15px] text-[var(--color-fg-muted)]"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--color-fg-subtle)]" />
                    {h}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        </div>
      </div>

      {/* Next project */}
      <div className="border-t border-[var(--color-border)]">
        <Link
          href={`/work/${nextProject.slug}`}
          className="group block transition-colors hover:bg-[var(--color-bg-subtle)]"
        >
          <div className="mx-auto flex max-w-4xl items-center justify-between gap-6 px-6 py-12 sm:px-8">
            <div>
              <p className="text-mono">Next project</p>
              <p className="text-serif mt-2 text-2xl text-[var(--color-fg)] sm:text-3xl">
                {nextProject.title}
              </p>
            </div>
            <ArrowUpRight className="h-6 w-6 text-[var(--color-fg-muted)] transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[var(--color-fg)]" />
          </div>
        </Link>
      </div>
    </article>
  );
}
