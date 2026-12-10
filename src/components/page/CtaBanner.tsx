import Link from 'next/link';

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
    <section className="bg-primary-700 text-white">
      <div className="container mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-16 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl font-bold">{title}</h2>
          <p className="mt-2 max-w-2xl text-primary-100">{text}</p>
        </div>
        <Link
          href={href}
          className="shrink-0 rounded-full bg-white px-8 py-3 font-semibold text-primary-700 transition hover:bg-primary-50"
        >
          {cta}
        </Link>
      </div>
    </section>
  );
}
