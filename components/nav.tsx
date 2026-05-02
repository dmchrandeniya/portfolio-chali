import Link from 'next/link';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { site } from '@/lib/content';

const navItems = [
  { href: '/#about', label: 'About' },
  { href: '/#work', label: 'Work' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#contact', label: 'Contact' },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-bg)]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--color-fg)] text-[13px] font-medium text-[var(--color-bg)]">
            {`${site.name.split(' ')[0][0] || ''}${site.name.split(' ')[1][0] || ''}`}
          </div>
          <span className="text-sm font-medium tracking-tight">
            {site.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 sm:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-fg)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <ThemeToggle />
      </div>
    </header>
  );
}
