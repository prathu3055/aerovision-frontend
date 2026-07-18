/**
 * Seed / fallback content.
 *
 * Field names here match the MongoDB collections the Fastify backend will
 * expose later 1:1 (see api/*.js for the intended REST routes). Keeping the
 * shapes identical now means swapping the mock DB for real fetch calls is a
 * pure implementation-detail change — no component code has to change.
 */

export const seedSettings = {
  _id: 'settings',
  siteName: 'Skyline',
  tagline: 'Cinematic Aerials',
  heroEyebrow: 'Aerial Cinematography Studio',
  heroHeadline: 'We film the world\nfrom where the\nclouds begin.',
  heroSubheadline:
    'Skyline is a cinematic aerial photography and videography studio. We fly FAA-licensed drone crews over skylines, coastlines and job sites to capture footage that can\u2019t be shot any other way.',
  heroImage: '/images/hero-aerial.jpg',
  heroPrimaryCtaLabel: 'View The Reel',
  heroPrimaryCtaLink: '/portfolio',
  heroSecondaryCtaLabel: 'Get A Quote',
  heroSecondaryCtaLink: '/contact',
  heroTelemetry: {
    altitude: '1,240 FT',
    coordinates: '37.7749\u00b0 N, 122.4194\u00b0 W',
    status: 'REC'
  },
  stats: [
    { label: 'Flight Hours Logged', value: '4,800+' },
    { label: 'Cities Covered', value: '62' },
    { label: 'FAA-Licensed Pilots', value: '9' },
    { label: 'Years In The Air', value: '11' }
  ],
  contactEmail: 'fly@skylineaerials.com',
  contactPhone: '+1 (415) 555-0148',
  address: '412 Harbor View Way, San Francisco, CA 94111',
  officeHours: 'Mon\u2013Fri, 8:00 AM \u2013 6:00 PM PT',
  socialLinks: {
    instagram: 'https://instagram.com/skylineaerials',
    youtube: 'https://youtube.com/@skylineaerials',
    linkedin: 'https://linkedin.com/company/skylineaerials',
    twitter: 'https://twitter.com/skylineaerials'
  },
  footerNote: 'FAA Part 107 certified. Fully insured flight operations nationwide.'
};

export const seedServices = [
  {
    _id: 'svc-1',
    slug: 'aerial-cinematography',
    title: 'Aerial Cinematography',
    icon: 'film',
    description:
      'Cinema-grade motion footage for films, commercials and brand campaigns, shot on stabilized gimbal rigs.',
    deliverables: ['4K/6K RAW footage', 'Color-graded master', 'Licensed music cut'],
    order: 1,
    featured: true
  },
  {
    _id: 'svc-2',
    slug: 'aerial-photography',
    title: 'Aerial Photography',
    icon: 'camera',
    description:
      'High-resolution stills of skylines, real estate and landscapes for print, editorial and marketing use.',
    deliverables: ['42MP still images', 'HDR bracketing', 'Retouched final set'],
    order: 2,
    featured: true
  },
  {
    _id: 'svc-3',
    slug: 'mapping-survey',
    title: 'Mapping & Survey',
    icon: 'map',
    description:
      'Orthomosaic mapping, 3D terrain models and progress surveys for construction and infrastructure teams.',
    deliverables: ['Orthomosaic map', '3D point cloud', 'Progress report PDF'],
    order: 3,
    featured: true
  },
  {
    _id: 'svc-4',
    slug: 'post-production',
    title: 'Post-Production',
    icon: 'edit',
    description:
      'Full editorial finishing \u2014 color grading, stabilization and sound design \u2014 for footage shot in-house or supplied.',
    deliverables: ['Offline & online edit', 'Grade + sound mix', 'Multi-format export'],
    order: 4,
    featured: false
  }
];

