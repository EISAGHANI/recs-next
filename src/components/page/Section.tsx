import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Standard vertical rhythm + width for inner-page content blocks. */
export default function Section({
  title,
  children,
  className,
}: {
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn('py-16 md:py-24', className)}>
      <div className="container mx-auto max-w-6xl px-4">
        {title && <h2 className="section-title mb-10">{title}</h2>}
        {children}
      </div>
    </section>
  );
}
