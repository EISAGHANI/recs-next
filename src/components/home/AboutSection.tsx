import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { COMPANY } from '@/content';

export default function AboutSection() {
  const [lead, ...rest] = COMPANY.intro;
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary-600">Who we are</p>
          <h2 className="text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
            Credible evidence for better decisions
          </h2>
          <Image
            src="/recs-banner.png"
            alt="RECS logo: Research, Evaluation and Consultancy Services"
            width={1138}
            height={145}
            className="mt-8 h-auto w-full max-w-md"
          />
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-gray-700 lg:col-span-3">
          <p className="text-xl text-gray-900">{lead}</p>
          {rest.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <Link
            href="/about"
            className="inline-flex items-center gap-2 font-semibold text-primary-700 hover:underline"
          >
            About RECS <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
