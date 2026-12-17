// Copy source: client PDF "Gold_Lion_Landing_Page_Text_SEO.pdf" (18 pages).
// Keep the wording verbatim; change the PDF first and mirror it here.

export type SectionImage = {
  src: string;
  alt: string;
  title: string;
  description: string;
};

export type CarpentrySection = {
  id: string;
  kicker: string;
  title: string;
  paragraphs: string[];
  cta: string;
  interlinks: string[];
  images: SectionImage[];
};

const img = (name: string) => `/carpentry/${name}.webp`;

export const hero = {
  title:
    'Custom Carpentry & Fine Finish Carpentry in Sarasota County and Manatee County, FL',
  tagline:
    'Exceptional Craftsmanship. Architectural Elegance. Beautifully Finished Homes.',
  paragraphs: [
    'Transform your home with custom fireplace walls, designer wood paneling, architectural ceilings, new cabinet installation and fine finish carpentry. Gold Lion Painting Inc. brings decorative installation and professional painting together to create interiors that feel thoughtfully designed and beautifully finished.',
    'From contemporary residences in Bradenton and Lakewood Ranch to waterfront homes in Sarasota, Siesta Key and Longboat Key, we help homeowners select architectural details that complement their property, lifestyle and personal vision.',
    'Enjoy a free in-home estimate, professional project coordination and a detailed written scope. Ask about our five-year workmanship warranty on qualifying services.',
  ],
  image: {
    src: img('custom-carpentry-wood-slat-ceiling-media-wall-sarasota'),
    alt: 'Completed luxury carpentry project with a stained wood slat ceiling and matching media wall',
  },
  interlinks: [
    'Home',
    'Bradenton',
    'Sarasota',
    'Lakewood Ranch',
    'Siesta Key',
    'Longboat Key',
  ],
};

export const trust = {
  title: 'Trusted Local Professionals: Google Reviews & BBB',
  paragraphs: [
    'Choosing a company to work inside your home requires confidence in its workmanship and communication. Gold Lion Painting Inc. welcomes homeowners to explore our customer feedback and learn more about our approach before scheduling a consultation.',
    'Whether you live in Sarasota, Bradenton, University Park or Anna Maria, our goal is to provide a clear estimate, respectful service and careful attention to the details that matter to you.',
  ],
  interlinks: [
    'About Us',
    'Warranty',
    'Google Reviews',
    'BBB',
    'University Park',
    'Anna Maria',
  ],
};

