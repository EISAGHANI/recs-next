import { STATS } from '@/content';

export default function ImpactSection() {
  if (STATS.length === 0) return null;

  return (
    <section className="py-20 bg-primary-600 text-white">
      <div className="container mx-auto max-w-6xl px-4">
        <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">Our Impact</h2>
        <dl className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="text-primary-100">{s.label}</dt>
              <dd className="mb-2 text-4xl font-bold md:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
