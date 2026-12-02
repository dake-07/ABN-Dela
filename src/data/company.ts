import type { PhotoKey } from './assets';
export const company = {
  name: 'ABN Dela Fortress Ltd',
  country: 'Ghana',
  email: 'abndelafortresltd@gmail.com',
  phone: '+233242662442',
  phoneDisplay: '+233 24 266 2442',
  whatsapp: 'https://wa.me/233242662442',
  postalAddress: 'P. O. Box NB 341, Nii Okaiman, Accra, Ghana',
  addressCode: 'GA-427-7773',
  description:
    'Dependable construction, civil engineering and facility management in Ghana, supported by agriculture and general goods supply.',
  vision:
    'To become a trusted, leading Ghanaian multi-sector company known for excellence, innovation, reliability and sustainable development.',
  mission:
    'To deliver high-quality, affordable and dependable solutions across our five business lines, creating value for clients, employees, partners and the wider community.',
};
export interface Service {
  name: string;
  slug: string;
  priority: 'primary' | 'supporting';
  verb: string;
  summary: string;
  headline: string;
  introduction: string;
  image?: PhotoKey;
  scope: { name: string; description: string }[];
  approach: { name: string; description: string }[];
  question: string;
}
export const services: Service[] = [
  {
    name: 'Facility Management',
    slug: 'facility-management',
    priority: 'primary',
    verb: 'Care for the everyday.',
    image: 'facilities',
    summary:
      'Practical care for buildings and grounds, so the spaces people rely on remain ready for use.',
    headline: 'Good spaces need everyday care.',
    introduction:
      'A well-kept building supports the people inside it. We provide maintenance, cleaning and grounds services for property owners, businesses and institutions, with the scope shaped around the needs of each facility.',
    scope: [
      {
        name: 'Building maintenance',
        description:
          'Routine building upkeep and inspections to identify work that needs attention.',
      },
      {
        name: 'Cleaning & janitorial',
        description:
          'Cleaning and janitorial work for buildings and shared spaces.',
      },
      {
        name: 'Grounds & landscaping',
        description:
          'Grounds maintenance and landscaping for the spaces around a property.',
      },
      {
        name: 'Electrical & plumbing upkeep',
        description:
          'Electrical and plumbing maintenance as part of the agreed facility scope.',
      },
      {
        name: 'Waste-management support',
        description: 'Support for the waste-management needs of a facility.',
      },
    ],
    approach: [
      {
        name: 'Understand the property',
        description:
          'Discuss how the building is used, the areas to cover and the upkeep already in place.',
      },
      {
        name: 'Agree the care plan',
        description:
          'Define tasks, visit schedules and practical arrangements with the client.',
      },
      {
        name: 'Review as needs change',
        description:
          'Check the work and discuss maintenance priorities as the property evolves.',
      },
    ],
    question: 'What does your property need?',
  },
  {
    name: 'Civil Engineering',
    slug: 'civil-engineering',
    priority: 'primary',
    verb: 'Establish solid foundations.',
    image: 'engineering',
    summary:
      'Roads, drainage, earthworks and site preparation that support the wider built environment.',
    headline: 'The groundwork for what comes next.',
    introduction:
      'Civil works connect a site to its purpose. Our civil engineering scope covers the preparation, infrastructure and supervision needed for roads, drainage and concrete works, guided by the requirements of each project.',
    scope: [
      {
        name: 'Roads & drainage',
        description: 'Road and drainage works within the agreed project scope.',
      },
      {
        name: 'Earthworks',
        description:
          'Earthworks and ground preparation for infrastructure and building sites.',
      },
      {
        name: 'Concrete works',
        description:
          'Concrete works for civil and infrastructure applications.',
      },
      {
        name: 'Site preparation',
        description: 'Preparing a site for the work that follows.',
      },
      {
        name: 'Infrastructure & supervision',
        description:
          'Infrastructure project delivery and supervision against agreed specifications.',
      },
    ],
    approach: [
      {
        name: 'Define the site requirements',
        description:
          'Understand the site, intended use and specifications before agreeing the scope.',
      },
      {
        name: 'Coordinate the works',
        description:
          'Plan the sequence of activities and the resources required for delivery.',
      },
      {
        name: 'Check through delivery',
        description:
          'Review safety, timelines and specifications as the work progresses.',
      },
    ],
    question: 'Let’s talk about your site.',
  },
  {
    name: 'Construction',
    slug: 'construction',
    priority: 'primary',
    verb: 'Create places with purpose.',
    image: 'architecture',
    summary:
      'Residential, commercial and institutional building work, from planning through to handover.',
    headline: 'Build for the way a place will be used.',
    introduction:
      'A building begins with a need: somewhere to live, work, learn or serve a community. We undertake new building, renovation and refurbishment work, keeping that purpose in view from planning through to handover.',
    scope: [
      {
        name: 'Residential buildings',
        description:
          'Building work for residential use, aligned with the client’s plans and requirements.',
      },
      {
        name: 'Commercial buildings',
        description: 'Construction for workplaces and commercial premises.',
      },
      {
        name: 'Institutional buildings',
        description:
          'Building work for institutions and the communities they serve.',
      },
      {
        name: 'Renovation & refurbishment',
        description:
          'Updating existing buildings to respond to changing needs.',
      },
    ],
    approach: [
      {
        name: 'Planning',
        description:
          'Clarify the intended use, specifications, scope and practical requirements.',
      },
      {
        name: 'Construction',
        description:
          'Coordinate the work with the team and project partners, reviewing progress along the way.',
      },
      {
        name: 'Handover',
        description:
          'Review the completed work with the client and maintain the relationship beyond completion.',
      },
    ],
    question: 'What are you planning to build?',
  },
  {
    name: 'Agriculture',
    slug: 'agriculture',
    priority: 'supporting',
    verb: 'Support productive land.',
    summary:
      'Animal and crop farming, farm management and agricultural inputs, with responsible resource use.',
    headline: 'Practical support for productive land.',
    introduction:
      'Our agricultural activities bring together poultry, livestock and crop production with farm management and agricultural inputs. The focus is practical support for the operation, with responsible use of the resources involved.',
    scope: [
      {
        name: 'Poultry & livestock',
        description:
          'Animal farming activities covering poultry and livestock.',
      },
      {
        name: 'Crop production',
        description:
          'Crop farming with attention to the land and resources involved.',
      },
      {
        name: 'Farm management',
        description:
          'Farm management support shaped around the operation’s requirements.',
      },
      {
        name: 'Agricultural inputs',
        description:
          'Inputs for farm operations, subject to the agreed requirements.',
      },
    ],
    approach: [
      {
        name: 'Understand the operation',
        description:
          'Discuss the type of farm, current activities and support required.',
      },
      {
        name: 'Plan around the resources',
        description:
          'Agree the work with attention to land, inputs and responsible resource use.',
      },
    ],
    question: 'Tell us about your farming needs.',
  },
  {
    name: 'General Goods Supply',
    slug: 'general-supplies',
    priority: 'supporting',
    verb: 'Keep operations equipped.',
    summary:
      'Materials, tools and everyday supplies for workplaces, projects and farm operations.',
    headline: 'The right supplies start with a clear brief.',
    introduction:
      'Work depends on having the goods it needs. We supply a range of materials, equipment and everyday products for organisations, projects and individuals. Tell us the specification and quantities so the requirement can be reviewed.',
    scope: [
      {
        name: 'Office supplies',
        description: 'Everyday supplies for offices and organisational use.',
      },
      {
        name: 'Building materials',
        description: 'Materials for construction and property work.',
      },
      {
        name: 'Cleaning products',
        description: 'Products for cleaning and facility upkeep.',
      },
      {
        name: 'Tools & equipment',
        description: 'Tools and equipment for project and operational needs.',
      },
      {
        name: 'Agricultural inputs',
        description: 'Inputs that support farming activities.',
      },
    ],
    approach: [
      {
        name: 'Share the specification',
        description:
          'List the goods, sizes or grades, quantities and intended use.',
      },
      {
        name: 'Confirm the requirement',
        description:
          'Review availability and practical arrangements before an order is agreed.',
      },
    ],
    question: 'What does your operation need?',
  },
];
export const primaryServices = services.filter(
  (service) => service.priority === 'primary',
);
export const supportingServices = services.filter(
  (service) => service.priority === 'supporting',
);
export const divisions = services;
export const process = [
  {
    name: 'Listen',
    description: 'Understand your needs and the outcome you have in mind.',
  },
  {
    name: 'Plan',
    description: 'Map the approach, resources and practical requirements.',
  },
  {
    name: 'Deliver',
    description: 'Carry out the work with our team and project partners.',
  },
  {
    name: 'Check',
    description:
      'Review safety, timelines and specifications as work progresses.',
  },
  {
    name: 'Hand over',
    description: 'Complete the work with you and keep the relationship going.',
  },
];
export const values = [
  'Integrity',
  'Excellence',
  'Reliability',
  'Professionalism',
  'Customer focus',
  'Innovation',
  'Safety',
  'Sustainability',
];
