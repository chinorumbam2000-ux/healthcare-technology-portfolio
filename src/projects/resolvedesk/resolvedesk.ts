/**
 * ResolveDesk by ProbeSyQ: every link and line of copy its project page and
 * homepage card show, in one place. The copy follows the approved wording kept
 * with the ResolveDesk source; nothing here goes beyond it.
 */
import assurance from './assurance-summary.json';

/** The public workspace (GitHub Pages, static, synthetic data only). */
export const LIVE_DEMO_URL = 'https://chinorumbam2000-ux.github.io/resolvedesk-by-probesyq/';

/** The public product documentation. The full-stack source is private: never link to it. */
export const DOCUMENTATION_URL = 'https://github.com/chinorumbam2000-ux/resolvedesk-by-probesyq';

export const RESOLVEDESK = {
  eyebrow: 'Featured project',
  title: 'ResolveDesk by ProbeSyQ',
  subtitle: 'Healthcare Application Support & Incident Resolution Platform',
  description:
    'ResolveDesk by ProbeSyQ is a healthcare application-support and incident-resolution platform designed to manage clinical information system disruptions through evidence-based investigation, corrective action, technical validation, operational recovery and knowledge retention.',
  primaryCta: 'Open the Public Workspace',
  secondaryCta: 'View Technical Documentation',
} as const;

/** The homepage card: what it is, what it demonstrates, and its two actions. */
export const RESOLVEDESK_CARD = {
  label: 'Clinical application support',
  meta: 'Full-stack application · Synthetic data',
  description:
    'ResolveDesk takes EHR, LIS and interface disruptions from clinical impact to a proven cause, a validated fix and a department that has recovered.',
  tags: [
    'EHR / LIS incident resolution',
    'Evidence-based investigation',
    'Validation & recovery',
    'Knowledge management',
  ],
} as const;

export const PROBLEM = {
  heading: 'The Problem It Addresses',
  items: [
    {
      title: '“Fixed” is not the same as proven',
      text: 'A corrected setting does not help until the held results arrive, with the right values, where clinicians look. ResolveDesk asks for the evidence before a ticket can be resolved.',
    },
    {
      title: 'A working system is not a recovered department',
      text: 'Results entered by hand still need reconciling and downtime procedures still need to end. Where patient care was affected, the ticket cannot close until the department confirms it.',
    },
    {
      title: 'Lessons disappear into closed tickets',
      text: 'Confirmed causes, fixes and validation become searchable, and similar past incidents appear during the next investigation.',
    },
  ],
} as const;

export const CAPABILITIES = {
  heading: 'What ResolveDesk Does',
  items: [
    {
      title: 'Clinical systems investigation',
      text: 'Impact on patient care, append-only notes, a suspected cause marked as unconfirmed, and structured hand-offs to interface, infrastructure and vendor teams.',
    },
    {
      title: 'Laboratory incident simulations',
      text: 'Six interactive incidents across analyzers, middleware, the LIS, interfaces and the EHR, worked from the first evidence to recovery.',
    },
    {
      title: 'Validation and recovery',
      text: 'Technical checks chosen for each kind of incident, then the department’s own confirmation, before closure.',
    },
    {
      title: 'Return to investigation',
      text: 'A fix that did not hold goes back to work, with the failed attempt kept unaltered.',
    },
    {
      title: 'Operational dashboard',
      text: 'What needs attention first, how long it has waited and which departments are affected. Every figure links to its tickets.',
    },
    {
      title: 'Knowledge and prevention',
      text: 'A library drawn from closed incidents, with prevention recommendations kept apart from completed work.',
    },
  ],
} as const;

/** One incident through the whole lifecycle: INC-1015, which can be worked as a simulation. */
export const INCIDENT = {
  heading: 'One Incident, From Disruption to Recovery',
  lead: 'Example: hematology results not reaching the LIS',
  intro: 'A synthetic case (INC-1015) that anyone can work through in the public workspace.',
  steps: [
    {
      title: 'Report',
      text: 'CBC results from both analyzers stop appearing in the LIS. The ED and ICU are waiting, so STAT results are entered by hand under a downtime procedure.',
    },
    {
      title: 'Investigate',
      text: 'Each system is checked in turn. The analyzers have sent their results, and the middleware is holding 142 of them because the LIS refuses its connection.',
    },
    {
      title: 'Confirm the cause',
      text: 'An overnight update had replaced the middleware’s connection settings with vendor defaults.',
    },
    {
      title: 'Correct',
      text: 'The settings are restored with the vendor. The 21 results already entered by hand are held back, so none is duplicated.',
    },
    {
      title: 'Validate',
      text: 'Synthetic test specimens reach the LIS with matching values, the queue is empty and the manual results agree.',
      required: 'Required before resolution',
    },
    {
      title: 'Recover',
      text: 'The hematology lead confirms normal work and the end of the downtime procedure.',
      required: 'Required before closure',
    },
    {
      title: 'Close and learn',
      text: 'After review, the incident joins the knowledge library with a recommendation: compare connection settings after every update.',
    },
  ],
} as const;

