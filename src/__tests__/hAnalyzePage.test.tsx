import { render, screen, within } from '@testing-library/react';
import HAnalyzePage from '../pages/HAnalyzePage';

const text = (el: Element | null) => (el?.textContent ?? '').replace(/\s+/g, ' ').trim();
const page = () => (document.body.textContent ?? '').replace(/\s+/g, ' ');

const LIVE = 'https://chinorumbam2000-ux.github.io/h-analyze-by-probesyq/';
const ASK = 'https://chinorumbam2000-ux.github.io/h-analyze-by-probesyq/#/ask';
const DOCUMENTATION = 'https://github.com/chinorumbam2000-ux/h-analyze-by-probesyq';

const NAV = [
  ['Capabilities', 'What H-Analyze Demonstrates'],
  ['How It Works', 'How It Works'],
  ['Analytics', 'Explore the Analytics'],
  ['Data Quality', 'Data Quality & Responsible Use'],
  ['Ask H-Analyze', 'Ask H-Analyze'],
];

describe('H-Analyze by ProbeSyQ project page', () => {
  beforeEach(() => {
    render(<HAnalyzePage />);
  });

  it('leads with the title, subtitle, recruiter message, the two actions and the overview screenshot', () => {
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('H-Analyze by ProbeSyQ');
    const hero = screen.getByRole('region', { name: 'H-Analyze by ProbeSyQ' });
    expect(text(hero)).toContain('Healthcare Analytics Engineering & Decision Intelligence');
    expect(text(hero)).toContain(
      'H-Analyze transforms real open healthcare data into tested analytical models, governed metrics, interactive BI and evidence-grounded analytics.',
    );
    expect(within(hero).getAllByRole('link').map((a) => [text(a), a.getAttribute('href')])).toEqual([
      ['Open H-Analyze (opens in a new tab)', LIVE],
      ['View Technical Documentation (opens in a new tab)', DOCUMENTATION],
    ]);
    const img = within(hero).getByRole('img');
    expect(img.getAttribute('alt')).toMatch(/^The H-Analyze Executive Overview/);
    expect(img.getAttribute('loading')).toBeNull();
    // No raw test inventory in the hero.
    expect(text(hero)).not.toMatch(/\d+ (tests|passed)/i);
  });

  it('marks H-Analyze as the current project and links back home', () => {
    const banner = screen.getByRole('banner');
    expect(within(banner).getByRole('link', { name: 'Munyaradzi Chinorumba' }).getAttribute('href')).toBe('../');
    const projects = within(screen.getByRole('navigation', { name: 'Projects' })).getAllByRole('link');
    expect(projects.map((a) => [text(a), a.getAttribute('href'), a.getAttribute('aria-current')])).toEqual([
      ['Signal', '../signal/', null],
      ['ResolveDesk', '../resolvedesk/', null],
      ['H-Analyze', '../h-analyze/', 'page'],
    ]);
  });

  it('has a section navigation whose links reach each section heading, in page order', () => {
    const nav = screen.getByRole('navigation', { name: 'Sections' });
    expect(screen.getByRole('banner').nextElementSibling).toBe(nav);
    const links = within(nav).getAllByRole('link');
    expect(links.map(text)).toEqual(NAV.map(([label]) => label));
    links.forEach((a, i) => {
      const target = document.getElementById((a.getAttribute('href') ?? '').slice(1));
      expect(target?.tagName).toBe('H2');
      expect(text(target)).toBe(NAV[i][1]);
      expect(target?.closest('section')?.getAttribute('aria-labelledby')).toBe(target?.id);
    });
    // The closing call to action follows the navigated sections and is not a navigation item.
    expect(screen.getAllByRole('heading', { level: 2 }).map(text)).toEqual([...NAV.map(([, heading]) => heading), 'Explore H-Analyze']);
  });

  it('lists five capabilities H-Analyze demonstrates', () => {
    const section = screen.getByRole('region', { name: 'What H-Analyze Demonstrates' });
    expect(within(section).getAllByRole('heading', { level: 3 }).map(text)).toEqual([
      'Analytics Engineering',
      'Governed Healthcare BI',
      'Data Quality & Governance',
      'Grounded Analytical Interaction',
      'Verified Analytics & Executive Interpretation',
    ]);
  });

  it('shows how it works as one flow, with the stack once and no test counts', () => {
    const section = screen.getByRole('region', { name: 'How It Works' });
    expect(within(section).getAllByRole('heading', { level: 3 }).map(text)).toEqual([
      'Source', 'DuckDB', 'dbt', 'Dimensional model', 'Governed metrics', 'Dashboard', 'Ask H-Analyze',
    ]);
    expect(text(section.querySelector('.rd-tech'))).toBe('Python · SQL · dbt · DuckDB · React · TypeScript · ECharts · GitHub Actions');
    expect(document.querySelectorAll('.rd-tech')).toHaveLength(1);
    expect(text(section)).toContain('About & technical proof dialog shows the current counts');
    expect(page()).not.toMatch(/\d[\d,]* (automated )?tests/i);
  });

  it('narrates four screenshots: the overview, two analytics views and Ask H-Analyze, each with its capability', () => {
    const imgs = screen.getAllByRole('img');
    expect(imgs).toHaveLength(4);
    imgs.forEach((img) => {
      expect(img.getAttribute('alt')?.length).toBeGreaterThan(60);
      expect(img.getAttribute('src')).toMatch(/\.webp$/);
      expect(img.getAttribute('width')).toBe('1440');
    });
    // Below the hero, screenshots load lazily.
    expect(imgs.slice(1).map((img) => img.getAttribute('loading'))).toEqual(['lazy', 'lazy', 'lazy']);
    const screens = screen.getByRole('region', { name: 'Explore the Analytics' });
    const captions = [...screens.querySelectorAll('figcaption')].map(text);
    expect(captions).toHaveLength(2);
    expect(captions[0]).toMatch(/^Laboratory Performance ?Proves governed turnaround metrics/);
    expect(captions[1]).toMatch(/^Workflow Bottlenecks ?Proves a valid stage decomposition/);
  });

  it('groups data quality and responsible public-data use, without hiding issues', () => {
    const section = screen.getByRole('region', { name: 'Data Quality & Responsible Use' });
    expect(text(section)).toContain('H-Analyze does not silently clean inconvenient records');
    expect(within(section).getAllByRole('heading', { level: 3 }).map(text)).toEqual(['Data quality', 'Responsible public data']);
    const labels = (name: string) =>
      within(within(section).getByRole('list', { name })).getAllByRole('listitem').map((i) => text(i).split(':')[0]);
    expect(labels('Data quality')).toEqual(['Reconciliation', 'Flagged and excluded data', 'Governed metrics']);
    expect(labels('Responsible public data')).toEqual([
      'MIMIC-IV open sample', 'Public sample', 'Aggregate data only', 'Small-cell suppression', 'Not a clinical system',
    ]);
    expect(page()).not.toMatch(/clinical decision support|clinical AI assistant|production-ready|HIPAA compliant|enterprise-grade/i);
    expect(page()).not.toMatch(/LLM|large language model|text-to-SQL/i);
  });

  it('presents H-Analyze as a live application: "demo" appears only in the official dataset titles', () => {
    const withoutTitles = page().replace(/MIMIC-IV Clinical Database Demo|MIMIC-IV-ED Demo/g, '');
    expect(withoutTitles).not.toMatch(/\bdemo\b/i);
    expect(page()).toContain('MIMIC-IV Clinical Database Demo');
    expect(page()).toContain('MIMIC-IV Open Sample · Public Analytics');
  });

  it('explains Ask H-Analyze as controlled intents, states that no SQL is generated, and links to it', () => {
    const section = screen.getByRole('region', { name: 'Ask H-Analyze' });
    const flow = within(within(section).getByRole('list', { name: /How Ask H-Analyze answers/ })).getAllByRole('listitem').map(text);
    expect(flow).toEqual(['Natural-language question', 'Controlled intent', 'Governed metric', 'Disclosure-safe evidence', 'Grounded answer']);
    expect(text(section)).toContain('No arbitrary SQL is generated.');
    expect(text(section)).toContain('no generative AI model');
    expect(within(section).getByRole('link', { name: /Try Ask H-Analyze/ }).getAttribute('href')).toBe(ASK);
    expect(within(section).getAllByRole('img')).toHaveLength(1);
  });

  it('closes with one call to action: Open H-Analyze, the documentation and the open-data pipeline, without a recommended path', () => {
    const section = screen.getByRole('region', { name: 'Explore H-Analyze' });
    expect(section.querySelector('.rd-path')).toBeNull();
    expect(within(section).getAllByRole('link').map((a) => [text(a), a.getAttribute('href')])).toEqual([
      ['Open H-Analyze (opens in a new tab)', LIVE],
      ['View Technical Documentation (opens in a new tab)', DOCUMENTATION],
      ['See how the published results are rebuilt from open data (opens in a new tab)', `${DOCUMENTATION}/tree/main/open-data-pipeline`],
    ]);
  });

  it('mentions the local healthcare data workspace once, with its link', () => {
    const note = screen.getByTestId('ha-workspace');
    expect(note.textContent).toContain('Local healthcare data workspace');
    expect(note.textContent).toContain('processed locally in the browser');
    expect(within(note).getByRole('link').getAttribute('href')).toBe('https://chinorumbam2000-ux.github.io/h-analyze-by-probesyq/#/workspace');
  });

  it('does not claim that the application source is public, or link into it', () => {
    expect(page()).not.toMatch(/source code|view github/i);
    const links = screen.getAllByRole('link').map((a) => a.getAttribute('href') ?? '').filter((href) => href.startsWith(DOCUMENTATION));
    expect(new Set(links)).toEqual(new Set([DOCUMENTATION, `${DOCUMENTATION}/tree/main/open-data-pipeline`]));
  });

  it('opens every external link in a new tab, safely', () => {
    const external = screen.getAllByRole('link').filter((a) => a.getAttribute('href')?.startsWith('http'));
    expect(external).toHaveLength(7); // hero 2, workspace 1, Ask 1, closing 3
    external.forEach((a) => {
      expect(a.getAttribute('target')).toBe('_blank');
      expect(a.getAttribute('rel')).toBe('noopener noreferrer');
    });
  });
});
