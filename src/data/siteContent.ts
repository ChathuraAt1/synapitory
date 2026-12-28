export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'features', label: 'Features' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'contact', label: 'Contact' },
];

export const COMPANY_INFO = {
  name: 'Synapitory',
  domain: 'synapitory.com',
  email: 'contact@synapitory.com',
  emailHref: 'mailto:contact@synapitory.com',
  founder: 'Naduni Wijesinghe',
  foundedDate: 'February 20, 2024',
  sriLanka: {
    entity: 'Synapitory Solutions (Pvt) Ltd.',
    label: 'Sri Lankan Office',
    addressLine1: 'No. 80, Galle Road',
    addressLine2: 'Colombo 03, Sri Lanka',
    phone: '+94 75 176 1203',
    phoneHref: 'tel:+94751761203',
  },
  usa: {
    entity: 'Synapitory Solutions LLC.',
    label: 'United States Office',
    addressLine1: '500 Elm Street',
    addressLine2: 'Dallas, TX 75202, USA',
    phone: '+1 214-314-0103',
    phoneHref: 'tel:+12143140103',
  },
};

export const CHALLENGES_LIST = [
  {
    index: '01',
    title: 'Fragmented supplier information',
    description:
      'Contacts, agreements, and product catalogs spread across spreadsheets, email threads, and separate folders slow down procurement reviews.',
  },
  {
    index: '02',
    title: 'Limited supplier performance visibility',
    description:
      'Without consistent delivery and quality records, recurring reliability issues remain hidden until they disrupt production schedules.',
  },
  {
    index: '03',
    title: 'Difficulty identifying supplier-related risks',
    description:
      'Operational, geographic, and single-source exposures are hard to evaluate consistently without shared criteria and review records.',
  },
  {
    index: '04',
    title: 'Unclear supply chain dependencies',
    description:
      'Teams often lack a clear map connecting individual suppliers to the specific materials, assemblies, and services they support.',
  },
  {
    index: '05',
    title: 'Difficulties reviewing supplier history',
    description:
      'Past observations, incident notes, and review cycles are difficult to reconstruct when renewing contracts or auditing vendors.',
  },
  {
    index: '06',
    title: 'Limited visibility for procurement planning',
    description:
      'Incomplete context makes it harder to compare alternatives, plan contingency sourcing, and prepare executive risk briefings.',
  },
];

export const ADVANTAGES_LIST = [
  {
    index: '01',
    title: 'Centralized supplier records',
    description:
      'Every supplier profile, category, supplied item, contact, and document reference organized in one consistent workspace.',
  },
  {
    index: '02',
    title: 'Structured performance monitoring',
    description:
      'Review delivery consistency, quality observations, and historical procurement patterns using comparable records.',
  },
  {
    index: '03',
    title: 'Configurable risk assessment',
    description:
      'Assess vendors using criteria, indicators, risk levels, notes, and review logs tailored to your organization.',
  },
  {
    index: '04',
    title: 'Clear dependency management',
    description:
      'Trace relationships across suppliers, materials, products, and services alongside documented mitigation plans.',
  },
  {
    index: '05',
    title: 'Organized forecasting summaries',
    description:
      'Prepare structured forecasting reviews grounded in recorded supplier history and configured risk thresholds.',
  },
  {
    index: '06',
    title: 'Better-informed procurement decisions',
    description:
      'Bring procurement, logistics, and risk teams around shared facts before operational bottlenecks escalate.',
  },
];

export interface PlatformFeature {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  details: string[];
  outcome: string;
}

