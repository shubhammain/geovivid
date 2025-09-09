import {
  MapPin,
  Building2,
  Leaf,
  Tractor,
  Network,
  Truck,
  Landmark,
  Shield,
  Pickaxe,
  Hospital,
  BookOpen,
  Recycle,
  Banknote,
  Factory,
  Cpu,
  type LucideIcon,
} from 'lucide-react';

export type Sector = {
  title: string;
  description: string;
  icon: LucideIcon;
  details: string[];
};

export const sectors: Sector[] = [
  {
    title: 'Land & Property',
    description: 'Digitization, mapping, and valuation for modern land management.',
    icon: MapPin,
    details: [
      'Land Records Digitization',
      'Cadastral Mapping & Ownership Verification',
      'Property Valuation & Investment Insights',
      'Encroachment & Illegal Construction Detection',
      'Land Use/Land Cover Classification',
      'Geo-enabled Title Verification',
    ],
  },
  {
    title: 'Urban Development',
    description: 'Building smart cities with data-driven planning and management.',
    icon: Building2,
    details: [
      'Zonal Planning & Development Control',
      'Smart Utility Management',
      'Public Amenities Mapping',
      'Urban Sprawl Analysis',
      'Citizen Engagement Platforms',
      '3D City Models / Digital Twins',
    ],
  },
  {
    title: 'Environment',
    description: 'Protecting natural resources with advanced monitoring.',
    icon: Leaf,
    details: [
      'Forestry & Green Cover Monitoring',
      'Water Resource Management',
      'Disaster Risk Mapping',
      'Air & Water Pollution Mapping',
      'Climate Change Impact Studies',
      'Carbon Footprint Tracking',
    ],
  },
  {
    title: 'Agriculture',
    description: 'Enhancing yields and efficiency with precision technology.',
    icon: Tractor,
    details: [
      'Precision Agriculture',
      'Soil Health & Fertility Mapping',
      'Yield Forecasting',
      'Agri Supply Chain Optimization',
      'Crop Insurance Verification',
      'Crop Insurance Verification',
      'Village & Panchayat Asset Mapping',
    ],
  },
  {
    title: 'Utilities & Infrastructure',
    description: 'Optimizing essential networks for reliability and performance.',
    icon: Network,
    details: [
      'Power Distribution Mapping',
      'Telecom Network Optimization',
      'Water Pipeline Mapping & Leak Detection',
      'Sewerage & Drainage Networks',
      'Renewable Energy Site Selection',
      'Asset Maintenance & Lifecycle Tracking',
    ],
  },
  {
    title: 'Transportation & Logistics',
    description: 'Creating smarter, more efficient mobility and supply chains.',
    icon: Truck,
    details: [
      'Road Network Mapping',
      'Public Transit Planning',
      'Logistics & Supply Chain',
      'Smart Mobility Solutions',
      'Port & Airport Logistics',
      'Traffic Congestion Management',
    ],
  },
  {
    title: 'Heritage & Tourism',
    description: 'Preserving culture and enhancing visitor experiences.',
    icon: Landmark,
    details: [
      'Temple & Heritage Mapping',
      'Digital Tourism Platforms',
      'Crowd & Pilgrimage Management',
      'Heritage Conservation Mapping',
      'Geo-tagged Donation & Pilgrimage Apps',
      '3D Reconstructions & Virtual Tours',
    ],
  },
  {
    title: 'Defense & Security',
    description: 'Strengthening national security with geospatial intelligence.',
    icon: Shield,
    details: [
      'Border Surveillance Mapping',
      'Base & Asset Mapping',
      'Disaster Response Command Centers',
      'Critical Infrastructure Security',
      'Crime Pattern Analysis',
    ],
  },
  {
    title: 'Mining',
    description: 'Sustainable extraction from exploration to reclamation.',
    icon: Pickaxe,
    details: [
      'Mineral Exploration Mapping',
      'Mine Planning & Monitoring',
      'Illegal Mining Detection',
      'Oil & Gas Asset Mapping',
      'Rehabilitation Planning',
    ],
  },
  {
    title: 'Healthcare',
    description: 'Improving public health outcomes with spatial analytics.',
    icon: Hospital,
    details: [
      'Disease Outbreak Mapping',
      'Healthcare Accessibility Analysis',
      'Ambulance & Emergency Response Optimization',
      'Health Facility Asset Mapping',
      'Environmental Health Monitoring',
    ],
  },
  {
    title: 'Education & Research',
    description: 'Empowering learning and discovery with geospatial data.',
    icon: BookOpen,
    details: [
      'School Distribution & Accessibility',
      'GIS in Research & Academia',
      'EdTech + GIS Platforms',
    ],
  },
  {
    title: 'Waste Management',
    description: 'Building circular economies through intelligent waste solutions.',
    icon: Recycle,
    details: [
      'Smart Waste Collection',
      'Dumpyard & Landfill Mapping',
      'E-Waste & Hazardous Waste Tracking',
      'Circular Economy Models',
    ],
  },
  {
    title: 'Finance & Insurance',
    description: 'Mitigating risk and finding opportunities with geo-analytics.',
    icon: Banknote,
    details: [
      'Branch & ATM Location Optimization',
      'Credit Risk Mapping',
      'Insurance Claim Verification',
      'Financial Inclusion Analytics',
    ],
  },
  {
    title: 'Energy & Industry',
    description: 'Powering industrial growth with smart, sustainable planning.',
    icon: Factory,
    details: [
      'Industrial Zone Planning',
      'Oil & Gas Infrastructure Mapping',
      'Smart Grid Management',
      'Carbon Neutrality Planning',
    ],
  },
  {
    title: 'Technology & Innovation',
    description: 'Developing next-gen platforms for a geo-enabled world.',
    icon: Cpu,
    details: [
      'WebGIS Platforms',
      'AI-Powered Predictive Analytics',
      'Drone & UAV Surveys',
      '3D GIS & Digital Twins',
      'Blockchain + GIS Solutions',
    ],
  },
];
