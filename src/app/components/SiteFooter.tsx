import Image from 'next/image';
import { type ReactNode } from 'react';
import { type IconType } from 'react-icons';
import {
  FaCheckCircle,
  FaFacebookF,
  FaHammer,
  FaMapMarkedAlt,
  FaPaintRoller,
  FaWhatsapp,
} from 'react-icons/fa';
import {
  bbbProfileHref,
  businessEmail,
  businessHours,
  businessName,
  businessPhoneDisplay,
  businessPhoneHref,
  facebookHref,
  googleRatingValue,
  googleReviewCount,
  googleReviewsHref,
  mainSiteUrl,
  whatsappHref,
} from '../siteConfig';
import { areaLinks, sectionLinks, serviceLinks } from './navigationData';

const socialLinks = [
  { href: facebookHref, label: 'Facebook', icon: FaFacebookF },
  { href: whatsappHref, label: 'Whatsapp', icon: FaWhatsapp },
];

// Footer navigation from the PDF: Home | About Us | Interior Painting |
// Exterior Painting | Cabinet Painting | Carpentry | Warranty | Reviews | BBB |
// Contact | Privacy Policy. The main site has no privacy policy page yet.
const quickLinks = [
  { href: mainSiteUrl, label: 'Home' },
  { href: `${mainSiteUrl}/about-us`, label: 'About Us' },
  { href: '#top', label: 'Carpentry' },
  { href: `${mainSiteUrl}/warranty-service`, label: 'Warranty' },
  { href: googleReviewsHref, label: 'Reviews' },
  { href: bbbProfileHref, label: 'BBB' },
  { href: '#estimate', label: 'Contact' },
];

export default function SiteFooter() {
  return (
    <footer className="bg-[#1f2124] px-6 py-16 text-[#dddddd] lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-5 text-center lg:text-left">
          <a href="#top" className="mx-auto block max-w-[260px] lg:mx-0">
            <span className="inline-flex items-center justify-center gap-3 lg:justify-start">
              <Image
                src="/logo.jpg"
                alt={`${businessName} logo`}
                width={96}
                height={96}
                className="h-16 w-16 rounded-full object-cover"
              />
              <span className="font-heading text-sm leading-tight font-black text-[#e4ad42] uppercase">
                {businessName}
              </span>
            </span>
          </a>
          <a
            href={businessPhoneHref}
            className="block font-display text-lg font-bold text-[#dddddd] transition hover:text-[#e4ad42]"
          >
            {businessPhoneDisplay}
          </a>
          <a
            href={`mailto:${businessEmail}`}
            className="block text-sm transition hover:text-[#e4ad42]"
          >
            {businessEmail}
          </a>
          <div className="flex justify-center gap-3 lg:justify-start">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e4ad42]/35 text-[#e4ad42] transition hover:bg-[#e4ad42] hover:text-[#0c0d0e]"
                >
                  <Icon aria-hidden="true" />
                </a>
              );
            })}
          </div>
          <a
            href={googleReviewsHref}
            target="_blank"
            rel="noreferrer"
            className="mx-auto block max-w-[180px] text-center lg:mx-0 lg:text-left"
          >
            <span className="block font-heading text-3xl font-black text-[#e4ad42]">
              {googleRatingValue}
            </span>
            <span className="block text-sm">
              Google rating from {googleReviewCount} reviews
            </span>
          </a>
          <div className="text-sm leading-7">
            <p className="font-display font-bold text-[#e4ad42]">
              Hours Of Operation
            </p>
            <p>{businessHours}</p>
          </div>
        </div>

        <FooterColumn title="Carpentry Services">
          {sectionLinks.map((link) => (
            <FooterLink key={link.href} href={link.href} icon={FaHammer}>
              {link.label}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Quick Links">
          {quickLinks.map((link) => (
            <FooterLink key={link.label} href={link.href} icon={FaCheckCircle}>
              {link.label}
            </FooterLink>
          ))}
          {serviceLinks.map((link) => (
            <FooterLink key={link.href} href={link.href} icon={FaPaintRoller}>
              {link.label}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Locations">
          {areaLinks.map((link) => (
            <FooterLink key={link.href} href={link.href} icon={FaMapMarkedAlt}>
              {link.label}
            </FooterLink>
          ))}
        </FooterColumn>
      </div>
      <p className="mx-auto mt-12 max-w-6xl border-t border-white/10 pt-6 text-center text-xs text-[#dddddd]/70">
        © {businessName}. Custom carpentry, fine finish carpentry and
        professional painting in Sarasota County and Manatee County, FL.
      </p>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div>
      <h2 className="text-center font-display text-lg font-bold text-[#e4ad42] lg:text-left">
        {title}
      </h2>
      <div className="mx-auto mt-3 h-px w-24 bg-[#dddddd]/70 lg:mx-0" />
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  icon: Icon,
  children,
}: {
  href: string;
  icon: IconType;
  children: ReactNode;
}) {
  const external = href.startsWith('http');
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
        className="flex items-center justify-center gap-3 text-sm text-[#dddddd] transition hover:text-[#e4ad42] lg:justify-start"
      >
        <Icon aria-hidden="true" className="shrink-0 text-[#e4ad42]" />
        <span>{children}</span>
      </a>
    </li>
  );
}
