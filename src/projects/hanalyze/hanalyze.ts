/**
 * H-Analyze by ProbeSyQ: every link and line of copy its project page and
 * homepage card show, in one place. The copy follows the H-Analyze
 * repository's README and recruiter case study (docs/recruiter-case-study.md).
 * Test counts are deliberately absent: they change with every build, and the
 * live demo's Technical proof panel shows the current ones.
 */

/** The public demo (GitHub Pages, static, open MIMIC demo aggregates only). */
export const LIVE_DEMO_URL = 'https://chinorumbam2000-ux.github.io/h-analyze-by-probesyq/';

/** Ask H-Analyze, inside the live demo. */
export const ASK_URL = 'https://chinorumbam2000-ux.github.io/h-analyze-by-probesyq/#/ask';

/** The source repository (public). */
export const SOURCE_CODE_URL = 'https://github.com/chinorumbam2000-ux/h-analyze-by-probesyq';

/** The repository's documentation index (the README's Documentation section). */
export const DOCS_URL = `${SOURCE_CODE_URL}#documentation`;

export const HANALYZE = {
  eyebrow: 'Featured project',
  title: 'H-Analyze by ProbeSyQ',
  subtitle: 'Healthcare Analytics Engineering & Decision Intelligence',
  description:
    'H-Analyze demonstrates healthcare analytics engineering, business intelligence and governed natural-language analytics using real open healthcare data. It turns emergency department and laboratory records into tested models, governed metrics and disclosure-safe interactive analytics.',
  primaryCta: 'Try Live Demo',
  secondaryCta: 'View Source Code',
} as const;

/** The homepage card: what it is, what it demonstrates, and its two actions. */
export const HANALYZE_CARD = {
  label: 'Analytics engineering & BI',
  meta: 'Analytics pipeline & dashboard · Open MIMIC demo data',
  description:
    'H-Analyze by ProbeSyQ is a healthcare analytics engineering and decision-intelligence platform that transforms operational healthcare data through tested analytical models and governed metrics into interactive dashboards and evidence-grounded analytics.',
  tags: [
    'Analytics engineering (dbt, DuckDB)',
    'Dimensional modeling',
    'Governed metrics',
    'BI & dashboard design',
    'Healthcare data quality',
    'Natural-language analytics',
  ],
} as const;

export const DEMONSTRATES = {
  heading: 'What H-Analyze Demonstrates',
  items: [
    {
      title: 'Analytics engineering with SQL & dbt',
      text: 'A reproducible pipeline from checksum-verified source files to a layered dbt project: staging, linkage, a shared event model, then facts and conformed dimensions.',
    },
    {
      title: 'Governed metrics',
      text: 'Every metric, dimension, target and exclusion is defined once in a registry and served identically to the dashboard and to Ask H-Analyze.',
    },
    {
      title: 'BI & dashboard design',
      text: 'Five dashboard pages where each chart answers one stated question, with cross-filtering, table views and responsive layouts.',
    },
    {
      title: 'Healthcare data quality',
      text: 'Real source issues are found, flagged and reconciled, then shown openly in the dashboard rather than quietly cleaned away.',
    },
    {
      title: 'Natural-language analytics',
      text: 'Ask H-Analyze answers plain-English questions from governed metrics, with the evidence for every number it states.',
    },
    {
      title: 'Responsible public-data handling',
      text: 'Aggregates only, small groups withheld under an audited policy, and credentialed data never published.',
    },
  ],
} as const;

/** The pipeline, from source data to Ask H-Analyze. */
export const PIPELINE = {
  heading: 'From Healthcare Data to Decision Intelligence',
  lead: 'One reproducible path from source files to every number on screen.',
  steps: [
    { title: 'Source', text: 'Open MIMIC-IV and MIMIC-IV-ED demo files, downloaded from PhysioNet and verified against pinned checksums.' },
    { title: 'DuckDB', text: 'An analytical database rebuilt from scratch on every build.' },
    { title: 'dbt', text: 'Tested transformations that type, link and flag every source row, with reconciliation from raw to staging.' },
    { title: 'Dimensional model', text: 'Facts for turnaround intervals, ED visits, lab specimens, results and workflow stages, with conformed dimensions.' },
    { title: 'Governed metrics', text: 'Medians and P90s calculated from eligible detail rows at query time, never stored or averaged.' },
    { title: 'Dashboard', text: 'Disclosure-safe data products, presented in five interactive BI pages.' },
    { title: 'Ask H-Analyze', text: 'Plain-English questions, answered from the same governed results.' },
  ],
} as const;

export const SCREENS = {
  heading: 'Explore the Analytics',
  intro: 'Captured from the live demo. Each view answers a specific operational question.',
} as const;

/** Screenshots from the live demo (1440 px wide captures), each with the capability it shows. */
export const HERO_SHOT = {
  width: 1440,
  height: 900,
  alt: 'The H-Analyze Executive Overview: ED visits, ED length of stay with a median of 350.5 minutes approaching its 360-minute demo target, lab specimens and lab collection to first result with a median of 66 minutes, labelled Open MIMIC demo · Illustrative sample.',
  caption: 'Executive Overview: headline ED and laboratory turnaround times, each with its sample size and demo-target status. Open MIMIC demo data.',
} as const;

