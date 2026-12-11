import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { COMPANY } from '@/content';

export default function AboutSection() {
  const [lead, ...rest] = COMPANY.intro;
  return (
    <section className="bg-white py-14 md:py-28">
      <div className="container mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">Who we are</p>
          <h2 className="section-title">Credible evidence for better decisions</h2>
          <Image
            src="/recs-banner.png"
            alt="RECS logo: Research, Evaluation and Consultancy Services"
            width={1138}
            height={145}
            className="mt-8 h-auto w-full max-w-md"
          />
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-gray-600 lg:col-span-7">
          <p className="text-xl leading-relaxed text-primary-900 md:text-2xl">{lead}</p>
          {rest.map((p) => (
            <p key={p} className="hidden md:block">
              {p}
            </p>
          ))}
          <Link
            href="/about"
            className="inline-flex items-center gap-2 border-b border-primary-900 pb-0.5 font-semibold text-primary-900 hover:border-secondary-500"
          >
            About RECS <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
