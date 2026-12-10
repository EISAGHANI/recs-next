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
    <section className={cn('py-16', className)}>
      <div className="container mx-auto max-w-6xl px-4">
        {title && <h2 className="mb-8 text-3xl font-bold text-gray-900">{title}</h2>}
        {children}
      </div>
    </section>
  );
}