export const GALLERY = [
  {
    key: 'lab',
    title: 'Laboratory Performance',
    purpose: 'Compares governed turnaround-time metrics across priority, care unit, test and collection hour, using distributions, heatmaps and demo-target status.',
    width: 1440,
    height: 1100,
    alt: 'The Laboratory Performance page: key figures for specimens and time to first result, STAT and routine first and last result times against their demo targets, and demo-target status by priority.',
  },
  {
    key: 'bottlenecks',
    title: 'Workflow Bottlenecks',
    purpose: 'Shows where measurable ED and laboratory time accumulates, using stage means that add up to the whole pathway.',
    width: 1440,
    height: 1100,
    alt: 'The Workflow Bottlenecks page: the admitted ED pathway split 81.1% before admission and 18.9% after, and the lab pathway split 70.7% waiting for the first result and 29.3% from first to last result.',
  },
] as const;

export const QUALITY = {
  heading: 'Data Quality & Governance',
  lead: 'H-Analyze does not silently clean inconvenient records.',
  items: [
    'Reconciliation: every source row is traced from raw to staging (112,440 rows, none lost), and every measure balances population against eligible and excluded records.',
    'Flagged and excluded data: real issues, such as admission ids that do not match the ED disposition, are flagged or excluded under governed rules and counted by reason.',
    'Small-cell suppression: groups of 1 to 10 records are withheld, together with any cell that would let a withheld value be worked out, and an audit proves it.',
    'Governed metrics: one registry defines every metric, dimension and target, so the dashboard and Ask H-Analyze always agree.',
    'No raw patient data in the browser: the public site receives aggregate tables only, confirmed by an independent scan of every build.',
  ],
} as const;

export const ARCHITECTURE = {
  heading: 'Technical Architecture',
  lead: 'A reproducible analytics pipeline behind a static, public front end.',
  groups: [
    { title: 'Analytics engineering', items: ['dbt', 'DuckDB', 'Dimensional modeling', 'Governed metrics', 'CI & testing'] },
    { title: 'Frontend & BI', items: ['React', 'TypeScript', 'ECharts', 'Responsive interactive dashboards'] },
    { title: 'Governance', items: ['Disclosure control', 'Metric registry', 'Data-quality reconciliation'] },
  ],
  testing:
    'dbt tests, Python tests, frontend unit tests and browser tests at four screen sizes run in GitHub Actions on every change, and the site deploys only when they pass. The live demo’s Technical proof panel shows the current counts.',
  tech: 'Python · SQL · dbt · DuckDB · React · TypeScript · ECharts · GitHub Actions',
} as const;

export const ASK = {
  heading: 'Ask H-Analyze',
  lead: 'Natural-language questions about governed healthcare metrics, answered with evidence.',
  flow: ['Natural-language question', 'Controlled intent', 'Governed metric', 'Disclosure-safe evidence', 'Grounded answer'],
  noSql: 'No arbitrary SQL is generated.',
  text: 'Each question maps to one of a fixed set of approved analytical intents, with no generative AI model involved. Every number in an answer shows its metric, sample size, filter and source, and calendar, clinical and patient-level requests are declined with a reason.',
  cta: 'Try Ask H-Analyze',
  shot: {
    width: 1440,
    height: 1000,
    alt: 'Ask H-Analyze answering “How does lab TAT differ between STAT and ROUTINE?”: routine 79.0 minutes and STAT 59.0 minutes with bars and demo-target status, an interpretation and a limitation, beside an evidence panel listing metric key, sample size, filter and source query for each number.',
    caption: 'Ask H-Analyze compares STAT and routine turnaround, with the evidence behind each number shown alongside.',
  },
} as const;

export const DATA_USE = {
  heading: 'Responsible Healthcare Data Use',
  items: [
    'Open MIMIC demo: the public build uses the open MIMIC-IV and MIMIC-IV-ED demo subsets (100 patients), downloaded from PhysioNet at build time.',
    'Illustrative sample: every page is labelled “Open MIMIC demo · Illustrative sample”; results are not hospital-wide performance or a benchmark.',
    'De-identified source: MIMIC is de-identified by its publisher and its dates are shifted, so H-Analyze offers no calendar trends.',
    'Aggregate data only: the browser receives aggregate tables, with no identifiers, timestamps or patient-level drill-down.',
    'Disclosure controls: small groups are withheld and audited, and credentialed MIMIC data never leaves the builder’s machine.',
    'Not a clinical system: H-Analyze is operational analytics and gives no diagnosis, treatment or clinical advice.',
  ],
} as const;

export const EXPLORE = {
  heading: 'Explore H-Analyze',
  recommendedLabel: 'Recommended path',
  recommended: ['Executive Overview', 'Laboratory Performance', 'Ask H-Analyze'],
  primaryCta: 'Try Live Demo',
  secondaryCta: 'View GitHub',
  docsCta: 'Read Technical Documentation',
} as const;

export const SECTION_NAV = [
  { label: 'Demonstrates', target: 'ha-demonstrates-title' },
  { label: 'Pipeline', target: 'ha-pipeline-title' },
  { label: 'Analytics', target: 'ha-screens-title' },
  { label: 'Data Quality', target: 'ha-quality-title' },
  { label: 'Architecture', target: 'ha-architecture-title' },
  { label: 'Ask', target: 'ha-ask-title' },
  { label: 'Data Use', target: 'ha-data-title' },
  { label: 'Explore', target: 'ha-explore-title' },
] as const;
