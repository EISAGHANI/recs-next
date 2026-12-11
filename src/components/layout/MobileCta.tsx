'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail } from 'lucide-react';
import { CONTACT_PATH } from '@/content';

/** Sticky "Get in touch" bar for phones and tablets; hidden on the contact page itself. */
export default function MobileCta() {
  const pathname = usePathname();
  if (pathname === CONTACT_PATH) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 p-3 backdrop-blur lg:hidden">
      <Link
        href={CONTACT_PATH}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-primary-900 px-5 py-3 font-semibold text-white transition-colors hover:bg-primary-700"
      >
        <Mail size={18} aria-hidden="true" /> Get in touch
      </Link>
    </div>
  );
}
