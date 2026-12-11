'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import { DESKTOP_HIDDEN, NAVIGATION } from '@/content';
import type { NavItem } from '@/content/types';
import { cn } from '@/lib/utils';

interface NavigationProps {
  isMobile?: boolean;
  onClose?: () => void;
}

function isActive(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

const menuId = (item: NavItem) => `nav-${item.href.replace(/\W+/g, '-')}-menu`;

export default function Navigation({ isMobile = false, onClose }: NavigationProps) {
  const pathname = usePathname() ?? '/';
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState<Set<string>>(new Set());
  const toggles = useRef<Record<string, HTMLButtonElement | null>>({});

  const toggle = (href: string) => setOpen((cur) => (cur === href ? null : href));
  const toggleMobile = (href: string) =>
    setMobileOpen((cur) => {
      const next = new Set(cur);
      if (next.has(href)) next.delete(href);
      else next.add(href);
      return next;
    });
  const closeAndFocus = (href: string) => {
    setOpen(null);
    toggles.current[href]?.focus();
  };
  const handleLinkClick = () => {
    setOpen(null);
    onClose?.();
  };

  if (isMobile) {
    return (
      <nav aria-label="Main">
        <ul className="flex flex-col">
          {NAVIGATION.map((item) => (
            <li key={item.href} className="border-b border-gray-100 last:border-0">
              <div className="flex items-center justify-between">
                <Link
                  href={item.href}
                  onClick={handleLinkClick}
                  aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                  className={cn(
                    'block flex-1 px-4 py-3 font-medium',
                    isActive(pathname, item.href) ? 'text-primary-700' : 'text-gray-800',
                  )}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <button
                    type="button"
                    aria-label={`${item.label} menu`}
                    aria-expanded={mobileOpen.has(item.href)}
                    aria-controls={menuId(item)}
                    onClick={() => toggleMobile(item.href)}
                    className="px-4 py-3 text-gray-600"
                  >
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className={cn('transition-transform', mobileOpen.has(item.href) && 'rotate-180')}
                    />
                  </button>
                )}
              </div>
              {item.children && mobileOpen.has(item.href) && (
                <ul id={menuId(item)} className="pb-2 pl-4">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        onClick={handleLinkClick}
                        aria-current={pathname === child.href ? 'page' : undefined}
                        className="block px-4 py-2 text-gray-600 hover:text-primary-700"
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
    );
  }

  return (
    <nav aria-label="Main">
      <ul className="flex items-center gap-1">
        {NAVIGATION.filter((item) => !DESKTOP_HIDDEN.has(item.href)).map((item) => (
          <li
            key={item.href}
            className="relative"
            onMouseEnter={item.children ? () => setOpen(item.href) : undefined}
            onMouseLeave={item.children ? () => setOpen(null) : undefined}
            onKeyDown={
              item.children
                ? (e) => {
                    if (e.key === 'Escape' && open === item.href) closeAndFocus(item.href);
                  }
                : undefined
            }
            onBlur={
              item.children
                ? (e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(null);
                  }
                : undefined
            }
          >
            <div className="flex items-center">
              <Link
                href={item.href}
                onClick={handleLinkClick}
                aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                className={cn(
                  'rounded-md px-2 py-2 text-sm font-medium transition-colors',
                  isActive(pathname, item.href) ? 'text-primary-700' : 'text-gray-700 hover:text-primary-700',
                )}
              >
                {item.label}
              </Link>
              {item.children && (
                <button
                  type="button"
                  ref={(el) => {
                    toggles.current[item.href] = el;
                  }}
                  aria-label={`${item.label} menu`}
                  aria-expanded={open === item.href}
                  aria-controls={menuId(item)}
                  onClick={() => toggle(item.href)}
                  className="rounded-md p-1 text-gray-500 hover:text-primary-700"
                >
                  <ChevronDown
                    size={16}
                    aria-hidden="true"
                    className={cn('transition-transform', open === item.href && 'rotate-180')}
                  />
                </button>
              )}
            </div>
            {item.children && open === item.href && (
              <ul
                id={menuId(item)}
                className="absolute left-0 top-full z-50 min-w-56 rounded-lg border border-gray-100 bg-white py-2 shadow-lg"
              >
                {item.children.map((child) => (
                  <li key={child.href}>
                    <Link
                      href={child.href}
                      onClick={handleLinkClick}
                      aria-current={pathname === child.href ? 'page' : undefined}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-700"
                    >
                      {child.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
