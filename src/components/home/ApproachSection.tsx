import { CheckCircle2 } from 'lucide-react';
import { PRINCIPLES } from '@/content';

export default function ApproachSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary-600">Our approach</p>
          <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">How We Work</h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">Combining local expertise with global standards.</p>
        </div>
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PRINCIPLES.map((p) => (
            <li key={p.title} className="rounded-xl border border-gray-200 bg-white p-8">
              <CheckCircle2 className="mb-4 text-primary-600" size={32} aria-hidden="true" />
              <h3 className="mb-3 text-xl font-bold text-gray-900">{p.title}</h3>
              <p className="text-gray-600">{p.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