export const serviceSections: CarpentrySection[] = [
  {
    id: 'fireplace-media-walls',
    kicker: 'Fireplace & Media Walls',
    title: 'Custom Fireplace & Media Wall Installation',
    paragraphs: [
      'Create a distinctive centerpiece for your living room with a custom fireplace surround and entertainment wall. We help coordinate decorative wood panels, television recesses, mantels, floating shelves and built-in storage so the entire composition feels intentional rather than assembled from unrelated pieces.',
      'For modern homes in Lakewood Ranch and Waterside, vertical slats and clean lines can complement open floor plans. In Sarasota, Bird Key and Siesta Key, a painted surround or natural wood finish can bring warmth to a coastal interior. Bradenton homeowners can also combine a new feature wall with an interior painting project.',
      'Options include electric fireplace surrounds, floor-to-ceiling media walls, decorative mantels, fluted panels and integrated cabinetry. We consider manufacturer clearances, ventilation and appropriate materials; electrical or gas connections require appropriately qualified trades. We discuss access for equipment and wiring before installation.',
    ],
    cta: 'Request Your Free Fireplace Wall Estimate',
    interlinks: [
      'Accent Walls',
      'Cabinet Installation',
      'Interior Painting',
      'Lakewood Ranch',
      'Sarasota',
      'Bird Key',
      'Siesta Key',
      'Bradenton',
    ],
    images: [
      {
        src: img('fireplace-media-wall-wood-slats-electric-fireplace'),
        alt: 'Finished media wall with dark wood slats, LED lighting and an electric fireplace',
        title: 'Slatted Media Wall',
        description:
          'Vertical slats, a stone-look TV panel and an electric fireplace console.',
      },
      {
        src: img('white-fireplace-wall-geometric-molding-floating-shelves'),
        alt: 'White fireplace wall with geometric molding and floating wood shelves',
        title: 'Fireplace Wall With Floating Shelves',
        description:
          'Geometric molding above the firebox, flanked by built-in cabinets and shelves.',
      },
      {
        src: img('two-story-fireplace-accent-wall-lakewood-ranch'),
        alt: 'Two-story black geometric fireplace accent wall in an open living room',
        title: 'Two-Story Fireplace Feature',
        description:
          'A floor-to-ceiling surround that anchors a tall open-plan living room.',
      },
      {
        src: img('built-in-entertainment-center-shelving'),
        alt: 'White built-in entertainment center with shiplap back panel and open shelving',
        title: 'Built-In Entertainment Wall',
        description:
          'Shiplap TV recess framed by open shelving towers and base cabinets.',
      },
    ],
  },
  {
    id: 'accent-walls',
    kicker: 'Accent Walls & Paneling',
    title: 'Designer Wood Accent Walls & Architectural Paneling',
    paragraphs: [
      'Give an ordinary wall depth and personality with custom decorative carpentry. A carefully planned pattern can highlight a dining room, frame a bedroom headboard, define a home office or create a dramatic entryway. We consider the scale of the room, existing furniture, lighting and the relationship between panels and surrounding trim.',
      'Choose from vertical wood slats, fluted panels, geometric molding, board and batten, picture frame molding, wainscoting and horizontal or vertical shiplap. Painted finishes can create subtle texture or bold contrast, while natural wood brings warmth to contemporary spaces.',
      'In West Bradenton, Palma Sola and Holmes Beach, decorative paneling can refresh established homes. In Palmer Ranch, Osprey and Nokomis, tailored wall designs can complement new flooring and cabinetry. Our installation process emphasizes consistent spacing, clean joints and carefully prepared surfaces.',
    ],
    cta: 'Discuss Your Accent Wall Design',
    interlinks: [
      'Fireplace Walls',
      'Interior Painting',
      'West Bradenton',
      'Holmes Beach',
      'Palmer Ranch',
      'Osprey',
      'Nokomis',
    ],
    images: [
      {
        src: img('blue-geometric-accent-wall-molding'),
        alt: 'Blue accent wall with diagonal geometric molding',
        title: 'Geometric Molding',
        description: 'Diagonal trim layout painted in a single bold color.',
      },
      {
        src: img('arched-wall-panel-molding'),
        alt: 'Arched picture frame panel molding on a blue painted wall',
        title: 'Arched Wall Panels',
        description: 'Repeating arches that add rhythm to a long wall.',
      },
      {
        src: img('bedroom-wood-headboard-accent-wall'),
        alt: 'Bedroom accent wall with a dark wood headboard panel and pendant lights',
        title: 'Headboard Feature Wall',
        description: 'Natural wood framing a bedroom headboard wall.',
      },
      {
        src: img('green-wainscoting-dining-room'),
        alt: 'Dining room with green picture frame wainscoting below wallpaper',
        title: 'Dining Room Wainscoting',
        description:
          'Picture frame wainscoting coordinated with paint and wallpaper.',
      },
      {
        src: img('chevron-wood-accent-wall-installation'),
        alt: 'White chevron molding accent wall during installation',
        title: 'Chevron Pattern Install',
        description: 'Layout and spacing checked before the finish coat.',
      },
      {
        src: img('pink-geometric-molding-accent-wall'),
        alt: 'Pink accent wall with geometric molding in a reading corner',
        title: 'Painted Geometric Paneling',
        description: 'Subtle texture created with molding and a soft color.',
      },
    ],
  },
  {
    id: 'wood-ceilings',
    kicker: 'Interior Wood Ceilings',
    title: 'Custom Interior Wood Ceiling Installation',
    paragraphs: [
      'Architectural ceilings add visual interest to rooms that might otherwise feel unfinished. We install decorative wood treatments such as tongue-and-groove boards, shiplap, slatted panels, tray ceiling enhancements and nonstructural decorative beams. The direction and spacing of the material can emphasize room proportions or connect adjacent living areas.',
      'For homes in Sarasota, Lakewood Ranch, Venice and Lido Key, a wood ceiling can complement a coastal, transitional or contemporary design. In Longboat Key, natural tones may work particularly well alongside waterfront views and neutral interiors.',
      'We review existing ceiling conditions, fixture locations, transitions and the desired finish before preparing a proposal. Painting or staining can be coordinated with wall and trim finishes to create a cohesive result.',
    ],
    cta: 'Schedule a Ceiling Consultation',
    interlinks: [
      'Interior Painting',
      'Wood Staining',
      'Sarasota',
      'Venice',
      'Lido Key',
      'Longboat Key',
    ],
    images: [
      {
        src: img('tongue-and-groove-tray-ceiling'),
        alt: 'White tongue-and-groove boards installed inside a tray ceiling',
        title: 'Tongue-and-Groove Tray',
        description: 'Painted boards that brighten a stepped tray ceiling.',
      },
      {
        src: img('black-octagon-tray-ceiling-shiplap'),
        alt: 'Octagonal tray ceiling finished with black shiplap boards',
        title: 'Black Shiplap Tray Ceiling',
        description:
          'A dark finish that turns the ceiling into the focal point.',
      },
      {
        src: img('natural-wood-slat-ceiling-installation'),
        alt: 'Natural wood slat ceiling and wall installation in a living area',
        title: 'Natural Wood Slat Ceiling',
        description: 'Slats carried from the wall onto the ceiling plane.',
      },
      {
        src: img('decorative-ceiling-beams-kitchen'),
        alt: 'Nonstructural decorative wood beams on a kitchen ceiling',
        title: 'Decorative Beams',
        description: 'Stained beams that add warmth to a white kitchen.',
      },
    ],
  },
  {
    id: 'exterior-ceilings',
    kicker: 'Lanais & Covered Porches',
    title: 'Exterior Wood Ceilings, Lanais & Covered Porches',
    paragraphs: [
      'Extend the architectural character of your home into covered outdoor living areas. Decorative tongue-and-groove ceilings, exterior-rated shiplap and carefully finished wood trim can make a lanai or porch feel like a natural extension of the interior.',
      'Florida coastal conditions require thoughtful material selection. In Anna Maria, Holmes Beach, Bradenton Beach, Cortez and Casey Key, humidity and salt exposure influence the choice of materials and protective coatings. We evaluate the intended location and discuss suitable finishing options rather than assuming every interior product is appropriate outdoors.',
      'Homeowners in Siesta Key, Nokomis and Venice can coordinate covered ceiling upgrades with exterior painting and decorative trim improvements. The written scope identifies the selected materials and finish requirements.',
    ],
    cta: 'Request Your Exterior Carpentry Estimate',
    interlinks: [
      'Exterior Painting',
      'Wood Staining',
      'Anna Maria',
      'Holmes Beach',
      'Bradenton Beach',
      'Cortez',
      'Casey Key',
      'Nokomis',
    ],
    images: [
      {
        src: img('lanai-wood-slat-ceiling-sarasota'),
        alt: 'Covered lanai with a stained wood slat ceiling and outdoor kitchen',
        title: 'Stained Lanai Ceiling',
        description: 'Slatted wood ceiling over an outdoor living area.',
      },
      {
        src: img('covered-lanai-wood-ceiling-installation'),
        alt: 'Wood slat ceiling being installed on a covered lanai',
        title: 'Lanai Ceiling Installation',
        description: 'Boards fastened in line before the protective finish.',
      },
      {
        src: img('outdoor-kitchen-lanai-wood-ceiling-lakewood-ranch'),
        alt: 'Outdoor kitchen under a covered lanai with a wood ceiling',
        title: 'Outdoor Kitchen Lanai',
        description:
          'A wood ceiling that ties the outdoor kitchen to the home.',
      },
      {
        src: img('outdoor-kitchen-island-slat-panels'),
        alt: 'Curved outdoor kitchen island finished with vertical wood slat panels',
        title: 'Slatted Island Panels',
        description: 'Exterior slats wrapping a curved bar island.',
      },
    ],
  },
  {
    id: 'staircases',
    kicker: 'Staircase Molding',
    title: 'Staircase Wall Molding & Decorative Stairway Carpentry',
    paragraphs: [
      'A staircase offers an opportunity to introduce architectural character across multiple levels. Angled picture frame molding, wainscoting and decorative wall panels can create a refined transition from the entryway to upper-floor living spaces.',
      'Our decorative stairway work includes layout planning, molding installation, skirt board trim, baseboard transitions and finishing of suitable wooden handrails and balusters. We pay attention to the relationship between stair angles, wall proportions and existing trim. Structural staircase changes are not included unless separately evaluated and agreed.',
      'Homeowners in Parrish, Palmetto, Bradenton and Lakewood Ranch can combine staircase detailing with hallway painting. In Sarasota and University Park, a consistent molding profile can help unify a multilevel interior.',
    ],
    cta: 'Discuss Your Staircase Project',
    interlinks: [
      'Fine Finish Carpentry',
      'Interior Painting',
      'Parrish',
      'Palmetto',
      'Bradenton',
      'University Park',
    ],
    images: [
      {
        src: img('staircase-geometric-wall-molding'),
        alt: 'Black geometric molding running along a staircase wall',
        title: 'Stairway Feature Wall',
        description: 'Molding lines that follow the angle of the stairs.',
      },
      {
        src: img('staircase-accent-wall-molding'),
        alt: 'Blue staircase accent wall with decorative molding',
        title: 'Painted Stair Paneling',
        description: 'A molded wall that leads the eye to the upper floor.',
      },
    ],
  },
  {
    id: 'fine-finish',
    kicker: 'Fine Finish Carpentry',
    title: 'Fine Finish Carpentry & Architectural Woodwork',
    paragraphs: [
      'The most memorable interiors often depend on small details: the alignment of a casing, the proportions of a molding and the transition between two materials. Our fine finish carpentry services bring these elements together with a focus on precision and visual consistency.',
      'Services include crown molding, door and window casings, chair rails, decorative columns, shelving, picture frame molding and interior woodwork repairs. We discuss material options and finish requirements before installation, especially where new woodwork must match existing architectural features.',
      'From Whitfield and Bayshore Gardens to South Bradenton, Samoset and West Samoset, homeowners can refresh established interiors without redesigning every room. In The Meadows, Fruitville and Sarasota Springs, coordinated trim and painting can help create a more polished appearance.',
    ],
    cta: 'Request a Fine Carpentry Estimate',
    interlinks: [
      'Interior Painting',
      'Baseboards',
      'Whitfield',
      'Bayshore Gardens',
      'Samoset',
      'The Meadows',
      'Fruitville',
    ],
    images: [
      {
        src: img('carpenter-installing-window-casing'),
        alt: 'Carpenter fastening a wood window casing with a nail gun',
        title: 'Window Casings',
        description: 'Casings fitted tight to the frame and the wall.',
      },
      {
        src: img('carpenter-installing-interior-door'),
        alt: 'Carpenter leveling an interior door frame',
        title: 'Door Installation & Casing',
        description: 'Doors checked for level and plumb before trim.',
      },
      {
        src: img('vertical-wood-slat-column'),
        alt: 'Decorative column wrapped in vertical natural wood slats',
        title: 'Decorative Columns',
        description: 'A slatted wrap that turns a column into a feature.',
      },
      {
        src: img('picture-frame-wainscoting-wall'),
        alt: 'Picture frame molding panels under a vaulted ceiling beam',
        title: 'Picture Frame Molding',
        description: 'Evenly spaced frames ready for the paint finish.',
      },
    ],
  },
  {
    id: 'trim',
    kicker: 'Baseboards & Trim',
    title: 'Professional Baseboard, Crown Molding & Trim Installation',
    paragraphs: [
      'New baseboards can make a significant difference after flooring replacement or interior renovation. We install modern and traditional profiles, tall decorative baseboards, crown molding, door casings and suitable shoe molding. Our approach includes measuring, cutting, fitting, fastening, filling nail holes and preparing the surfaces for the agreed finish.',
      'In Ellenton, Memphis, Terra Ceia and Palmetto, homeowners can coordinate trim replacement with a full interior repaint. In Bradenton, Sarasota and Lakewood Ranch, consistent profiles can connect bedrooms, hallways and common areas. We review transitions around doors, corners and flooring before work begins.',
    ],
    cta: 'Get Your Free Trim Estimate',
    interlinks: [
      'Interior Painting',
      'Fine Carpentry',
      'Ellenton',
      'Memphis',
      'Terra Ceia',
      'Palmetto',
    ],
    images: [
      {
        src: img('carpenter-installing-baseboard'),
        alt: 'Carpenter installing a new baseboard along a painted wall',
        title: 'Baseboard Installation',
        description: 'Profiles fitted and fastened after new flooring.',
      },
      {
        src: img('baseboard-and-wainscoting-installation'),
        alt: 'Carpenter cutting baseboard next to a wainscoting panel',
        title: 'Baseboards & Wainscoting',
        description: 'Trim matched to the panel molding above it.',
      },
    ],
  },
  {
    id: 'cabinets',
    kicker: 'Cabinet Installation',
    title: 'New Kitchen Cabinet & Custom Cabinet Installation',
    paragraphs: [
      'Upgrade your kitchen, bathroom, laundry room or home office with professionally installed new cabinetry. Cabinet installation is a separate service from cabinet painting and refinishing. We review the proposed layout, cabinet dimensions, wall conditions and the relationship between storage, appliances and surrounding trim.',
      'Our services include installation of new kitchen cabinets, island cabinetry, bathroom vanities, laundry storage, decorative cabinet crown molding, hardware and suitable built-in units. We focus on alignment, secure attachment and consistent spacing. Cabinet supply, fabrication, countertops and regulated plumbing or electrical work must be defined separately in the estimate.',
      'Whether you are renovating in Sarasota, updating a condominium in Siesta Key, improving a family home in Lakewood Ranch or refreshing a waterfront residence in Longboat Key, we can coordinate the installation with decorative carpentry and painting. Homeowners in Bradenton and Anna Maria Island can also explore refinishing existing cabinets when replacement is unnecessary.',
    ],
    cta: 'Request Your Free Cabinet Installation Estimate',
    interlinks: [
      'Cabinet Painting',
      'Interior Painting',
      'Sarasota',
      'Siesta Key',
      'Lakewood Ranch',
      'Bradenton',
      'Anna Maria Island',
    ],
    images: [
      {
        src: img('kitchen-cabinet-installation-decorative-beams'),
        alt: 'New white kitchen cabinets and island boxes being installed',
        title: 'Kitchen Cabinet Installation',
        description:
          'Upper and base cabinets set and aligned before the island.',
      },
      {
        src: img('outdoor-kitchen-lanai-wood-ceiling-lakewood-ranch'),
        alt: 'Completed outdoor kitchen cabinetry on a covered lanai',
        title: 'Outdoor Kitchen Cabinets',
        description: 'Cabinet runs installed around a built-in grill.',
      },
    ],
  },
  {
    id: 'built-ins',
    kicker: 'Built-Ins & Shelving',
    title: 'Custom Built-Ins, Shelving & Entertainment Centers',
    paragraphs: [
      'Thoughtfully arranged storage can improve both the function and appearance of a room. We discuss built-in bookcases, floating shelves, entertainment cabinetry and decorative office storage that complement existing finishes. The project scope establishes dimensions, materials, installation and finishing requirements.',
      'In University Park, Gulf Gate Estates, Southgate and Palmer Ranch, built-ins can help define a home office or living area. In Lakewood Ranch and Bradenton, they can be coordinated with a fireplace wall to create a unified entertainment space.',
    ],
    cta: 'Discuss Your Built-In Project',
    interlinks: [
      'Fireplace Walls',
      'Cabinet Installation',
      'University Park',
      'Gulf Gate Estates',
      'Southgate',
    ],
    images: [
      {
        src: img('built-in-shelving-installation-in-progress'),
        alt: 'Built-in shelving and coffered ceiling during installation',
        title: 'Built-In Shelving Install',
        description:
          'Cabinet bases and shelf towers set under a coffered ceiling.',
      },
      {
        src: img('built-in-entertainment-center-shelving'),
        alt: 'Finished white built-in entertainment center with open shelves',
        title: 'Entertainment Center',
        description: 'Open shelving towers framing a shiplap TV wall.',
      },
    ],
  },
  {
    id: 'finishing',
    kicker: 'Painting & Staining',
    title: 'Professional Wood Painting, Staining & Finishing',
    paragraphs: [
      'The final coating is an essential part of decorative carpentry. We evaluate the substrate, prepare surfaces and select suitable primers, paints, stains and protective finishes. We use quality Sherwin-Williams products where appropriate to the material and intended environment.',
      'From painted molding in Laurel and South Venice to stained lanai ceilings in Osprey and Casey Key, we help homeowners choose finishes that complement their design. In North Port and Englewood, service availability can be confirmed when requesting an estimate.',
    ],
    cta: 'Request a Finishing Estimate',
    interlinks: [
      'Interior Painting',
      'Exterior Painting',
      'Cabinet Painting',
      'Laurel',
      'South Venice',
      'Osprey',
    ],
    images: [
      {
        src: img('lanai-ceiling-before-wood-installation'),
        alt: 'Lanai ceiling before wood installation with stained trim at the edge',
        title: 'Stained Wood Finish',
        description: 'Stain selected for a covered outdoor ceiling.',
      },
      {
        src: img('black-diamond-geometric-accent-wall'),
        alt: 'Black painted geometric diamond molding accent wall',
        title: 'Painted Molding Finish',
        description: 'A uniform finish over every edge of the molding.',
      },
    ],
  },
];

