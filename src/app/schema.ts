import {
  businessAddress,
  businessEmail,
  businessName,
  businessPhone,
  canonicalUrl,
  googleMapsHref,
  googleRatingValue,
  googleReviewCount,
  mainSiteUrl,
  serviceAreaNames,
} from './siteConfig';

const carpentryServices = [
  'Custom Fireplace & Media Wall Installation',
  'Wood Accent Walls & Architectural Paneling',
  'Interior Wood Ceiling Installation',
  'Exterior Wood Ceilings, Lanais & Covered Porches',
  'Staircase Wall Molding',
  'Fine Finish Carpentry',
  'Baseboard, Crown Molding & Trim Installation',
  'New Kitchen Cabinet Installation',
  'Custom Built-Ins & Shelving',
  'Wood Painting, Staining & Finishing',
];

export function buildCarpentrySchema(description: string, image: string) {
  const business = {
    '@type': ['HousePainter', 'GeneralContractor'],
    '@id': `${mainSiteUrl}/#housepainter`,
    name: businessName,
    url: mainSiteUrl,
    telephone: businessPhone,
    email: businessEmail,
    address: businessAddress,
    hasMap: googleMapsHref,
    image: `${mainSiteUrl}/gold-lion-painting-logo-512.png`,
    priceRange: '$$',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: Number(googleRatingValue),
      reviewCount: Number(googleReviewCount),
    },
    areaServed: serviceAreaNames.map((area) => ({
      '@type': 'City',
      name: `${area}, FL`,
    })),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      business,
      {
        '@type': 'Service',
        '@id': `${canonicalUrl}#service`,
        name: 'Custom Carpentry & Fine Finish Carpentry',
        serviceType: 'Custom Carpentry',
        description,
        url: canonicalUrl,
        image: `${mainSiteUrl}${image}`,
        provider: { '@id': business['@id'] },
        areaServed: [
          { '@type': 'AdministrativeArea', name: 'Sarasota County, FL' },
          { '@type': 'AdministrativeArea', name: 'Manatee County, FL' },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Custom Carpentry Services',
          itemListElement: carpentryServices.map((name) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name },
          })),
        },
      },
    ],
  };
}