export const FEATURES_LIST: PlatformFeature[] = [
  {
    id: 'supplier-management',
    number: '01',
    title: 'Supplier Management',
    shortTitle: 'Supplier Management',
    summary:
      'Organize supplier profiles, contact information, categories, supplied products and services, procurement relationships, and documentation references.',
    details: [
      'Structured vendor directory with regional and category taxonomy',
      'Linked records for contacts, supplied materials, and service scope',
      'Organized documentation references and review history timelines',
    ],
    outcome: 'One dependable source of truth for procurement records.',
  },
  {
    id: 'performance-monitoring',
    number: '02',
    title: 'Supplier Performance Monitoring',
    shortTitle: 'Performance Monitoring',
    summary:
      'Review delivery reliability, quality observations, procurement consistency, and historical performance information across active suppliers.',
    details: [
      'Comparative tracking of on-time delivery observations',
      'Quality inspection logs and variance annotations',
      'Historical trend reviews supporting renewal discussions',
    ],
    outcome: 'Early visibility into declining reliability before schedules slip.',
  },
  {
    id: 'risk-assessment',
    number: '03',
    title: 'Risk Assessment',
    shortTitle: 'Risk Assessment',
    summary:
      'Evaluate supplier-related risks using configurable categories, indicators, risk levels, notes, and review histories.',
    details: [
      'Configurable categories spanning operational, compliance, and continuity factors',
      'Clear risk levels with supporting context and reviewer notes',
      'Traceable assessment history for periodic governance reviews',
    ],
    outcome: 'Consistent risk scoring anchored in documented observations.',
  },
  {
    id: 'dependency-management',
    number: '04',
    title: 'Supply Chain Dependency Management',
    shortTitle: 'Dependency Management',
    summary:
      'Understand relationships between suppliers, materials, products, and services. Document dependencies, possible disruptions, and mitigation actions.',
    details: [
      'Visual linkage from supplier tiers to products and business services',
      'Identification of concentrated or single-source material exposure',
      'Mitigation planning notes and alternative supplier references',
    ],
    outcome: 'Clarity on what stops when a critical supplier faces disruption.',
  },
  {
    id: 'risk-forecasting',
    number: '05',
    title: 'Risk Forecasting',
    shortTitle: 'Risk Forecasting',
    summary:
      'Review data-based forecasting summaries using recorded supplier information, historical performance, and configured indicators or thresholds.',
    details: [
      'Threshold-guided review summaries built on recorded history',
      'Scenario perspective highlighting suppliers approaching warning levels',
      'Clear assumptions and review notes without opaque black-box claims',
    ],
    outcome: 'Structured forward-looking context for quarterly planning.',
  },
  {
    id: 'intelligence-reporting',
    number: '06',
    title: 'Intelligence Reporting',
    shortTitle: 'Intelligence Reporting',
    summary:
      'Understand supplier trends, risk distributions, performance information, and reporting summaries in a format ready for leadership review.',
    details: [
      'Portfolio-level risk distribution and category summaries',
      'Performance review snapshots across supplier segments',
      'Clean briefing structure for procurement and risk committees',
    ],
    outcome: 'Decision-ready summaries without manual spreadsheet assembly.',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  roleTitle: string;
  organization: string;
  avatarUrl: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testimonial-01',
    quote:
      'Before Synapitory, our supplier records, audit notes, and delivery logs lived across four different spreadsheets. Having everything in one structured workspace cut our quarterly vendor review prep time in half.',
    authorName: 'Nimali Perera',
    roleTitle: 'Procurement Director',
    organization: 'Serendib Precision Manufacturing',
    avatarUrl: '/testimonials.png',
  },
  {
    id: 'testimonial-02',
    quote:
      'Mapping tier-one and material dependencies gave our operations team immediate clarity on single-source exposure. We spotted two critical bottlenecks early and put secondary sourcing in place before peak season.',
    authorName: 'Daniel Brooks',
    roleTitle: 'Head of Supply Chain',
    organization: 'LoneStar Industrial Components',
    avatarUrl: '/testimonials (2).png',
  },
  {
    id: 'testimonial-03',
    quote:
      'The threshold-based risk forecasting and executive briefings changed how our risk committee operates. We walk into every monthly review with documented performance trends instead of last-minute data chasing.',
    authorName: 'Mei-Ling Tan',
    roleTitle: 'Operational Risk Lead',
    organization: 'Pacific Rim Logistics Group',
    avatarUrl: '/testimonials (3).png',
  },
  {
    id: 'testimonial-04',
    quote:
      'Having delivery reliability scores alongside supplier compliance documents saved our procurement analysts hours every week. Vendor renewals are now backed by clear historical evidence.',
    authorName: 'Arjun Fernando',
    roleTitle: 'VP of Operations',
    organization: 'Ceylon Packaging & Logistics',
    avatarUrl: '/testimonials (4).png',
  },
  {
    id: 'testimonial-05',
    quote:
      'Synapitory gave our governance team a consistent scoring framework across 140+ active suppliers. Every risk review note and mitigation action is traceable in seconds.',
    authorName: 'Rachel Foster',
    roleTitle: 'Director of Vendor Governance',
    organization: 'Meridian Health Systems',
    avatarUrl: '/testimonials (5).png',
  },
  {
    id: 'testimonial-06',
    quote:
      'We used to discover regional tier-two disruptions only after shipments slipped. Dependency mapping and early threshold alerts now give our sourcing team weeks of lead time to act.',
    authorName: 'Carlos Mendez',
    roleTitle: 'Strategic Sourcing Manager',
    organization: 'Apex Aerospace Supply',
    avatarUrl: '/testimonials (6).png',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What is Synapitory?',
    answer:
      'Synapitory is a Supplier Intelligence and Supply Chain Risk Forecasting platform designed to help organizations centralize supplier information, monitor supplier performance, evaluate operational risks, understand dependencies, and review structured forecasting summaries.',
  },
  {
    id: 'faq-2',
    question: 'How does Synapitory help manage suppliers?',
    answer:
      'Synapitory organizes supplier profiles, primary contacts, supplier categories, supplied products and services, procurement relationships, and documentation references within a structured record system so procurement teams can review vendor context quickly.',
  },
  {
    id: 'faq-3',
    question: 'Can I monitor supplier performance?',
    answer:
      'Yes. Organizations can structure and review delivery reliability, quality observations, procurement consistency, and historical performance information across suppliers, making patterns easier to evaluate during reviews and renewals.',
  },
  {
    id: 'faq-4',
    question: 'How does supplier risk assessment work?',
    answer:
      'Teams evaluate supplier-related risks using configurable categories, risk indicators, risk levels, contextual notes, and review histories. Criteria can be aligned with internal procurement policies and risk tolerance.',
  },
  {
    id: 'faq-5',
    question: 'What is supply chain dependency management?',
    answer:
      'Dependency management records how suppliers connect to materials, components, products, and operational services. Mapping those relationships helps teams recognize single-source dependencies, assess potential disruptions, and document mitigation actions.',
  },
  {
    id: 'faq-6',
    question: 'How does risk forecasting work?',
    answer:
      'Risk forecasting brings together recorded supplier information, historical performance trends, and configured indicators or thresholds to produce structured forecasting summaries for planning and risk review sessions.',
  },
  {
    id: 'faq-7',
    question: 'Can organizations review multiple suppliers?',
    answer:
      'Yes. The platform structure is designed to support multi-supplier networks, allowing teams to compare records across categories, regions, performance histories, and risk distributions in one organized view.',
  },
  {
    id: 'faq-8',
    question: 'How can I request a product demonstration?',
    answer:
      'You can submit your details using the Contact section below (currently running in frontend demo preview mode), or reach out directly to our Sri Lankan office at +94 75 176 1203 or our United States office at +1 214-314-0103.',
  },
];
