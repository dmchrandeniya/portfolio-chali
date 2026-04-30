import Link from "next/link";
import { Github, Linkedin, Twitter } from "lucide-react";
import { site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] mt-24">
      <div className="mx-auto max-w-5xl px-6 py-10 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-[var(--color-fg)]">
              © {new Date().getFullYear()} {site.fullName}
            </p>
            <p className="mt-1 text-xs text-[var(--color-fg-muted)]">
              Built with Next.js, Tailwind, and a stubborn attention to detail.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={site.social.github}
              aria-label="GitHub"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--color-border)] text-[var(--color-fg-muted)] transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-fg)]"
            >
              <Github className="h-3.5 w-3.5" />
            </Link>
            <Link
              href={site.social.linkedin}
              aria-label="LinkedIn"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--color-border)] text-[var(--color-fg-muted)] transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-fg)]"
            >
              <Linkedin className="h-3.5 w-3.5" />
            </Link>
            <Link
              href={site.social.twitter}
              aria-label="Twitter"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--color-border)] text-[var(--color-fg-muted)] transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-fg)]"
            >
              <Twitter className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
