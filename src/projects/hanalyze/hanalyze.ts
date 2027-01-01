/**
 * H-Analyze by ProbeSyQ: every link and line of copy its project page and
 * homepage card show, in one place. The copy follows the public
 * H-Analyze repository's README and case study (docs/case-study.md).
 * Test counts are deliberately absent: they change with every build, and the
 * live application's About & technical proof dialog shows the current ones.
 */

/** The live public application (GitHub Pages, static, open MIMIC-IV sample aggregates only). */
export const LIVE_DEMO_URL = 'https://chinorumbam2000-ux.github.io/h-analyze-by-probesyq/';

/** Ask H-Analyze, inside the live application. */
export const ASK_URL = 'https://chinorumbam2000-ux.github.io/h-analyze-by-probesyq/#/ask';

/** Analyze Your Data: the Healthcare Data Workspace, inside the live application. */
export const WORKSPACE_URL = 'https://chinorumbam2000-ux.github.io/h-analyze-by-probesyq/#/workspace';

/**
 * The public documentation, with the pipeline that rebuilds the published results from open data.
 * The application's source is private: never link to it.
 */
export const DOCUMENTATION_URL = 'https://github.com/chinorumbam2000-ux/h-analyze-by-probesyq';

/** The open-data pipeline, in that repository. */
export const PIPELINE_URL = `${DOCUMENTATION_URL}/tree/main/open-data-pipeline`;

export const HANALYZE = {
  eyebrow: 'Featured project',
  title: 'H-Analyze by ProbeSyQ',
  subtitle: 'Healthcare Analytics Engineering & Decision Intelligence',
  description:
    'H-Analyze transforms real open healthcare data into tested analytical models, governed metrics, interactive BI and evidence-grounded analytics.',
  primaryCta: 'Open H-Analyze',
  secondaryCta: 'View Technical Documentation',
} as const;

/** The homepage card: what it is, what it demonstrates, and its two actions. */
export const HANALYZE_CARD = {
  label: 'Analytics engineering & BI',
  meta: 'Analytics application · MIMIC-IV open sample data',
  description:
    'H-Analyze turns healthcare operational data into tested analytical models, governed metrics, interactive BI and evidence-grounded analytics.',
  tags: [
    'Analytics engineering — dbt / DuckDB',
    'Dimensional modeling',
    'Governed healthcare BI',
    'Data quality & grounded analytics',
  ],
} as const;

export const DEMONSTRATES = {
  heading: 'What H-Analyze Demonstrates',
  items: [
    {
      title: 'Analytics Engineering',
      text: 'A reproducible pipeline from checksum-verified source files through a tested dbt project into a dimensional model of facts and conformed dimensions.',
    },
    {
      title: 'Governed Healthcare BI',
      text: 'Every metric, dimension and target is defined once in a registry, then presented in five dashboard pages where each chart answers one stated question.',
    },
    {
      title: 'Data Quality & Governance',
      text: 'Real source issues are flagged, excluded with a reason or reconciled, and shown openly rather than quietly cleaned away.',
    },
    {
      title: 'Grounded Analytical Interaction',
      text: 'Ask H-Analyze answers plain-English questions from the same governed metrics, with the evidence behind every number it states.',
    },
    {
      title: 'Verified Analytics & Executive Interpretation',
      text: 'An independent reference implementation re-checks every calculation in both analytics engines on every build, and rule-based interpretations turn each chart into a board-ready finding with its evidence, without a language model.',
    },
  ],
} as const;

/** One flow from source data to Ask H-Analyze, with the stack shown once. */
export const HOW_IT_WORKS = {
  heading: 'How It Works',
  lead: 'One reproducible path from source files to every number on screen.',
  steps: [
    { title: 'Source', text: 'Open MIMIC-IV and MIMIC-IV-ED sample files, downloaded from PhysioNet and verified against pinned checksums.' },
    { title: 'DuckDB', text: 'An analytical database rebuilt from scratch on every build.' },
    { title: 'dbt', text: 'Tested transformations that type, link and flag every source row, with reconciliation from raw to staging.' },
    { title: 'Dimensional model', text: 'Facts for turnaround intervals, ED visits, lab specimens, results and workflow stages, with conformed dimensions.' },
    { title: 'Governed metrics', text: 'Medians and P90s calculated from eligible detail rows at query time, never stored or averaged.' },
    { title: 'Dashboard', text: 'Disclosure-safe data products, presented in five interactive BI pages.' },
    { title: 'Ask H-Analyze', text: 'Plain-English questions, answered from the same governed results.' },
  ],
  testing:
    'dbt tests, Python tests, frontend unit tests and browser tests at four screen sizes run before every release, and a release is made only when they pass. The live application’s About & technical proof dialog shows the current counts.',
  tech: 'Python · SQL · dbt · DuckDB · React · TypeScript · ECharts · GitHub Actions',
  workspace: {
    title: 'Local healthcare data workspace',
    text: 'Analyze Your Data applies the same method to a visitor’s own laboratory or ED file: semantic mapping, a data-quality review and a generated dashboard, processed locally in the browser with DuckDB-Wasm and not uploaded.',
    cta: 'Analyze Your Data',
  },
} as const;

