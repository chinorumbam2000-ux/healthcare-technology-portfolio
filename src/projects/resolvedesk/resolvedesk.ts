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
    'ResolveDesk by ProbeSyQ is a healthcare application-support platform built around realistic EHR, LIS and interface incidents. It is a working full-stack application, demonstrated publicly with synthetic data.',
  primaryCta: 'Try Live Demo',
  secondaryCta: 'View Source Code',
} as const;

/** The homepage card: what it is, what it demonstrates, and its two actions. */
export const RESOLVEDESK_CARD = {
  label: 'Clinical application support',
  meta: 'Full-stack application · Synthetic data',
  description:
    'ResolveDesk by ProbeSyQ is a full-stack healthcare application support platform for managing EHR, LIS, interface, and clinical system incidents from initial disruption through investigation, escalation, resolution, validation, and workflow recovery.',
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
  items: [
    {
      title: 'EHR and LIS application support',
      text: 'Intake that records clinical impact and workarounds, triage, priority management and assignment with visible analyst workload.',
    },
    {
      title: 'Investigation and troubleshooting',
      text: 'Structured, append-only investigation notes that build toward a confirmed root cause.',
    },
    {
      title: 'Interface and HL7 incident management',
      text: 'Incidents such as failed ORU result delivery and interface-queue review, tracked and investigated as support work.',
    },
    {
      title: 'Escalation and collaboration',
      text: 'Escalation to Interface, Infrastructure, Security, Database or Vendor Support, with the analyst’s ownership kept visible.',
    },
    {
      title: 'Root cause and validation discipline',
      text: 'No resolution without a root cause, corrective action and validation; closure is a separate review.',
    },
    {
      title: 'Role-based operational support',
      text: 'Separate experiences for requesters, analysts and administrators, with access enforced by the server.',
    },
  ],
} as const;

/**
 * The support lifecycle, told through INC-1001, one of the demo's guided
 * laboratory support simulations. INC-1001 had no escalation: that step points
 * to the INC-1015 simulation instead.
 */
export const INCIDENT = {
  heading: 'How ResolveDesk Handles a Healthcare Support Incident',
  lead: 'Example: a laboratory result not appearing in the EHR',
  intro: 'Each step below is shown with a synthetic case from the live demo (INC-1001). It is one of ResolveDesk’s guided laboratory support simulations, which an Application Analyst works with the same investigation, escalation, resolution and validation actions as the rest of the application; others cover analyzer-to-LIS transmission failures, corrected-result propagation and critical-result alerting.',
  steps: [
    {
      title: 'Report',
      text: 'A healthcare application issue is reported with its clinical and operational impact.',
      example: 'An ED charge nurse cannot see a complete blood count in the EHR for a patient being evaluated for possible sepsis. Workaround: the laboratory reads results by phone with read-back.',
    },
    {
      title: 'Triage & Assign',
      text: 'Priority, ownership and the affected system are established.',
      example: 'High priority, assigned to an interface analyst, against the outbound results interface.',
    },
    {
      title: 'Investigate',
      text: 'The analyst checks application state, workflow and interface behavior.',
      example: 'The result is final in the LIS, but the outbound HL7 ORU message is Failed in the interface queue: “Ordering provider not found.” The provider’s identifier changed during re-credentialing; the LIS-to-EHR cross-reference still held the old one.',
    },
    {
      title: 'Escalate if Required',
      text: 'The issue may move to Interface, Infrastructure, Security, Database or Vendor Support while analyst ownership remains visible.',
      example: 'INC-1001 did not need escalation. In the INC-1015 simulation, hematology results held in the middleware after a vendor update are escalated to Vendor Support, who correct the middleware, while the analyst keeps the ticket and protects the results entered by hand during downtime.',
    },
    {
      title: 'Corrective Action',
      text: 'The underlying issue is addressed.',
      example: 'The cross-reference was updated and all four failed messages resubmitted and accepted.',
    },
    {
      title: 'Validate',
      text: 'The analyst confirms expected system behavior has been restored.',
      example: 'The results display correctly in the EHR, the ED nurse confirmed visibility, and the error queue is empty.',
      required: 'Required before resolution',
    },
    {
      title: 'Resolve & Close',
      text: 'Root cause, corrective action and validation are documented before formal closure.',
      example: 'Resolved with all three documented, then closed after a post-resolution review with credentialing.',
    },
  ],
} as const;

