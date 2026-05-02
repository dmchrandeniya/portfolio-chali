'use client';

import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';
import { SectionHeader } from '@/components/ui/section-header';
import { site } from '@/lib/content';

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const payload = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      message: formData.get('message') as string,
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error('Send failed');
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      // show toast/error state
    }
  };

  return (
    <section id="contact" className="border-b border-[var(--color-border)]">
      <div className="mx-auto max-w-5xl px-6 py-24 sm:px-8">
        <Reveal>
          <SectionHeader
            index="06 — Contact"
            title="Let's build something."
            description="I'm currently open to frontend roles. If you're hiring or have a project in mind, I'd love to hear from you."
          />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <div className="space-y-6">
              <div>
                <p className="text-mono">Email</p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-2 inline-flex items-center gap-1.5 text-base text-[var(--color-fg)] underline-offset-4 hover:underline"
                >
                  {site.email}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div>
                <p className="text-mono">Response time</p>
                <p className="mt-2 text-sm text-[var(--color-fg-muted)]">
                  Usually within 24 hours.
                </p>
              </div>

              <div>
                <p className="text-mono">Elsewhere</p>
                <ul className="mt-2 space-y-1.5">
                  <li>
                    <a
                      href={site.social.github}
                      className="text-sm text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]"
                    >
                      GitHub →
                    </a>
                  </li>
                  <li>
                    <a
                      href={site.social.linkedin}
                      className="text-sm text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]"
                    >
                      LinkedIn →
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-subtle)] p-6"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-mono">Name</span>
                  <input
                    name="name"
                    required
                    className="mt-2 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2.5 text-sm text-[var(--color-fg)] outline-none transition-colors focus:border-[var(--color-fg)]"
                  />
                </label>
                <label className="block">
                  <span className="text-mono">Email</span>
                  <input
                    name="email"
                    type="email"
                    required
                    className="mt-2 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2.5 text-sm text-[var(--color-fg)] outline-none transition-colors focus:border-[var(--color-fg)]"
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-mono">Message</span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="mt-2 w-full resize-none rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2.5 text-sm text-[var(--color-fg)] outline-none transition-colors focus:border-[var(--color-fg)]"
                />
              </label>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-md bg-[var(--color-fg)] px-5 py-2.5 text-sm font-medium text-[var(--color-bg)] transition-opacity hover:opacity-90"
              >
                {submitted ? (
                  <>
                    <Check className="h-3.5 w-3.5" /> Sent
                  </>
                ) : (
                  <>
                    Send message <ArrowUpRight className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
