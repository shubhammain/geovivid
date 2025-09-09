import {
  type LucideIcon,
} from 'lucide-react';

export type Sector = {
  title: string;
  description: string;
  icon: LucideIcon;
  details: string[];
  image: string;
  aiHint: string;
};

export const sectors: Sector[] = [
  {
    title: 'Land & Property',
    description: 'Digitization, mapping, and valuation for modern land management.',
    icon: {} as LucideIcon,
    details: [
      'Land Records Digitization',
      'Cadastral Mapping & Ownership Verification',
      'Property Valuation & Investment Insights',
      'Encroachment & Illegal Construction Detection',
      'Land Use/Land Cover Classification',
      'Geo-enabled Title Verification',
    ],
    image: 'https://picsum.photos/800/600?random=1',
    aiHint: 'map city',
  },
  {
    title: 'Urban Development',
    description: 'Building smart cities with data-driven planning and management.',
    icon: {} as LucideIcon,
    details: [
      'Zonal Planning & Development Control',
      'Smart Utility Management',
      'Public Amenities Mapping',
      'Urban Sprawl Analysis',
      'Citizen Engagement Platforms',
      '3D City Models / Digital Twins',
    ],
    image: 'https://picsum.photos/800/600?random=2',
    aiHint: 'modern city',
  },
  {
    title: 'Environment',
    description: 'Protecting natural resources with advanced monitoring.',
    icon: {} as LucideIcon,
    details: [
      'Forestry & Green Cover Monitoring',
      'Water Resource Management',
      'Disaster Risk Mapping',
      'Air & Water Pollution Mapping',
      'Climate Change Impact Studies',
      'Carbon Footprint Tracking',
    ],
    image: 'https://picsum.photos/800/600?random=3',
    aiHint: 'forest aerial',
  },
  {
    title: 'Agriculture',
    description: 'Enhancing yields and efficiency with precision technology.',
    icon: {} as LucideIcon,
    details: [
      'Precision Agriculture',
      'Soil Health & Fertility Mapping',
      'Yield Forecasting',
      'Agri Supply Chain Optimization',
      'Crop Insurance Verification',
      'Village & Panchayat Asset Mapping',
    ],
    image: 'https://picsum.photos/800/600?random=4',
    aiHint: 'farm aerial',
  },
  {
    title: 'Utilities & Infrastructure',
    description: 'Optimizing essential networks for reliability and performance.',
    icon: {} as LucideIcon,
    details: [
      'Power Distribution Mapping',
      'Telecom Network Optimization',
      'Water Pipeline Mapping & Leak Detection',
      'Sewerage & Drainage Networks',
      'Renewable Energy Site Selection',
      'Asset Maintenance & Lifecycle Tracking',
    ],
    image: 'https://picsum.photos/800/600?random=5',
    aiHint: 'power lines',
  },
  {
    title: 'Transportation & Logistics',
    description: 'Creating smarter, more efficient mobility and supply chains.',
    icon: {} as LucideIcon,
    details: [
      'Road Network Mapping',
      'Public Transit Planning',
      'Logistics & Supply Chain',
      'Smart Mobility Solutions',
      'Port & Airport Logistics',
      'Traffic Congestion Management',
    ],
    image: 'https://picsum.photos/800/600?random=6',
    aiHint: 'highway interchange',
  },
  {
    title: 'Heritage & Tourism',
    description: 'Preserving culture and enhancing visitor experiences.',
    icon: {} as LucideIcon,
    details: [
      'Temple & Heritage Mapping',
      'Digital Tourism Platforms',
      'Crowd & Pilgrimage Management',
      'Heritage Conservation Mapping',
      'Geo-tagged Donation & Pilgrimage Apps',
      '3D Reconstructions & Virtual Tours',
    ],
    image: 'https://picsum.photos/800/600?random=7',
    aiHint: 'historic temple',
  },
  {
    title: 'Defense & Security',
    description: 'Strengthening national security with geospatial intelligence.',
    icon: {} as LucideIcon,
    details: [
      'Border Surveillance Mapping',
      'Base & Asset Mapping',
      'Disaster Response Command Centers',
      'Critical Infrastructure Security',
      'Crime Pattern Analysis',
    ],
    image: 'https://picsum.photos/800/600?random=8',
    aiHint: 'satellite dish',
  },
  {
    title: 'Mining',
    description: 'Sustainable extraction from exploration to reclamation.',
    icon: {} as LucideIcon,
    details: [
      'Mineral Exploration Mapping',
      'Mine Planning & Monitoring',
      'Illegal Mining Detection',
      'Oil & Gas Asset Mapping',
      'Rehabilitation Planning',
    ],
    image: 'https://picsum.photos/800/600?random=9',
    aiHint: 'open-pit mine',
  },
  {
    title: 'Healthcare',
    description: 'Improving public health outcomes with spatial analytics.',
    icon: {} as LucideIcon,
    details: [
      'Disease Outbreak Mapping',
      'Healthcare Accessibility Analysis',
      'Ambulance & Emergency Response Optimization',
      'Health Facility Asset Mapping',
      'Environmental Health Monitoring',
    ],
    image: 'https://picsum.photos/800/600?random=10',
    aiHint: 'hospital exterior',
  },
  {
    title: 'Education & Research',
    description: 'Empowering learning and discovery with geospatial data.',
    icon: {} as LucideIcon,
    details: [
      'School Distribution & Accessibility',
      'GIS in Research & Academia',
      'EdTech + GIS Platforms',
    ],
    image: 'https://picsum.photos/800/600?random=11',
    aiHint: 'university campus',
  },
  {
    title: 'Waste Management',
    description: 'Building circular economies through intelligent waste solutions.',
    icon: {} as LucideIcon,
    details: [
      'Smart Waste Collection',
      'Dumpyard & Landfill Mapping',
      'E-Waste & Hazardous Waste Tracking',
      'Circular Economy Models',
    ],
    image: 'https://picsum.photos/800/600?random=12',
    aiHint: 'recycling plant',
  },
];
