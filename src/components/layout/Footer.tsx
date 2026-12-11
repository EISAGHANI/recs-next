import Image from 'next/image';
import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import SiteCredit from '@/components/layout/SiteCredit';
import EnquiryBox from '@/components/ui/EnquiryBox';
import { telHref } from '@/lib/utils';
import { COMPANY, FOOTER_GROUPS, PRIVACY_LINK } from '@/content';


export default function Footer() {
  return (
    <footer className="bg-primary-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="rounded-lg bg-white p-1.5">
                <Image src="/recs-logo.png" alt="" width={40} height={38} />
              </span>
              <p className="text-lg font-bold leading-tight">{COMPANY.name}</p>
            </div>
            <p className="mt-3 text-primary-100/70">{COMPANY.tagline}</p>
            <ul className="mt-6 space-y-3 text-primary-100/90">
              {COMPANY.offices.map((o) => (
                <li key={o.country} className="flex items-start gap-3">
                  <MapPin size={18} className="mt-1 shrink-0 text-secondary-500" aria-hidden="true" />
                  <span>
                    <span className="font-semibold text-white">{o.city}:</span> {o.address}
                  </span>
                </li>
              ))}
              <li className="flex items-start gap-3">
                <Mail size={18} className="mt-1 shrink-0 text-secondary-500" aria-hidden="true" />
                <span className="flex flex-col">
                  {COMPANY.emails.map((e) => (
                    <a key={e} href={`mailto:${e}`} className="py-1 hover:text-white">
                      {e}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={18} className="mt-1 shrink-0 text-secondary-500" aria-hidden="true" />
                <span className="flex flex-col">
                  {COMPANY.phones.map((p) => (
                    <a key={p} href={telHref(p)} className="py-1 hover:text-white">
                      {p}
                    </a>
                  ))}
                </span>
              </li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-4">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title}>
                <h2 className="mb-4 font-semibold">{group.title}</h2>
                <ul className="space-y-0.5 text-sm">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="inline-block py-1.5 text-primary-100/70 hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="lg:col-span-4">
            <EnquiryBox />
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-8 text-center text-sm text-primary-100/70 md:flex-row md:items-center md:justify-between md:text-left">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY.name}. Registered in Pakistan and Kenya.{' '}
            <Link href={PRIVACY_LINK.href} className="whitespace-nowrap underline-offset-4 hover:text-white hover:underline">
              {PRIVACY_LINK.label}
            </Link>
          </p>
          <SiteCredit />
        </div>
      </div>
    </footer>
  );
}
