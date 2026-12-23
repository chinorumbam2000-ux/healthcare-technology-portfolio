/**
 * The portfolio homepage: who I am, what I focus on, and the featured
 * projects. The project copy comes from each project's own copy module.
 */
import type { Action } from '../components/ActionButtons';
import { ABOUT, LIVE_APP_URL, SIGNAL, SOURCE_CODE_URL as SIGNAL_SOURCE_URL } from '../projects/signal/signal';
import {
  LIVE_DEMO_URL,
  RESOLVEDESK,
  RESOLVEDESK_CARD,
  SOURCE_CODE_URL as RESOLVEDESK_SOURCE_URL,
} from '../projects/resolvedesk/resolvedesk';
import {
  HANALYZE,
  HANALYZE_CARD,
  LIVE_DEMO_URL as HANALYZE_LIVE_URL,
  SOURCE_CODE_URL as HANALYZE_SOURCE_URL,
} from '../projects/hanalyze/hanalyze';
import type { PageId } from '../site';

export const HOME = {
  eyebrow: 'Healthcare Technology Portfolio',
  lede: 'I hold a Master of Science in Healthcare Technology (MSHT) and bring a background in Medical Laboratory Sciences. I build working healthcare technology projects that connect laboratory and clinical workflows with the systems and data that support them.',
  focus: {
    heading: 'Focus areas',
    items: [
      'EHR / LIS application analysis',
      'Clinical information systems',
      'Healthcare interoperability',
      'Healthcare analytics engineering & BI',
      'Troubleshooting & root cause',
      'Healthcare AI',
    ],
  },
  roles: ABOUT.roles,
} as const;

export const PROJECTS_INTRO = {
  heading: 'Featured projects',
  text: 'Three working projects, each with a live demo and public source code. Signal shows how health data moves and what it reveals; ResolveDesk shows how the systems carrying that data are supported when something goes wrong; H-Analyze shows how operational data becomes governed, trustworthy analytics.',
} as const;

export type ProjectCardContent = {
  page: Exclude<PageId, 'home'>;
  label: string;
  title: string;
  subtitle: string;
  meta: string;
  description: string;
  tagsHeading: string;
  tags: ReadonlyArray<string>;
  primary: Action;
  secondary: Action;
};

export const PROJECT_CARDS: ReadonlyArray<ProjectCardContent> = [
  {
    page: 'signal',
    label: 'Health data & interoperability',
    title: 'Signal by ProbeSyQ',
    subtitle: 'Outbreak Intelligence',
    meta: `${SIGNAL.programLabel} · Synthetic data`,
    description:
      'A vendor-agnostic outbreak intelligence sidecar, designed to sit alongside existing laboratory and EHR systems and use standards-based interoperability, including HL7 v2 and FHIR, to help healthcare and public-health teams make better use of routine laboratory data for earlier disease surveillance.',
    tagsHeading: 'Demonstrates',
    tags: [
      'Healthcare interoperability',
      'Outbreak intelligence',
      'Public-health analytics',
      'Standards-based exchange (HL7 v2, FHIR)',
      'Health-data product thinking',
    ],
    primary: { label: SIGNAL.primaryCta, href: LIVE_APP_URL },
    secondary: { label: SIGNAL.secondaryCta, href: SIGNAL_SOURCE_URL },
  },
  {
    page: 'resolvedesk',
    label: RESOLVEDESK_CARD.label,
    title: RESOLVEDESK.title,
    subtitle: RESOLVEDESK.subtitle,
    meta: RESOLVEDESK_CARD.meta,
    description: RESOLVEDESK_CARD.description,
    tagsHeading: 'Demonstrates',
    tags: RESOLVEDESK_CARD.tags,
    primary: { label: RESOLVEDESK.primaryCta, href: LIVE_DEMO_URL },
    secondary: { label: RESOLVEDESK.secondaryCta, href: RESOLVEDESK_SOURCE_URL },
  },
  {
    page: 'h-analyze',
    label: HANALYZE_CARD.label,
    title: HANALYZE.title,
    subtitle: HANALYZE.subtitle,
    meta: HANALYZE_CARD.meta,
    description: HANALYZE_CARD.description,
    tagsHeading: 'Demonstrates',
    tags: HANALYZE_CARD.tags,
    primary: { label: HANALYZE.primaryCta, href: HANALYZE_LIVE_URL },
    secondary: { label: HANALYZE.secondaryCta, href: HANALYZE_SOURCE_URL },
  },
];

/**
 * Anchors that belonged to the Signal case study when it was the portfolio's
 * only page. A link to one of them at the homepage is forwarded to signal/.
 */
export const SIGNAL_ANCHORS = [
  'signal-title', 'demo-access-title', 'pitch-title', 'problem-title', 'why-now-title', 'built-title',
  'demo-title', 'proof-title', 'rai-title', 'biz-title', 'about-title', 'reflection-title',
  'credits-title', 'sources-title', 'ai-disclosure-title',
] as const;
