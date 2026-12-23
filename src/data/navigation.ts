export type RouteId =
  | 'home'
  | 'about'
  | 'what-we-do'
  | 'restoration'
  | 'climate-smart-agriculture'
  | 'digital-intelligence'
  | 'carbon-nature-finance'
  | 'biodiversity'
  | 'community-enterprise'
  | 'technology'
  | 'partners'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'not-found';

export interface ServiceNavItem {
  id: RouteId;
  slug: string;
  label: string;
}

export interface NavItem {
  id: RouteId;
  slug: string;
  label: string;
  children?: ServiceNavItem[];
}

export const SERVICE_ITEMS: ServiceNavItem[] = [
  {
    id: 'restoration',
    slug: '/what-we-do/restoration',
    label: 'Restoration',
  },
  {
    id: 'climate-smart-agriculture',
    slug: '/what-we-do/climate-smart-agriculture',
    label: 'Climate-Smart Agriculture',
  },
  {
    id: 'digital-intelligence',
    slug: '/what-we-do/digital-intelligence',
    label: 'Digital Intelligence',
  },
  {
    id: 'carbon-nature-finance',
    slug: '/what-we-do/carbon-and-nature-finance-support',
    label: 'Carbon & Nature Finance Support',
  },
  {
    id: 'biodiversity',
    slug: '/what-we-do/biodiversity',
    label: 'Biodiversity',
  },
  {
    id: 'community-enterprise',
    slug: '/what-we-do/community-enterprise',
    label: 'Community Enterprise',
  },
];

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { id: 'home', slug: '/', label: 'Home' },
  { id: 'about', slug: '/about', label: 'About' },
  {
    id: 'what-we-do',
    slug: '/what-we-do',
    label: 'What We Do',
    children: SERVICE_ITEMS,
  },
  { id: 'technology', slug: '/technology', label: 'Technology' },
  { id: 'partners', slug: '/partners', label: 'Partners' },
  { id: 'contact', slug: '/contact', label: 'Contact' },
];

export const SITE_ORIGIN = 'https://ecostawi.com';

export const PRIMARY_CTAS = {
  discussProject: 'Discuss a Project',
  exploreServices: 'Explore Our Services',
  partnerWithUs: 'Partner With EcoStawi',
  requestConsultation: 'Request a Technical Consultation',
} as const;

export const ROUTE_PATHS: Record<RouteId, string> = {
  home: '/',
  about: '/about',
  'what-we-do': '/what-we-do',
  restoration: '/what-we-do/restoration',
  'climate-smart-agriculture': '/what-we-do/climate-smart-agriculture',
  'digital-intelligence': '/what-we-do/digital-intelligence',
  'carbon-nature-finance': '/what-we-do/carbon-and-nature-finance-support',
  biodiversity: '/what-we-do/biodiversity',
  'community-enterprise': '/what-we-do/community-enterprise',
  technology: '/technology',
  partners: '/partners',
  contact: '/contact',
  privacy: '/privacy',
  terms: '/terms',
  'not-found': '/404',
};

const PATH_TO_ROUTE = new Map<string, RouteId>(
  (Object.entries(ROUTE_PATHS) as [RouteId, string][])
    .filter(([route]) => route !== 'not-found')
    .map(([route, path]) => [path, route]),
);

export function getRouteFromPath(pathname: string): RouteId {
  const normalized =
    pathname.length > 1 ? pathname.replace(/\/+$/, '').toLowerCase() : '/';
  if (normalized === '' || normalized === '/index.html') {
    return 'home';
  }
  return PATH_TO_ROUTE.get(normalized) ?? 'not-found';
}

export function getPathFromRoute(route: RouteId): string {
  return ROUTE_PATHS[route] ?? '/';
}

export const ROUTE_SEO: Record<RouteId, { title: string; description: string }> = {
  home: {
    title: 'EcoStawi | Environmental & Climate Solutions, Kenya',
    description:
      'EcoStawi combines environmental expertise, climate-smart agriculture, digital intelligence and community partnerships to deliver measurable outcomes.',
  },
  about: {
    title: 'About EcoStawi | Vision, Mission and Values',
    description:
      'EcoStawi is a Kenya-based environmental, climate and technology enterprise working with institutions, businesses and communities worldwide.',
  },
  'what-we-do': {
    title: 'Our Services | Environmental & Climate Solutions | EcoStawi',
    description:
      'Six service areas: restoration, climate-smart agriculture, digital intelligence, carbon and nature finance, biodiversity and community enterprise.',
  },
  restoration: {
    title: 'Nature Restoration & Conservation | EcoStawi',
    description:
      'Restoration planning, indigenous planting, mangrove and riparian restoration, soil and water conservation, with monitoring and maintenance built in.',
  },
  'climate-smart-agriculture': {
    title: 'Climate-Smart Agriculture Support | EcoStawi',
    description:
      'Farm assessments, agroforestry, water-efficient planning and farmer training to make farms more productive and resilient to climate risk.',
  },
  'digital-intelligence': {
    title: 'Climate Technology & Digital Intelligence | EcoStawi',
    description:
      'GIS mapping, GPS field data, satellite imagery, digital project registers and monitoring dashboards that turn field information into better decisions.',
  },
  'carbon-nature-finance': {
    title: 'Carbon Markets & Climate Finance Support | EcoStawi',
    description:
      'Early-stage assessment and development of climate and nature project opportunities, from concept and data needs to monitoring and finance pathways.',
  },
  biodiversity: {
    title: 'Biodiversity & Ecosystem Intelligence | EcoStawi',
    description:
      'Habitat mapping, biodiversity baselines, species observation and threat assessment to inform restoration, conservation and responsible land management.',
  },
  'community-enterprise': {
    title: 'Community Development & Green Enterprise | EcoStawi',
    description:
      'Community engagement, green skills, enterprise development and transparent participation models that connect environmental work with local opportunity.',
  },
  technology: {
    title: 'EcoStawi Technology | Digital Intelligence from the Field',
    description:
      'Our developing technology brings geospatial data, field records and monitoring workflows together for traceable, well-managed environmental work.',
  },
  partners: {
    title: 'Partner With EcoStawi | Better Outcomes Together',
    description:
      'We work with public institutions, businesses, development organisations, universities, technical experts and community enterprises. Start a partnership.',
  },
  contact: {
    title: 'Contact EcoStawi | Discuss a Project',
    description:
      'Share your environmental, climate, agriculture or community development challenge. Our team will review your enquiry and suggest a next step.',
  },
  privacy: {
    title: 'Privacy Policy | EcoStawi Ltd',
    description:
      'How EcoStawi Ltd collects, uses, stores and protects personal data under the Kenya Data Protection Act, 2019.',
  },
  terms: {
    title: 'Terms of Use | EcoStawi Ltd',
    description:
      'Terms governing use of the EcoStawi website, including submissions, intellectual property and limits of liability.',
  },
  'not-found': {
    title: 'Page Not Found | EcoStawi Ltd',
    description: 'The requested page could not be found on the EcoStawi Ltd website.',
  },
};
