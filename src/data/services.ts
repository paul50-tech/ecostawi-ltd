import type { MediaAssetId } from './media';
import type { RouteId } from './navigation';

export type ServiceRouteId =
  | 'restoration'
  | 'climate-smart-agriculture'
  | 'digital-intelligence'
  | 'carbon-nature-finance'
  | 'biodiversity'
  | 'community-enterprise';

export interface ServicePageData {
  id: ServiceRouteId;
  title: string;
  headline: string;
  intro: string;
  services: string[];
  approach?: string;
  approachImageId?: MediaAssetId;
  technologyNote?: string;
  ctaLabel: string;
  cardImageId: MediaAssetId;
  heroImageId: MediaAssetId;
  inlineImageIds: MediaAssetId[];
  relatedIds: ServiceRouteId[];
}

export const SERVICE_PAGES: Record<ServiceRouteId, ServicePageData> = {
  restoration: {
    id: 'restoration',
    title: 'Nature Restoration & Environmental Conservation',
    headline: 'Restore landscapes with ecological purpose and practical delivery.',
    intro:
      'EcoStawi supports restoration programmes that respond to local ecological conditions and community priorities. We help clients assess degraded sites, select appropriate interventions, coordinate implementation and establish monitoring and maintenance plans.',
    services: [
      'Restoration planning',
      'Indigenous and locally appropriate planting programmes',
      'Assisted natural regeneration',
      'Riparian and wetland rehabilitation support',
      'Mangrove restoration support where suitable',
      'Soil and water conservation',
      'Invasive species assessment',
      'Maintenance and monitoring',
    ],
    approach:
      'Every site is different. We consider ecological zone, soil, water, land use, species suitability, tenure, community use and long-term maintenance before setting restoration activities and targets.',
    approachImageId: 'Chara-1',
    ctaLabel: 'Discuss a Restoration Project',
    cardImageId: 'DJI_0521',
    heroImageId: 'DJI_0521',
    inlineImageIds: ['Chara-5', 'Kipini-2 (1)'],
    relatedIds: [
      'biodiversity',
      'community-enterprise',
      'climate-smart-agriculture',
    ],
  },
  'climate-smart-agriculture': {
    id: 'climate-smart-agriculture',
    title: 'Climate-Smart Agriculture',
    headline: 'Make farms more productive and more resilient to climate risk.',
    intro:
      'EcoStawi supports farmers, cooperatives and agricultural organisations with practical approaches that improve farm resilience, soil and water management and sustainable production.',
    services: [
      'Farm assessments',
      'Agroforestry',
      'Soil health and conservation practices',
      'Water-efficient farm planning',
      'Climate-resilient crop planning',
      'Farmer training',
      'Demonstration plots',
      'Farm mapping and digital records',
      'Post-harvest and market-linkage facilitation through partners',
    ],
    approach:
      'We start with the farm context, climate exposure, soils, water availability, crops, markets, labour and farmer priorities. Recommendations are tailored to local conditions and the resources available.',
    ctaLabel: 'Request a Farm or Cooperative Assessment',
    cardImageId: 'Mpozi-2',
    heroImageId: 'Mpozi-2',
    inlineImageIds: ['DJI_0421'],
    relatedIds: [
      'digital-intelligence',
      'restoration',
      'community-enterprise',
    ],
  },
  'digital-intelligence': {
    id: 'digital-intelligence',
    title: 'Climate Technology & Digital Intelligence',
    headline: 'Turn field information into better environmental decisions.',
    intro:
      'EcoStawi uses geospatial tools and practical digital workflows to help clients plan, document and monitor environmental and agricultural programmes. We focus on useful data: where activities happen, what has been completed, what is changing and where action is needed.',
    services: [
      'GIS mapping',
      'GPS field data collection',
      'Satellite imagery interpretation',
      'Digital project registers',
      'Geotagged inspections',
      'Environmental and farm dashboards',
      'Monitoring data workflows',
      'Data analysis and reporting',
      'Drone survey coordination',
    ],
    technologyNote:
      'EcoStawi is developing its digital intelligence capability in phases. The tools used on each assignment will be selected according to project needs, data quality, user capacity and budget.',
    ctaLabel: 'Discuss a Digital Monitoring Need',
    cardImageId: 'climate-tech-digital-intelligence',
    heroImageId: 'climate-tech-digital-intelligence',
    inlineImageIds: [],
    relatedIds: [
      'biodiversity',
      'carbon-nature-finance',
      'climate-smart-agriculture',
    ],
  },
  'carbon-nature-finance': {
    id: 'carbon-nature-finance',
    title: 'Carbon Markets, Climate Finance & Natural Capital',
    headline: 'Build credible climate and nature project opportunities.',
    intro:
      'EcoStawi supports early-stage assessment and development of climate and nature-related project opportunities. We help clients examine project concepts, data needs, stakeholder and land considerations, monitoring requirements and potential finance pathways.',
    services: [
      'Carbon opportunity screening',
      'Project concept development',
      'Feasibility support',
      'Baseline and monitoring data planning',
      'Project aggregation design',
      'Community engagement and benefit-sharing facilitation',
      'Natural capital opportunity assessment',
      'Climate finance concept development',
    ],
    ctaLabel: 'Explore a Climate or Nature Project',
    cardImageId: 'carbon-nature-finance',
    heroImageId: 'carbon-nature-finance',
    inlineImageIds: ['DJI_0174-2'],
    relatedIds: [
      'restoration',
      'digital-intelligence',
      'community-enterprise',
    ],
  },
  biodiversity: {
    id: 'biodiversity',
    title: 'Biodiversity & Ecosystem Intelligence',
    headline: 'Make ecological information useful for better decisions.',
    intro:
      'EcoStawi supports biodiversity and ecosystem assessment, mapping and monitoring to inform restoration, conservation and responsible land management.',
    services: [
      'Habitat mapping',
      'Biodiversity baseline coordination',
      'Species observation systems',
      'Ecological sensitivity mapping',
      'Threat assessment',
      'Biodiversity indicators',
      'Community-based monitoring',
      'Nature-positive project support',
    ],
    ctaLabel: 'Discuss a Biodiversity Assessment',
    cardImageId: 'DJI_0219',
    heroImageId: 'DJI_0219',
    inlineImageIds: [
      'DJI_0223',
      'DJI_0180-1',
      'DJI_0151-1',
      'DJI_0211-1',
      'DJI_0200-1',
    ],
    relatedIds: [
      'restoration',
      'digital-intelligence',
      'carbon-nature-finance',
    ],
  },
  'community-enterprise': {
    id: 'community-enterprise',
    title: 'Community Development & Green Enterprise',
    headline:
      'Put local participation and opportunity at the heart of environmental action.',
    intro:
      'Long-term environmental programmes depend on meaningful local participation. EcoStawi supports community engagement, green skills, enterprise development and transparent participation models that connect environmental work with local opportunity.',
    services: [
      'Stakeholder mapping',
      'Participatory planning',
      'Community nursery and restoration enterprise support',
      'Youth and women-led enterprise development',
      'Farmer group strengthening',
      'Green skills training',
      'Community monitoring',
      'Benefit-sharing facilitation',
      'Grievance mechanism design',
    ],
    ctaLabel: 'Build a Community Partnership',
    cardImageId: 'DJI_0188',
    heroImageId: 'DJI_0066',
    inlineImageIds: ['Mpozi-1 (1)', 'Chara-6', 'Mpozi-2 (2)'],
    relatedIds: [
      'restoration',
      'climate-smart-agriculture',
      'carbon-nature-finance',
    ],
  },
};

export const SERVICE_PAGE_ORDER: ServiceRouteId[] = [
  'restoration',
  'climate-smart-agriculture',
  'digital-intelligence',
  'carbon-nature-finance',
  'biodiversity',
  'community-enterprise',
];

export function isServiceRoute(route: RouteId): route is ServiceRouteId {
  return (SERVICE_PAGE_ORDER as string[]).includes(route);
}
