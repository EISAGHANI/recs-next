import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface CtaBannerProps {
  title?: string;
  text?: string;
  href?: string;
  cta?: string;
}

export default function CtaBanner({
  title = 'Have a project in mind?',
  text = 'Tell us what you need to know. We will get back to you to discuss how we can help.',
  href = '/contact',
  cta = 'Talk to us',
}: CtaBannerProps) {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-start gap-8 rounded-3xl bg-primary-900 p-10 text-white md:flex-row md:items-center md:justify-between md:p-14">
          <div>
            <h2 className="text-3xl font-semibold md:text-4xl">{title}</h2>
            <p className="mt-3 max-w-2xl text-lg text-primary-100">{text}</p>
          </div>
          <Link
            href={href}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-secondary-500 px-7 py-3 font-semibold text-primary-900 transition-colors hover:bg-secondary-400"
          >
            {cta} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
