import { cityPageHref } from '../components/navigationData';
import { bbbProfileHref, googleReviewsHref, mainSiteUrl } from '../siteConfig';

// The PDF asks to link only verified pages. Labels without a known page
// (for example Longboat Key or Bird Key) render as plain text.
const labelHref: Record<string, string> = {
  ...cityPageHref,
  Home: mainSiteUrl,
  'About Us': `${mainSiteUrl}/about-us`,
  Warranty: `${mainSiteUrl}/warranty-service`,
  'Contact Us': '#estimate',
  'Free Estimate': '#estimate',
  'Google Reviews': googleReviewsHref,
  BBB: bbbProfileHref,
  'Interior Painting': `${mainSiteUrl}/interior-painting`,
  'Exterior Painting': `${mainSiteUrl}/exterior-painting`,
  'Cabinet Painting': `${mainSiteUrl}/cabinet-painting`,
  'Custom Carpentry': '#top',
  'Fireplace Walls': '#fireplace-media-walls',
  'Accent Walls': '#accent-walls',
  'Cabinet Installation': '#cabinets',
  'Fine Finish Carpentry': '#fine-finish',
  'Fine Carpentry': '#fine-finish',
  Baseboards: '#trim',
  'Wood Staining': '#finishing',
};

export function resolveInterlink(label: string) {
  return labelHref[label];
}

export function isExternalHref(href: string) {
  return href.startsWith('http');
}

// Cities named inside the copy that should become contextual links.
export const linkableCityNames = Object.keys(cityPageHref).toSorted(
  (a, b) => b.length - a.length
);
