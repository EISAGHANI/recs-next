import { Compass, Gem, Leaf } from 'lucide-react';
import { COMPANY } from '@/content';

export default function ValuesSection() {
  const items = [
    { title: 'Our Vision', text: COMPANY.vision, Icon: Compass },
    { title: 'Our Values', text: COMPANY.values, Icon: Gem },
    { title: 'Our Commitment', text: COMPANY.commitment, Icon: Leaf },
  ];
  return (
    <section className="bg-primary-900 py-20 text-white">
      <ul className="container mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 md:grid-cols-3">
        {items.map(({ title, text, Icon }) => (
          <li key={title}>
            <Icon className="mb-4 text-secondary-400" size={32} aria-hidden="true" />
            <h2 className="mb-3 text-xl font-bold">{title}</h2>
            <p className="leading-relaxed text-primary-100">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