export const whyChoose = {
  title: 'Why Choose Gold Lion Painting Inc.?',
  paragraphs: [
    'Professional craftsmanship starts with a clear understanding of your expectations. We provide written estimates, coordinate the agreed installation and finishing work, protect surrounding surfaces and review completed work with you.',
    'Our local reputation matters to homeowners in Sarasota, Bradenton, Lakewood Ranch and Venice. Explore our Google reviews and BBB profile, and ask about insurance documentation and our five-year workmanship warranty on qualifying services. Warranty coverage depends on the materials, service and written terms; not every carpentry installation or coating is covered automatically.',
  ],
  cta: 'Learn More About Our Company',
  interlinks: [
    'Home',
    'About Us',
    'Warranty',
    'BBB',
    'Google Reviews',
    'Venice',
  ],
  image: {
    src: img('decorative-ceiling-installation-in-progress'),
    alt: 'Gold Lion team member working on a decorative ceiling with surfaces protected',
  },
};

export const processSection = {
  title: 'Our Carpentry Process',
  steps: [
    {
      title: 'Consultation',
      text: 'We discuss your design, inspect the space and take measurements.',
    },
    {
      title: 'Planning',
      text: 'We review material options, profiles, patterns, colors and finishes.',
    },
    {
      title: 'Estimate',
      text: 'You receive a written scope and anticipated schedule.',
    },
    {
      title: 'Installation',
      text: 'We protect adjacent surfaces and complete the agreed carpentry.',
    },
    {
      title: 'Finishing',
      text: 'We prepare, paint or stain the installed materials as specified.',
    },
    {
      title: 'Walkthrough',
      text: 'We review the completed project and applicable finishing details.',
    },
  ],
  closing:
    'Whether your project is in Bradenton Beach, Sarasota or Lakewood Ranch, the same organized approach guides our work.',
  cta: 'Schedule Your Free Consultation',
  interlinks: ['Bradenton Beach', 'Sarasota', 'Lakewood Ranch', 'Contact Us'],
  images: [
    {
      src: img('chevron-wood-accent-wall-installation'),
      alt: 'Chevron molding being laid out on a wall during installation',
    },
    {
      src: img('covered-lanai-wood-ceiling-installation'),
      alt: 'Wood slat ceiling installation in progress on a lanai',
    },
    {
      src: img('carpenter-installing-window-trim'),
      alt: 'Carpenter installing window trim',
    },
  ],
};

