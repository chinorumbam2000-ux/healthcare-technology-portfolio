/**
 * ResolveDesk by ProbeSyQ: every link and line of copy its project page and
 * homepage card show, in one place. The copy is taken from the approved
 * recruiter content in the ResolveDesk repository (docs/portfolio-content.md);
 * nothing here goes beyond it.
 */

/** The public recruiter demo (GitHub Pages, static, synthetic data only). */
export const LIVE_DEMO_URL = 'https://chinorumbam2000-ux.github.io/resolvedesk-by-probesyq/';

/** The full-stack source repository (public). */
export const SOURCE_CODE_URL = 'https://github.com/chinorumbam2000-ux/resolvedesk-by-probesyq';

export const RESOLVEDESK = {
  eyebrow: 'Featured project',
  title: 'ResolveDesk by ProbeSyQ',
  subtitle: 'Healthcare Application Support & Issue Resolution Platform',
  description:
    'ResolveDesk by ProbeSyQ is a healthcare application-support platform built around realistic EHR, LIS and interface incidents. It takes an issue from report through triage, troubleshooting and escalation to a documented root cause, corrective action and validation before resolution and closure. It is a working full-stack application, demonstrated publicly with synthetic data.',
  primaryCta: 'Try Live Demo',
  secondaryCta: 'View Source Code',
} as const;

/** The homepage card: the approved card copy and its two actions. */
export const RESOLVEDESK_CARD = {
  label: 'Clinical application support',
  meta: 'Full-stack application · Synthetic data',
  description:
    'A working platform for EHR, LIS and clinical application support, built around realistic healthcare incidents. It takes an issue through triage, investigation and escalation to a documented root cause, validation and closure.',
  tags: [
    'EHR / LIS application support',
    'Healthcare IT operations',
    'Troubleshooting & escalation',
    'Root cause & validation',
    'Support workflow design',
    'Access control & system operations',
  ],
} as const;

export const DEMONSTRATES = {
  heading: 'What ResolveDesk Demonstrates',
  paragraphs: [
    'Healthcare application teams support systems where a failure reaches patient care: a laboratory result that never arrives in the EHR, imaging orders that stop crossing an interface, a hospitalist who cannot sign notes. Resolving these well means recording the clinical impact, investigating methodically, involving the right team and proving the fix worked before calling the issue done.',
    'ResolveDesk was built to model that work. Staff report an issue with its patient-care impact and workaround. Analysts triage, assign and investigate it, escalate to the Interface, Infrastructure or Vendor Support team when needed, and resolve it only after documenting the root cause, corrective action and validation. A resolved ticket is reviewed before it is closed.',
  ],
  items: [
    {
      title: 'EHR and LIS application support',
      text: 'Triage, assignment with visible analyst workload, priority management and structured troubleshooting notes.',
    },
    {
      title: 'Healthcare workflow awareness',
      text: 'Every ticket records the department, scope of impact, patient-care impact and the workaround or downtime procedure in use.',
    },
    {
      title: 'Interoperability support',
      text: 'HL7 and interface incidents such as failed ORU result delivery, interface queue review, escalation to the Interface Team and confirmation that results reached the EHR.',
    },
    {
      title: 'Root cause and validation discipline',
      text: 'A ticket cannot be resolved without a root cause, corrective action and the validation performed; closure is a separate review step.',
    },
    {
      title: 'Application operations concepts',
      text: 'Sign-in with server-side sessions, role-based access enforced by the API, an append-only audit history, PostgreSQL persistence and protection against conflicting updates.',
    },
  ],
} as const;

