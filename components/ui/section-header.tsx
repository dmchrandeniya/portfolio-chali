import type { ReactNode } from 'react';

type SectionHeaderProps = {
  index: string;
  title: string;
  description?: string;
  action?: ReactNode;
};

export function SectionHeader({
  index,
  title,
  description,
  action,
}: SectionHeaderProps) {
  return (
    <div className="mb-12 flex items-end justify-between gap-6 border-b border-[var(--color-border)] pb-6">
      <div>
        <span className="text-mono">{index}</span>
        <h2 className="text-serif mt-2 text-3xl text-[var(--color-fg)] sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mt-3 max-w-xl text-sm text-[var(--color-fg-muted)]">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
