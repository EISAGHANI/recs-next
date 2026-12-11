import { Download, FileText } from 'lucide-react';
import type { CompanyDocument } from '@/content/types';

export default function DocumentList({ documents }: { documents: CompanyDocument[] }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {documents.map((d) => (
        <li key={d.href} className="flex flex-col rounded-xl border border-gray-200 bg-white p-6">
          <FileText size={28} className="mb-4 text-primary-700" aria-hidden="true" />
          <h3 className="text-lg font-semibold text-gray-900">{d.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-700">{d.description}</p>
          <a
            href={d.href}
            download
            className="mt-6 inline-flex items-center gap-2 self-start border-b border-primary-900 pb-0.5 font-semibold text-primary-900 hover:border-secondary-500"
          >
            <Download size={16} aria-hidden="true" />
            Download PDF<span className="sr-only">: {d.title}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
