"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { projects } from "@/lib/content";

export function Work() {
  return (
    <section id="work" className="border-b border-[var(--color-border)]">
      <div className="mx-auto max-w-5xl px-6 py-24 sm:px-8">
        <Reveal>
          <SectionHeader
            index="03 — Selected Work"
            title="Things I've shipped."
            description="A small selection of projects I've designed and built. Each links to a deeper case study."
          />
        </Reveal>

        <ul className="-mx-3">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.05} as="li">
              <Link
                href={`/work/${project.slug}`}
                className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-6 border-b border-[var(--color-border)] px-3 py-6 transition-colors hover:bg-[var(--color-bg-subtle)] sm:grid-cols-[60px_1fr_120px_140px]"
              >
                <span className="font-mono text-xs text-[var(--color-fg-subtle)]">
                  {project.index}
                </span>

                <div className="min-w-0">
                  <h3 className="text-base font-medium text-[var(--color-fg)] transition-colors group-hover:text-[var(--color-fg)]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--color-fg-muted)]">
                    {project.summary}
                  </p>
                </div>

                <span className="hidden font-mono text-xs text-[var(--color-fg-muted)] sm:block">
                  {project.year}
                </span>

                <motion.span
                  className="hidden items-center justify-end gap-1.5 text-sm text-[var(--color-fg-muted)] transition-colors group-hover:text-[var(--color-fg)] sm:flex"
                  whileHover={{ x: 2 }}
                >
                  Case study
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
