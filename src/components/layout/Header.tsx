'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { COMPANY, CONTACT_PATH } from '@/content';
import Navigation from './Navigation';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile menu whenever the route changes.
  useEffect(() => setIsMobileMenuOpen(false), [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3" aria-label={`${COMPANY.name} home`}>
            <Image src="/recs-logo.png" alt="" width={44} height={42} priority />
            <span className="flex flex-col leading-tight">
              <span className="text-xl font-bold text-primary-900">{COMPANY.shortName}</span>
              <span className="hidden text-xs text-gray-600 sm:block">{COMPANY.name}</span>
            </span>
          </Link>

          <div className="hidden xl:block">
            <Navigation />
          </div>

          <Link
            href={CONTACT_PATH}
            className="hidden rounded-full bg-primary-900 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-700 xl:inline-block"
          >
            Get in touch
          </Link>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            className="p-2 text-gray-900 xl:hidden"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div id="mobile-menu" className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-gray-200 py-2 xl:hidden">
            <Navigation isMobile onClose={() => setIsMobileMenuOpen(false)} />
          </div>
        )}
      </div>
    </header>
  );
}
