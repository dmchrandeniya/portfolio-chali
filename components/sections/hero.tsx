import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';
import { site } from '@/lib/content';

export function Hero() {
  return (
    <section className="border-b border-[var(--color-border)]">
      <div className="mx-auto max-w-5xl px-6 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <span className="text-mono">01 — Introduction</span>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="text-serif mt-6 max-w-3xl text-4xl leading-[1.05] sm:text-6xl">
            Frontend Developer crafting{' '}
            <em className="text-[var(--color-fg-muted)]">clean, usable</em>{' '}
            interfaces for real-world systems.
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-[var(--color-fg-muted)]">
            I build production-grade web applications with React, TypeScript,
            and Next.js — focused on the small details that make products feel
            inevitable.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="#work"
              className="group inline-flex items-center gap-2 rounded-md bg-[var(--color-fg)] px-5 py-2.5 text-sm font-medium text-[var(--color-bg)] transition-opacity hover:opacity-90"
            >
              View work
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-[var(--color-border-strong)] px-5 py-2.5 text-sm text-[var(--color-fg)] transition-colors hover:bg-[var(--color-bg-subtle)]"
            >
              Get in touch
            </Link>

            <span className="ml-1 inline-flex items-center gap-2 text-xs text-[var(--color-fg-muted)]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-accent)] opacity-60"></span>
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]"></span>
              </span>
              Available for opportunities
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <dl className="mt-16 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[var(--color-border)] pt-8 sm:grid-cols-4">
            <div>
              <dt className="text-mono">Based in</dt>
              <dd className="mt-1.5 text-sm text-[var(--color-fg)]">
                {site.location}
              </dd>
            </div>
            <div>
              <dt className="text-mono">Stack</dt>
              <dd className="mt-1.5 text-sm text-[var(--color-fg)]">
                React, TypeScript, Next.js
              </dd>
            </div>
            <div>
              <dt className="text-mono">Focus</dt>
              <dd className="mt-1.5 text-sm text-[var(--color-fg)]">
                Design-engineering
              </dd>
            </div>
            <div>
              <dt className="text-mono">Email</dt>
              <dd className="mt-1.5 text-sm text-[var(--color-fg)]">
                {site.email}
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