/** The guided incident in the live demo (INC-1001). It has no escalation of its own. */
export const SCENARIO = {
  heading: 'Example Support Scenario',
  lead: 'Laboratory result not appearing in the EHR',
  intro: 'The guided incident in the live demo follows this synthetic case (INC-1001):',
  steps: [
    {
      title: 'Reported',
      text: 'An ED charge nurse cannot see a complete blood count in the EHR for a patient being evaluated for possible sepsis. Patient-care impact: yes. Workaround: the laboratory reads results by phone with read-back.',
    },
    { title: 'Triaged and assigned', text: 'To an interface analyst at High priority.' },
    { title: 'LIS result confirmed', text: 'The result is final in the laboratory system.' },
    {
      title: 'Interface problem identified',
      text: 'The outbound HL7 ORU result message is in Failed status in the interface queue; the EHR rejected it with “Ordering provider not found.”',
    },
    {
      title: 'Root cause',
      text: 'The ordering provider’s identifier changed during re-credentialing, but the LIS-to-EHR provider cross-reference still held the old one. Three more results for the same provider had failed.',
    },
    {
      title: 'Corrective action',
      text: 'The cross-reference was updated and all four messages resubmitted and accepted.',
    },
    {
      title: 'Validation',
      text: 'The results display correctly in the EHR, the ED nurse confirmed visibility, and the error queue is empty.',
    },
    { title: 'Resolved, then closed', text: 'After a post-resolution review with credentialing.' },
  ],
  escalationNote: {
    title: 'Where escalation comes in',
    text: 'INC-1001 itself did not need an escalation. The guided incident continues with escalation: INC-1005 shows an outage escalated to the Infrastructure Team and then resumed, and in INC-1008 the visitor takes a pathology report ticket that is waiting on the Interface Team through to resolution and closure.',
  },
} as const;

/** The support lifecycle. Escalation is optional; validation is required. */
export const WORKFLOW = {
  heading: 'How It Works',
  steps: [
    { label: 'Report' },
    { label: 'Triage' },
    { label: 'Assign' },
    { label: 'Investigate' },
    { label: 'Escalate if required', optional: true },
    { label: 'Corrective Action' },
    { label: 'Validate', required: true },
    { label: 'Resolve' },
    { label: 'Close' },
  ],
  rule: 'Validation is required before resolution.',
  ruleText: 'A ticket cannot be resolved without a root cause, corrective action and the validation performed; closure is a separate review step.',
  statuses:
    'Statuses: New, Open, In Progress, Pending, Escalated, Resolved, Closed. Every status or priority change needs a reason, and every action is recorded in the ticket’s audit history.',
} as const;

export const SCREENS = {
  heading: 'Inside ResolveDesk',
  intro: 'Captured from the public recruiter demo, on its fixed synthetic dataset, as an Application Analyst.',
} as const;

export const ARCHITECTURE = {
  heading: 'Technical Architecture',
  lead: 'A working full-stack application. The support lifecycle is enforced by the server, not only by the interface.',
  /** Top to bottom; each layer after the first names the connection above it. */
  layers: [
    { label: 'React + TypeScript', detail: 'Browser' },
    { via: 'JSON API, same origin, session cookie', label: 'Fastify API', detail: 'Session check → permission check → shared workflow rules' },
    { via: 'One transaction per change', label: 'PostgreSQL', detail: 'Persistence and the append-only audit history' },
  ],
  features: [
    { title: 'Authentication', text: 'Sign-in with server-side sessions in HttpOnly cookies, and scrypt password hashing.' },
    { title: 'Role-based access control', text: 'One permission table for Requesters, Analysts and Administrators, enforced on every API request.' },
    { title: 'Transactional actions', text: 'A change and its audit events are saved together or not at all.' },
    { title: 'Concurrency protection', text: 'Optimistic concurrency, so two analysts cannot silently overwrite each other.' },
    { title: 'Append-only audit history', text: 'Every action is recorded, and the history is enforced as append-only by the database.' },
  ],
  testing: 'Over 900 automated tests (752 unit tests and 172 PostgreSQL integration tests) in the repository.',
  techLabel: 'Technology',
  tech: 'React · TypeScript · Fastify · PostgreSQL · REST API · RBAC · Server-side Sessions · Docker · GitHub Pages',
} as const;

