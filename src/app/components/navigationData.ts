import { mainSiteUrl } from '../siteConfig';

export type NavLink = { href: string; label: string };

function mainSite(path: string) {
  return `${mainSiteUrl}${path}`;
}

// Sections of this landing page.
export const sectionLinks: NavLink[] = [
  { href: '#fireplace-media-walls', label: 'Fireplace & Media Walls' },
  { href: '#accent-walls', label: 'Accent Walls & Paneling' },
  { href: '#wood-ceilings', label: 'Interior Wood Ceilings' },
  { href: '#exterior-ceilings', label: 'Lanais & Porch Ceilings' },
  { href: '#staircases', label: 'Staircase Molding' },
  { href: '#fine-finish', label: 'Fine Finish Carpentry' },
  { href: '#trim', label: 'Baseboards & Crown Molding' },
  { href: '#cabinets', label: 'Cabinet Installation' },
  { href: '#built-ins', label: 'Built-Ins & Shelving' },
  { href: '#finishing', label: 'Painting & Staining' },
];

// Pages that already exist on the main Gold Lion Painting site.
export const serviceLinks: NavLink[] = [
  { href: mainSite('/interior-painting'), label: 'Interior Painting' },
  { href: mainSite('/exterior-painting'), label: 'Exterior Painting' },
  { href: mainSite('/cabinet-painting'), label: 'Cabinet Painting' },
];

export const areaLinks: NavLink[] = [
  { href: mainSite('/sarasota'), label: 'Sarasota' },
  { href: mainSite('/bradenton'), label: 'Bradenton' },
  { href: mainSite('/lakewood-ranch'), label: 'Lakewood Ranch' },
  { href: mainSite('/siesta-key'), label: 'Siesta Key' },
  { href: mainSite('/ana-maria'), label: 'Anna Maria Island' },
  { href: mainSite('/holmes-beach'), label: 'Holmes Beach' },
  { href: mainSite('/venice'), label: 'Venice' },
  { href: mainSite('/parrish'), label: 'Parrish' },
  { href: mainSite('/palmetto'), label: 'Palmetto' },
  { href: mainSite('/ellenton'), label: 'Ellenton' },
];

export const companyLinks: NavLink[] = [
  { href: mainSiteUrl, label: 'Home' },
  { href: mainSite('/about-us'), label: 'About Us' },
  { href: mainSite('/warranty-service'), label: 'Warranty' },
  { href: mainSite('/contact-us'), label: 'Contact Us' },
];

// City names used in the copy that have a page on the main site.
export const cityPageHref: Record<string, string> = {
  Sarasota: mainSite('/sarasota'),
  Bradenton: mainSite('/bradenton'),
  'Lakewood Ranch': mainSite('/lakewood-ranch'),
  'Siesta Key': mainSite('/siesta-key'),
  'Anna Maria': mainSite('/ana-maria'),
  'Anna Maria Island': mainSite('/ana-maria'),
  'Holmes Beach': mainSite('/holmes-beach'),
  Venice: mainSite('/venice'),
  Parrish: mainSite('/parrish'),
  Palmetto: mainSite('/palmetto'),
  Ellenton: mainSite('/ellenton'),
};