export const SCREENS = {
  heading: 'Inside ResolveDesk',
  intro: 'Captured from the public recruiter demo as an Application Analyst.',
} as const;

export const ARCHITECTURE = {
  heading: 'Technical Architecture',
  lead: 'A working full-stack application. The support lifecycle is enforced by the server, not only by the interface.',
  layers: ['React + TypeScript', 'Fastify API', 'PostgreSQL'],
  features: [
    'Server-side authentication and role-based access control',
    'Transactional workflow actions',
    'Optimistic concurrency protection',
    'Append-only audit history',
  ],
  testing: 'Over 900 automated tests (775 unit tests and 172 PostgreSQL integration tests) in the repository.',
  tech: 'React · TypeScript · Fastify · PostgreSQL · REST API · RBAC · GitHub Pages',
} as const;

export const DATA_USE = {
  heading: 'Responsible Healthcare Data Use',
  items: [
    'Synthetic support scenarios only: every patient situation, staff member and facility is fictional.',
    'No real patient information or PHI is used; tickets describe what a system did, not who the patient was.',
    'Data-minimization safeguards: no patient fields, a visible warning, and refusal of obvious patient identifiers in free text.',
    'The recruiter demo is a static build that keeps its synthetic data in the browser’s memory; the full-stack implementation is on GitHub.',
    'ResolveDesk is not represented as production clinical software, and makes no compliance or certification claim.',
  ],
} as const;

export const EXPLORE = {
  heading: 'Explore ResolveDesk',
  recommendedLabel: 'Recommended demo',
  recommended: ['Application Analyst', 'Try a guided incident'],
  primaryCta: 'Try Live Demo',
  secondaryCta: 'View Full Source',
} as const;

export const SECTION_NAV = [
  { label: 'Demonstrates', target: 'rd-demonstrates-title' },
  { label: 'Incident', target: 'rd-incident-title' },
  { label: 'Screens', target: 'rd-screens-title' },
  { label: 'Architecture', target: 'rd-architecture-title' },
  { label: 'Data Use', target: 'rd-data-title' },
  { label: 'Explore', target: 'rd-explore-title' },
] as const;

/** Screenshots from the live demo (1440 px wide captures), each with its purpose. */
export const HERO_SHOT = {
  width: 1440,
  height: 900,
  alt: 'ResolveDesk ticket INC-1001, “CBC results not appearing in EHR”: High priority, Closed, in the Interface / HL7 category, tracked against the Outbound Results Interface (ORU^R01) for the Emergency Department, with an option below the analyst actions to work it as a guided incident.',
  caption: 'INC-1001 in the live demo: a CBC result missing from the EHR, which can be worked as a guided incident. Synthetic data.',
} as const;

export const GALLERY = [
  {
    key: 'dashboard',
    title: 'Support Operations Dashboard',
    purpose: 'The team’s workload and resolution time at a glance.',
    width: 1440,
    height: 900,
    alt: 'The Support Operations Dashboard: metric cards for open tickets, new tickets, in progress, critical or high priority, resolved tickets and average resolution time, above a table of recent tickets.',
  },
  {
    key: 'queue',
    title: 'Ticket queue',
    purpose: 'Triage across EHR, LIS, interface and departmental systems.',
    width: 1440,
    height: 900,
    alt: 'The ticket queue: search, sort and filters for status, priority, category, application, department and assigned analyst, above 24 tickets with priority and status badges and assigned analysts.',
  },
  {
    key: 'escalation',
    title: 'Interface Team escalation',
    purpose: 'Escalation with a reason and change reference, while the analyst keeps ownership.',
    width: 1440,
    height: 900,
    alt: 'Ticket INC-1008: clinical and operational impact, three investigation entries from LIS report status to EHR document filing, and a current escalation to the Interface Team awaiting response, with its reason and change reference.',
  },
  {
    key: 'resolution',
    title: 'Root cause, resolution and validation',
    purpose: 'Validation recorded before the ticket could be resolved.',
    width: 1440,
    height: 1300,
    alt: 'Ticket INC-1001: five investigation entries beside the documented root cause, no escalation recorded, the resolution with its closure review, and the validation verified before resolution.',
  },
] as const;
