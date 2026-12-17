'use client';

import Image from 'next/image';
import { type ReactNode, useState } from 'react';
import {
  FaBars,
  FaCalendarAlt,
  FaChevronDown,
  FaFacebookF,
  FaTimes,
  FaWhatsapp,
} from 'react-icons/fa';
import {
  bbbProfileHref,
  businessName,
  businessPhoneDisplay,
  businessPhoneHref,
  facebookHref,
  whatsappHref,
} from '../siteConfig';
import {
  areaLinks,
  companyLinks,
  type NavLink,
  sectionLinks,
} from './navigationData';

function NavAnchor({
  href,
  className,
  onClick,
  children,
}: {
  href: string;
  className: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <a href={href} className={className} onClick={onClick}>
      {children}
    </a>
  );
}

function DesktopDropdown({
  label,
  links,
}: {
  label: string;
  links: NavLink[];
}) {
  return (
    <li className="group relative">
      <button
        type="button"
        className="flex items-center gap-2 font-heading text-sm font-black whitespace-nowrap text-[#dddddd] transition group-focus-within:text-[#e4ad42] hover:text-[#e4ad42]"
      >
        {label}
        <FaChevronDown aria-hidden="true" className="text-xs" />
      </button>
      <div className="invisible absolute left-0 z-50 mt-5 min-w-64 border-t-2 border-[#e4ad42] bg-[#0c0d0e] p-2 opacity-0 shadow-[0_18px_45px_rgba(0,0,0,0.32)] transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        {links.map((link) => (
          <NavAnchor
            key={`${link.label}-${link.href}`}
            href={link.href}
            className="block px-4 py-3 text-sm font-semibold text-[#dddddd] transition hover:bg-[#1f2124] hover:text-[#e4ad42]"
          >
            {link.label}
          </NavAnchor>
        ))}
      </div>
    </li>
  );
}

export default function Topbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const close = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0c0d0e] text-[#dddddd] shadow-[0_12px_32px_rgba(0,0,0,0.35)]">
      <div className="hidden border-b border-white/10 bg-[#1f2124] px-6 py-2 lg:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <p className="text-sm">
            Custom Carpentry & Fine Finish Carpentry · Serving Clients Since
            2014
          </p>
          <div className="flex items-center gap-4 text-[#e4ad42]">
            <a
              href={facebookHref}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="transition hover:text-[#dddddd]"
            >
              <FaFacebookF aria-hidden="true" />
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              aria-label="Whatsapp"
              className="transition hover:text-[#dddddd]"
            >
              <FaWhatsapp aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <nav className="px-4 py-3 sm:px-6 lg:px-8" aria-label="Main">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <a
            href="#top"
            className="flex w-[190px] shrink-0 items-center gap-2 xl:w-[230px]"
          >
            <Image
              src="/logo.jpg"
              alt="Gold Lion Painting Inc logo"
              width={96}
              height={96}
              className="h-12 w-12 rounded-full object-cover xl:h-14 xl:w-14"
            />
            <span className="font-heading text-xs leading-tight font-black text-[#e4ad42] uppercase xl:text-sm">
              {businessName}
            </span>
          </a>

          <ul className="hidden items-center gap-5 lg:flex xl:gap-7">
            <DesktopDropdown label="Carpentry Services" links={sectionLinks} />
            <DesktopDropdown label="Areas" links={areaLinks} />
            <DesktopDropdown label="Company" links={companyLinks} />
            <li>
              <a
                href="#faq"
                className="font-heading text-sm font-black text-[#dddddd] transition hover:text-[#e4ad42]"
              >
                FAQ
              </a>
            </li>
          </ul>

          <div className="hidden items-center gap-3 lg:flex xl:gap-4">
            <a
              href={bbbProfileHref}
              target="_blank"
              rel="noreferrer"
              aria-label="Gold Lion Painting Inc BBB profile"
              className="inline-flex shrink-0 items-center rounded-full border border-white/15 bg-white px-3 py-1.5 transition hover:border-[#e4ad42] hover:bg-[#f3f3f3]"
            >
              <Image
                src="/bbb_logo.png"
                alt="BBB Accredited Business"
                width={96}
                height={96}
                className="h-10 w-10 object-contain"
              />
            </a>
            <a
              href="#estimate"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#d90000] px-4 py-3 text-sm font-bold whitespace-nowrap text-white shadow-[0_0_18px_rgba(0,0,0,0.45)] transition hover:bg-[#e4ad42] hover:text-[#0c0d0e] xl:px-5"
            >
              <FaCalendarAlt aria-hidden="true" />
              Free Estimate
            </a>
            <a
              href={businessPhoneHref}
              className="shrink-0 font-heading text-base font-black whitespace-nowrap text-[#dddddd] transition hover:text-[#e4ad42] xl:text-lg"
            >
              {businessPhoneDisplay}
            </a>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full border border-[#e4ad42]/45 p-3 text-[#dddddd] transition hover:bg-[#1f2124] lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((value) => !value)}
          >
            {mobileOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
          </button>
        </div>
      </nav>

      {mobileOpen ? (
        <div
          id="mobile-menu"
          className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-white/10 bg-[#0c0d0e] px-4 py-5 sm:px-6 lg:hidden"
        >
          <div className="mx-auto max-w-6xl space-y-6">
            <MobileSection
              title="Carpentry Services"
              links={sectionLinks}
              onClick={close}
            />
            <MobileSection title="Areas" links={areaLinks} onClick={close} />
            <MobileSection
              title="Company"
              links={companyLinks}
              onClick={close}
            />
            <a
              href="#estimate"
              onClick={close}
              className="block rounded-full bg-[#d90000] px-5 py-4 text-center font-bold text-white"
            >
              Request Your Free Estimate
            </a>
            <a
              href={businessPhoneHref}
              className="block rounded-full border-2 border-[#e4ad42] px-5 py-4 text-center font-bold text-[#e4ad42]"
            >
              Call {businessPhoneDisplay}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}

function MobileSection({
  title,
  links,
  onClick,
}: {
  title: string;
  links: NavLink[];
  onClick: () => void;
}) {
  return (
    <div>
      <p className="mb-3 text-xs font-bold text-[#e4ad42] uppercase">{title}</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {links.map((link) => (
          <NavAnchor
            key={`${link.label}-${link.href}`}
            href={link.href}
            onClick={onClick}
            className="border border-white/10 bg-[#1f2124] px-4 py-3 text-sm font-semibold text-[#dddddd] transition hover:border-[#e4ad42] hover:text-[#e4ad42]"
          >
            {link.label}
          </NavAnchor>
        ))}
      </div>
    </div>
  );
}