export const otherServices = {
  title: 'Explore Our Other Residential Services',
  items: [
    {
      label: 'Interior Painting',
      text: 'Refresh walls, ceilings, doors and trim with coordinated professional finishes.',
      image: img('white-shiplap-tray-ceiling-bedroom'),
    },
    {
      label: 'Exterior Painting',
      text: 'Improve curb appeal and protect suitable exterior surfaces with careful preparation and appropriate coatings.',
      image: img('lanai-wood-slat-ceiling-sarasota'),
    },
    {
      label: 'Cabinet Painting',
      text: 'Renew existing kitchen and bathroom cabinetry without replacing suitable cabinet boxes.',
      image: img('decorative-ceiling-beams-kitchen'),
    },
    {
      label: 'Custom Carpentry',
      text: 'Combine architectural woodwork with painting and finishing for a cohesive home improvement project.',
      image: img('black-geometric-fireplace-surround-stone'),
    },
  ],
  closing:
    'Explore our homepage to discover additional services available in Bradenton, Sarasota and surrounding communities.',
  cta: 'Explore All Services',
};

export const faqs = [
  {
    q: 'How much does custom carpentry cost in Sarasota and Manatee County?',
    a: 'Pricing depends on dimensions, materials, design complexity and finishing. Request a written estimate for your specific project.',
    interlinks: ['Sarasota', 'Bradenton', 'Free Estimate'],
  },
  {
    q: 'Do you install fireplace walls in Lakewood Ranch and Siesta Key?',
    a: 'Yes, we offer decorative fireplace surrounds and media walls. Appliance requirements and regulated connections are reviewed separately.',
    interlinks: ['Lakewood Ranch', 'Siesta Key', 'Fireplace Walls'],
  },
  {
    q: 'Can you install wood ceilings on lanais in Anna Maria and Longboat Key?',
    a: 'Yes, suitable covered spaces can be upgraded with decorative wood ceilings and finishes selected for the environment.',
    interlinks: ['Anna Maria', 'Longboat Key', 'Exterior Painting'],
  },
  {
    q: 'Do you install new cabinets in Bradenton and Sarasota?',
    a: 'Yes. New cabinet installation and existing cabinet refinishing are separate services. We define supply and installation responsibilities in your estimate.',
    interlinks: [
      'Bradenton',
      'Sarasota',
      'Cabinet Installation',
      'Cabinet Painting',
    ],
  },
  {
    q: 'Can you install staircase molding in Parrish or Palmetto?',
    a: 'Yes. Decorative staircase wall paneling, picture frame molding and trim can be coordinated with interior painting.',
    interlinks: ['Parrish', 'Palmetto', 'Interior Painting'],
  },
  {
    q: 'Do you serve Venice, Nokomis and Osprey?',
    a: 'Yes. Contact us to discuss your project and confirm scheduling in these Sarasota County communities.',
    interlinks: ['Venice', 'Nokomis', 'Osprey'],
  },
  {
    q: 'Can I combine painting and carpentry?',
    a: 'Yes. Coordinating the installation and finishing scope can simplify scheduling and help achieve consistent results.',
    interlinks: ['Interior Painting', 'Exterior Painting'],
  },
  {
    q: 'Is there a workmanship warranty?',
    a: 'Qualifying services are subject to our written five-year workmanship warranty and applicable exclusions. Review the terms before approving your estimate.',
    interlinks: ['Warranty', 'BBB'],
  },
  {
    q: 'How do I verify your reputation?',
    a: 'Visit our official Google Business Profile and BBB profile for current customer feedback and business information.',
    interlinks: ['Google Reviews', 'BBB', 'Home'],
  },
];

export const finalCta = {
  title: 'Request Your Free Custom Carpentry Estimate',
  text: 'Bring your vision to life with Gold Lion Painting Inc. From fireplace walls and decorative ceilings to cabinetry and fine trim, we help homeowners throughout Sarasota County and Manatee County plan beautifully finished spaces. Tell us what you have in mind.',
  cta: 'Request My Free Estimate',
  interlinks: ['Home', 'Contact Us', 'Warranty', 'BBB', 'Google Reviews'],
  image: {
    src: img('black-geometric-fireplace-surround-stone'),
    alt: 'Completed luxury residential carpentry project with a black geometric fireplace surround',
  },
};

// Options for the "Select Service" field of the contact form.
export const serviceOptions = [
  'Fireplace & Media Wall',
  'Accent Wall & Paneling',
  'Interior Wood Ceiling',
  'Exterior Wood Ceiling / Lanai',
  'Staircase Molding',
  'Fine Finish Carpentry',
  'Baseboards, Crown Molding & Trim',
  'New Cabinet Installation',
  'Built-Ins & Shelving',
  'Wood Painting, Staining & Finishing',
  'Other',
] as const;
