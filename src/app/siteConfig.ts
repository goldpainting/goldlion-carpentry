// Business facts shared with the main Gold Lion Painting site.
export const mainSiteUrl = 'https://lionpaintingservicesfl.com';
// This preview ships as a standalone landing; once it moves into the main
// site it will live at `${mainSiteUrl}/custom-carpentry`.
export const canonicalUrl = `${mainSiteUrl}/custom-carpentry`;

// Keep the preview out of search results until the client approves it.
export const allowIndexing = false;

export const googlePlaceId = 'ChIJ5yU-xi7mpU8RMXnmlQp3LeI';
export const googleMapsHref = `https://www.google.com/maps/search/?api=1&query=Gold%20Lion%20Painting%20Inc&query_place_id=${googlePlaceId}`;
export const googleReviewsHref = googleMapsHref;
export const googleRatingValue = '4.9';
export const googleReviewCount = '133';
export const bbbProfileHref =
  'https://www.bbb.org/us/fl/sarasota/profile/exterior-house-painting/gold-lion-painting-inc-0653-90441372';
export const facebookHref =
  'https://www.facebook.com/p/Gold-Lion-Painting-Inc-100094745400171/';
export const whatsappHref = 'https://wa.me/19414625894';

export const businessName = 'Gold Lion Painting Inc';
export const businessPhone = '+1-941-462-5894';
export const businessPhoneDisplay = '(941) 462-5894';
export const businessPhoneHref = 'tel:9414625894';
export const businessEmail = 'Goldlionpainting@gmail.com';
export const businessHours = 'Monday - Sunday, 6 am - 10 pm';

export const businessAddress = {
  '@type': 'PostalAddress',
  addressLocality: 'Sarasota',
  addressRegion: 'FL',
  postalCode: '34243',
  addressCountry: 'US',
};

export const serviceAreaNames = [
  'Sarasota',
  'Bradenton',
  'Lakewood Ranch',
  'Siesta Key',
  'Longboat Key',
  'Anna Maria Island',
  'Holmes Beach',
  'Venice',
  'Nokomis',
  'Osprey',
  'University Park',
  'Parrish',
  'Palmetto',
  'Ellenton',
];