export const SCREENS = {
  heading: 'Explore the Analytics',
  intro: 'Captured from the live application. Each view answers a specific operational question.',
} as const;

/** Screenshots from the live application (1440 px wide captures), each with the capability it shows. */
export const HERO_SHOT = {
  width: 1440,
  height: 900,
  alt: 'The H-Analyze Executive Overview: ED visits, ED length of stay with a median of 350.5 minutes approaching its 360-minute illustrative target, lab specimens and lab collection to first result with a median of 66 minutes, labelled MIMIC-IV Open Sample · Public Analytics.',
  caption: 'Executive Overview: headline ED and laboratory turnaround times, each with its sample size and illustrative-target status. MIMIC-IV open sample data.',
} as const;

export const GALLERY = [
  {
    key: 'lab',
    title: 'Laboratory Performance',
    purpose: 'Proves governed turnaround metrics sliced by priority, category, care unit, test and collection hour, with distributions and illustrative-target status.',
    width: 1440,
    height: 1100,
    alt: 'The Laboratory Performance page: key figures for specimens and time to first result, STAT and routine first and last result times against their illustrative targets, and target status by priority.',
  },
  {
    key: 'bottlenecks',
    title: 'Workflow Bottlenecks',
    purpose: 'Proves a valid stage decomposition: stage means that add up to the whole ED and lab pathway, shown with their complete-path counts.',
    width: 1440,
    height: 1100,
    alt: 'The Workflow Bottlenecks page: the admitted ED pathway split 81.1% before admission and 18.9% after, and the lab pathway split 70.7% waiting for the first result and 29.3% from first to last result.',
  },
] as const;

export const QUALITY = {
  heading: 'Data Quality & Responsible Use',
  lead: 'H-Analyze does not silently clean inconvenient records, and publishes aggregates only.',
  groups: [
    {
      title: 'Data quality',
      items: [
        'Reconciliation: every source row is traced from raw to staging (112,440 rows, none lost), and every measure balances population against eligible and excluded records.',
        'Flagged and excluded data: real issues, such as admission ids that do not match the ED disposition, are flagged or excluded under governed rules and counted by reason.',
        'Governed metrics: one registry defines every metric, dimension and target, so the dashboard and Ask H-Analyze always agree.',
      ],
    },
    {
      title: 'Responsible public data',
      items: [
        'MIMIC-IV open sample: the public analytics environment uses the openly accessible MIMIC-IV Clinical Database Demo and MIMIC-IV-ED Demo datasets (100 patients): real, de-identified records downloaded from PhysioNet at build time.',
        'Public sample: every page is labelled “MIMIC-IV Open Sample · Public Analytics”; results describe this sample, not hospital-wide performance or a benchmark, targets are illustrative, and shifted dates mean no calendar trends.',
        'Aggregate data only: the browser receives aggregate tables, with no identifiers, timestamps or patient-level drill-down, confirmed by an independent scan of every build.',
        'Small-cell suppression: groups of 1 to 10 records are withheld, with any cell that would let a withheld value be worked out, and credentialed MIMIC data is never published.',
        'Not a clinical system: H-Analyze is operational analytics and gives no diagnosis, treatment or clinical advice.',
      ],
    },
  ],
} as const;

export const ASK = {
  heading: 'Ask H-Analyze',
  flow: ['Natural-language question', 'Controlled intent', 'Governed metric', 'Disclosure-safe evidence', 'Grounded answer'],
  noSql: 'No arbitrary SQL is generated.',
  text: 'Each question maps to one of a fixed set of approved analytical intents, with no generative AI model involved. Every number in an answer shows its metric, sample size, filter and source, and calendar, clinical and patient-level requests are declined with a reason.',
  cta: 'Try Ask H-Analyze',
  shot: {
    width: 1440,
    height: 1000,
    alt: 'Ask H-Analyze answering “How does lab TAT differ between STAT and ROUTINE?”: routine 79.0 minutes and STAT 59.0 minutes with bars and illustrative-target status, an interpretation and a limitation, beside an evidence panel listing metric key, sample size, filter and source query for each number.',
    caption: 'Ask H-Analyze compares STAT and routine turnaround, with the evidence behind each number shown alongside.',
  },
} as const;

/** The closing call to action (not a section-navigation item). */
export const CLOSING = {
  heading: 'Explore H-Analyze',
  primaryCta: 'Open H-Analyze',
  secondaryCta: 'View Technical Documentation',
  pipelineCta: 'See how the published results are rebuilt from open data',
} as const;

export const SECTION_NAV = [
  { label: 'Capabilities', target: 'ha-demonstrates-title' },
  { label: 'How It Works', target: 'ha-how-title' },
  { label: 'Analytics', target: 'ha-screens-title' },
  { label: 'Data Quality', target: 'ha-quality-title' },
  { label: 'Ask H-Analyze', target: 'ha-ask-title' },
] as const;