export const seedPortfolio = [
  {
    _id: 'proj-1',
    slug: 'harbor-city-nights',
    title: 'Harbor City Nights',
    category: 'City Skylines',
    coverImage: 'https://picsum.photos/seed/skyline-harbor/1200/800',
    images: [
      'https://picsum.photos/seed/skyline-harbor/1200/800',
      'https://picsum.photos/seed/skyline-harbor-2/1200/800'
    ],
    client: 'City Tourism Board',
    location: 'San Francisco, CA',
    year: '2025',
    description:
      'A blue-hour flight sequence over the harbor district, capturing the transition from dusk skyline to full city lights.',
    featured: true,
    order: 1
  },
  {
    _id: 'proj-2',
    slug: 'granite-coastline',
    title: 'Granite Coastline',
    category: 'Coastal',
    coverImage: 'https://picsum.photos/seed/skyline-coast/1200/800',
    images: ['https://picsum.photos/seed/skyline-coast/1200/800'],
    client: 'Independent Documentary',
    location: 'Big Sur, CA',
    year: '2025',
    description:
      'Fog-laced cliffs shot at first light for a documentary short on the California coastline.',
    featured: true,
    order: 2
  },
  {
    _id: 'proj-3',
    slug: 'meridian-tower',
    title: 'Meridian Tower',
    category: 'Real Estate',
    coverImage: 'https://picsum.photos/seed/skyline-tower/1200/800',
    images: ['https://picsum.photos/seed/skyline-tower/1200/800'],
    client: 'Meridian Development Group',
    location: 'Austin, TX',
    year: '2024',
    description:
      'Marketing package for a 44-story residential tower, including a topping-out progress survey.',
    featured: true,
    order: 3
  },
  {
    _id: 'proj-4',
    slug: 'summit-relay',
    title: 'Summit Relay',
    category: 'Events',
    coverImage: 'https://picsum.photos/seed/skyline-summit/1200/800',
    images: ['https://picsum.photos/seed/skyline-summit/1200/800'],
    client: 'Summit Endurance Series',
    location: 'Boulder, CO',
    year: '2024',
    description:
      'Chase footage of a mountain relay race, tracking runners along a 30-mile ridgeline course.',
    featured: false,
    order: 4
  },
  {
    _id: 'proj-5',
    slug: 'foundry-district',
    title: 'Foundry District Rebuild',
    category: 'Mapping & Survey',
    coverImage: 'https://picsum.photos/seed/skyline-foundry/1200/800',
    images: ['https://picsum.photos/seed/skyline-foundry/1200/800'],
    client: 'Foundry District Partners',
    location: 'Pittsburgh, PA',
    year: '2024',
    description:
      'Monthly orthomosaic surveys tracking an 18-month industrial redevelopment site.',
    featured: false,
    order: 5
  },
  {
    _id: 'proj-6',
    slug: 'low-tide-line',
    title: 'Low Tide Line',
    category: 'Coastal',
    coverImage: 'https://picsum.photos/seed/skyline-tide/1200/800',
    images: ['https://picsum.photos/seed/skyline-tide/1200/800'],
    client: 'Editorial \u2014 Coastal Living',
    location: 'Outer Banks, NC',
    year: '2023',
    description:
      'A minimal, top-down series tracing tide patterns for an editorial photo essay.',
    featured: false,
    order: 6
  }
];

export const seedTestimonials = [
  {
    _id: 'test-1',
    name: 'Marcus Whitfield',
    role: 'Creative Director',
    company: 'Northline Studios',
    quote:
      'Skyline delivered footage we genuinely could not have gotten any other way. The blue-hour harbor sequence became the opening shot of the entire campaign.',
    avatar: 'https://picsum.photos/seed/avatar-marcus/200/200',
    rating: 5,
    order: 1
  },
  {
    _id: 'test-2',
    name: 'Priya Anand',
    role: 'VP Marketing',
    company: 'Meridian Development Group',
    quote:
      'From FAA paperwork to final delivery, the whole process was effortless. The tower flyover stills are still our best-performing marketing asset.',
    avatar: 'https://picsum.photos/seed/avatar-priya/200/200',
    rating: 5,
    order: 2
  },
  {
    _id: 'test-3',
    name: 'Daniel Ortega',
    role: 'Project Manager',
    company: 'Foundry District Partners',
    quote:
      'Monthly survey flights, on schedule, every time. The orthomosaic maps have made progress reporting to our investors far easier.',
    avatar: 'https://picsum.photos/seed/avatar-daniel/200/200',
    rating: 5,
    order: 3
  }
];

export const seedTeam = [
  {
    _id: 'team-1',
    name: 'Elena Marsh',
    role: 'Founder & Chief Pilot',
    bio: 'FAA Part 107 pilot with 11 years in the air. Started Skyline after five years shooting aerial units for feature film.',
    photo: 'https://picsum.photos/seed/team-elena/400/500',
    order: 1
  },
  {
    _id: 'team-2',
    name: 'Jonah Reyes',
    role: 'Director of Photography',
    bio: 'Leads all cinematography and post-production, with a background in documentary and commercial film.',
    photo: 'https://picsum.photos/seed/team-jonah/400/500',
    order: 2
  },
  {
    _id: 'team-3',
    name: 'Sofia Lindqvist',
    role: 'Survey & Mapping Lead',
    bio: 'Runs the mapping division, translating raw flight data into orthomosaics and 3D models for construction clients.',
    photo: 'https://picsum.photos/seed/team-sofia/400/500',
    order: 3
  },
  {
    _id: 'team-4',
    name: 'Theo Bracken',
    role: 'Senior Pilot',
    bio: 'Specializes in low-light and long-range coastal flights, and trains new pilots on the Skyline fleet.',
    photo: 'https://picsum.photos/seed/team-theo/400/500',
    order: 4
  }
];

export const seedProcess = [
  {
    step: 1,
    title: 'Plan The Flight',
    description: 'We scout locations, file FAA airspace authorizations and map the shot list.'
  },
  {
    step: 2,
    title: 'Capture',
    description: 'Licensed pilots and camera operators fly the mission and monitor footage live on set.'
  },
  {
    step: 3,
    title: 'Edit & Grade',
    description: 'Raw footage is stabilized, color graded and cut into your final deliverable format.'
  },
  {
    step: 4,
    title: 'Deliver',
    description: 'Final files are handed off through a private link, with source files archived for 12 months.'
  }
];

// Default admin user for local/demo login before the real backend exists.
// The Fastify API will replace this with a hashed password check against MongoDB.
export const seedAdminUser = {
  _id: 'admin-1',
  name: 'Studio Admin',
  email: 'admin@skylineaerials.com',
  password: 'skyline2026', // DEMO ONLY — replaced by real auth in the backend.
  role: 'admin'
};
