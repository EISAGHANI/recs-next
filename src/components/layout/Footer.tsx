import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY, FOOTER_GROUPS } from '@/content';

const isPlaceholder = (value: string) => value.startsWith('[[TODO:');

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <p className="text-xl font-bold">{COMPANY.name}</p>
            <p className="mt-2 text-gray-400">{COMPANY.tagline}</p>
            <ul className="mt-6 space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-primary-400" aria-hidden="true" />
                <span>{COMPANY.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="shrink-0 text-primary-400" aria-hidden="true" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-white">
                  {COMPANY.email}
                </a>
              </li>
              {!isPlaceholder(COMPANY.phone) && (
                <li className="flex items-center gap-3">
                  <Phone size={18} className="shrink-0 text-primary-400" aria-hidden="true" />
                  <a href={`tel:${COMPANY.phone.replace(/[^\d+]/g, '')}`} className="hover:text-white">
                    {COMPANY.phone}
                  </a>
                </li>
              )}
            </ul>
          </div>
          {FOOTER_GROUPS.map((group) => (
            <div key={group.title}>
              <h2 className="mb-4 font-semibold">{group.title}</h2>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-gray-400 hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
