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
    title: 'EcoStawi Ltd | Environmental, Climate & Technology Enterprise',
    description:
      'EcoStawi Ltd combines environmental expertise, climate-smart agriculture, digital intelligence and community partnerships to help institutions and communities deliver measurable outcomes for nature and livelihoods.',
  },
  about: {
    title: 'About | EcoStawi Ltd',
    description:
      'EcoStawi Ltd is a Kenya-based environmental, climate and technology enterprise combining ecological knowledge, climate-smart agriculture, digital intelligence and community partnerships.',
  },
  'what-we-do': {
    title: 'What We Do | EcoStawi Ltd',
    description:
      'Explore EcoStawi services across restoration, climate-smart agriculture, digital intelligence, carbon and nature finance support, biodiversity, and community enterprise.',
  },
  restoration: {
    title: 'Nature Restoration & Environmental Conservation | What We Do | EcoStawi Ltd',
    description:
      'EcoStawi supports restoration programmes that respond to local ecological conditions and community priorities.',
  },
  'climate-smart-agriculture': {
    title: 'Climate-Smart Agriculture | What We Do | EcoStawi Ltd',
    description:
      'EcoStawi supports farmers, cooperatives and agricultural organisations with practical approaches that improve farm resilience, soil and water management and sustainable production.',
  },
  'digital-intelligence': {
    title: 'Climate Technology & Digital Intelligence | What We Do | EcoStawi Ltd',
    description:
      'EcoStawi uses geospatial tools and practical digital workflows to help clients plan, document and monitor environmental and agricultural programmes.',
  },
  'carbon-nature-finance': {
    title: 'Carbon Markets, Climate Finance & Natural Capital | What We Do | EcoStawi Ltd',
    description:
      'EcoStawi supports early-stage assessment and development of climate and nature-related project opportunities.',
  },
  biodiversity: {
    title: 'Biodiversity & Ecosystem Intelligence | What We Do | EcoStawi Ltd',
    description:
      'EcoStawi supports biodiversity and ecosystem assessment, mapping and monitoring to inform restoration, conservation and responsible land management.',
  },
  'community-enterprise': {
    title: 'Community Development & Green Enterprise | What We Do | EcoStawi Ltd',
    description:
      'EcoStawi supports community engagement, green skills, enterprise development and transparent participation models that connect environmental work with local opportunity.',
  },
  technology: {
    title: 'Technology | EcoStawi Ltd',
    description:
      'Digital intelligence grounded in field realities, bringing together geospatial information, field records, monitoring workflows and clear reporting.',
  },
  partners: {
    title: 'Partners | EcoStawi Ltd',
    description:
      'EcoStawi works with clients and specialist partners to bring the right expertise, technology and local knowledge to each assignment.',
  },
  contact: {
    title: 'Contact | EcoStawi Ltd',
    description:
      'Share your environmental, climate, agriculture or community development challenge. Our team will review your enquiry and identify the most appropriate next step.',
  },
  privacy: {
    title: 'Privacy Policy | EcoStawi Ltd',
    description:
      'How EcoStawi Ltd handles personal and enquiry information submitted through this website.',
  },
  terms: {
    title: 'Terms of Use | EcoStawi Ltd',
    description:
      'Terms governing access to and use of the EcoStawi Ltd website and enquiry forms.',
  },
  'not-found': {
    title: 'Page Not Found | EcoStawi Ltd',
    description: 'The requested page could not be found on the EcoStawi Ltd website.',
  },
};