export const SCREENS = {
  heading: 'Inside ResolveDesk',
  intro: 'Captured from the public workspace as an Application Analyst. All data is synthetic.',
} as const;

const n = (value: number) => value.toLocaleString('en-US');

/**
 * The figures come from assurance-summary.json, an unedited copy of
 * docs/assurance-summary.json in the public ResolveDesk repository. Its
 * automated checks generate it. Replace the file; do not type numbers here.
 */
export const EVIDENCE = {
  heading: 'Architecture and Evidence',
  lead: 'A working full-stack application whose rules are enforced by the server, not only by the interface.',
  layers: ['React + TypeScript', 'Fastify API', 'PostgreSQL'],
  features: [
    'Server-side sessions and role-based access control',
    'One transaction per change, with conflicting updates refused',
    'Append-only audit history, enforced by the database',
  ],
  resultsHeading: 'Functional assurance, last recorded run',
  results: [
    `${n(assurance.unitTests)} unit tests and ${n(assurance.databaseTests)} database, API and security tests passed`,
    `${n(assurance.requestsToApi + assurance.requestsToWorkspace)} requests compared with a reference model: ${n(assurance.differences)} differences`,
    `Dashboard recalculated for ${n(assurance.dashboards)} sets of tickets: ${n(assurance.differences)} differences`,
    `${n(assurance.faultsCaught)} of ${n(assurance.faultsPlanted)} deliberately introduced faults caught`,
  ],
  note: 'The reference model is a separate implementation of the documented workflow, by the same author. It is not an outside audit.',
  tech: 'React · TypeScript · Fastify · PostgreSQL · REST API · RBAC · GitHub Pages',
} as const;

export const DATA_USE = {
  heading: 'Scope and Responsible Data Use',
  items: [
    'Synthetic data only: every incident, person and facility is fictional, and no PHI is used.',
    'No patient fields, a visible warning, and refusal of obvious patient identifiers in free text.',
    'The public workspace runs entirely in the browser. The server and database run separately and are not publicly deployed.',
    'ResolveDesk records support work. It is not connected to any clinical system and does not process HL7 messages.',
    'It has not been clinically validated, makes no compliance or certification claim, and is not ready for unrestricted production use.',
  ],
} as const;

export const EXPLORE = {
  heading: 'Explore ResolveDesk',
  recommendedLabel: 'Suggested path',
  recommended: ['Application Analyst', 'Incident Simulations', 'INC-1015'],
  primaryCta: 'Open the Public Workspace',
  secondaryCta: 'View Technical Documentation',
} as const;

export const SECTION_NAV = [
  { label: 'Problem', target: 'rd-problem-title' },
  { label: 'Capabilities', target: 'rd-capabilities-title' },
  { label: 'Incident', target: 'rd-incident-title' },
  { label: 'Screens', target: 'rd-screens-title' },
  { label: 'Evidence', target: 'rd-evidence-title' },
  { label: 'Data Use', target: 'rd-data-title' },
  { label: 'Explore', target: 'rd-explore-title' },
] as const;

/** Screenshots from the public workspace (1440 × 900), each with its purpose. */
export const HERO_SHOT = {
  width: 1440,
  height: 900,
  alt: 'ResolveDesk incident simulation for INC-1015: Hematology is in active disruption, the path from analyzer to middleware to LIS shows an issue identified at the middleware, and the evidence from the middleware queue is set beside the explanations to weigh.',
  caption: 'Investigating an interrupted hematology result feed (INC-1015). Synthetic data.',
} as const;

export const GALLERY = [
  {
    key: 'dashboard',
    title: 'Operational dashboard',
    purpose: 'What needs attention first, and which departments are affected.',
    width: 1440,
    height: 900,
    alt: 'The dashboard: unresolved, critical and high, escalated and unassigned tickets, those awaiting closure and the median resolution time, above findings from the records and a list of tickets in order of priority.',
  },
  {
    key: 'path',
    title: 'Affected system path',
    purpose: 'Each system’s state, from the evidence so far.',
    width: 1440,
    height: 900,
    alt: 'The path from analyzer to middleware to LIS after a correction: the analyzer is operational, and the middleware and LIS await verification while Hematology is recovering.',
  },
  {
    key: 'recovery',
    title: 'Validation and recovery',
    purpose: 'The checks behind the fix, and the department’s confirmation.',
    width: 1440,
    height: 900,
    alt: 'The resolution record of INC-1015: technical validation with four of four checks verified, department recovery with three of three points confirmed by the hematology night lead, and the closure review, beside the investigation notes.',
  },
  {
    key: 'knowledge',
    title: 'Knowledge library',
    purpose: 'Confirmed causes and validated fixes, ready to search.',
    width: 1440,
    height: 900,
    alt: 'The Knowledge page searched for “interface”: INC-1005 with its root cause, corrective action, workflow affected, technical validation, department recovery and a recommendation.',
  },
] as const;