export const DATA_USE = {
  heading: 'Responsible Healthcare Data Use',
  items: [
    'Every scenario, patient situation, staff member and facility is synthetic.',
    'No real patient information is used, and the support workflow does not need any: tickets describe what a system did, not who the patient was.',
    'The intake form has no patient fields, shows a data-minimization warning, and refuses free text containing obvious patient identifiers (labelled MRNs or dates of birth, SSN-formatted numbers, labelled patient names).',
    'The public demo contains no backend, database or secrets.',
    'ResolveDesk is not represented as HIPAA compliant, certified, or production clinical software.',
  ],
} as const;

export const LIVE_DEMO = {
  heading: 'Live Recruiter Demo',
  paragraphs: [
    'The public recruiter demo is a static, synthetic-data build on GitHub Pages, for immediate access with no account. Choose a role and explore; changes last only for the browser session.',
    'The GitHub repository contains the complete full-stack implementation: API, PostgreSQL schema, authentication, sessions, role-based access and tests.',
  ],
  recommendedLabel: 'Recommended demo',
  recommended: ['Application Analyst', 'Try a guided incident', 'follow the laboratory-result scenario'],
  primaryCta: 'Try Live Demo',
  secondaryCta: 'View Full Source',
} as const;

export const SECTION_NAV = [
  { label: 'Demonstrates', target: 'rd-demonstrates-title' },
  { label: 'Scenario', target: 'rd-scenario-title' },
  { label: 'How It Works', target: 'rd-workflow-title' },
  { label: 'Screens', target: 'rd-screens-title' },
  { label: 'Architecture', target: 'rd-architecture-title' },
  { label: 'Data Use', target: 'rd-data-title' },
  { label: 'Live Demo', target: 'rd-live-title' },
] as const;

/** Screenshots from the live demo (1440 px wide captures), each with its purpose. */
export const HERO_SHOT = {
  width: 1440,
  height: 900,
  alt: 'ResolveDesk ticket INC-1001, “CBC results not appearing in EHR”: High priority, Closed, in the Interface / HL7 category, tracked against the Outbound Results Interface (ORU^R01) for the Emergency Department, with the guided-incident walkthrough above it.',
  caption: 'INC-1001 in the live demo: a CBC result missing from the EHR, tracked against the outbound ORU^R01 results interface, with the guided-incident walkthrough. Synthetic data.',
} as const;

export const GALLERY = [
  {
    key: 'dashboard',
    title: 'Support Operations Dashboard',
    purpose: 'A support operation at a glance: open, new, in-progress, critical/high and resolved work, average resolution time and the most recent tickets.',
    width: 1440,
    height: 900,
    alt: 'The Support Operations Dashboard: metric cards for open tickets, new tickets, in progress, critical or high priority, resolved tickets and average resolution time, above a table of recent tickets.',
  },
  {
    key: 'queue',
    title: 'Ticket queue',
    purpose: 'Triage: priority and status badges, assignment, search and filters across EHR, LIS, interface and departmental systems.',
    width: 1440,
    height: 900,
    alt: 'The ticket queue: search, sort and filters for status, priority, category, application, department and assigned analyst, above 24 tickets with priority and status badges and assigned analysts.',
  },
  {
    key: 'escalation',
    title: 'Interface Team escalation',
    purpose: 'Troubleshooting and collaboration: investigation notes from the LIS to EHR filing, and an escalation with reason, notes and change reference.',
    width: 1440,
    height: 900,
    alt: 'Ticket INC-1008: clinical and operational impact, three investigation entries from LIS report status to EHR document filing, and a current escalation to the Interface Team awaiting response, with its reason and change reference.',
  },
  {
    key: 'resolution',
    title: 'Root cause, resolution and validation',
    purpose: 'Support discipline: documented root cause, corrective action, validation and closure review, beside the investigation.',
    width: 1440,
    height: 1300,
    alt: 'Ticket INC-1001: five investigation entries beside the documented root cause, no escalation recorded, the resolution with its closure review, and the validation verified before resolution.',
  },
] as const;
