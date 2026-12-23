import { render, screen, within } from '@testing-library/react';
import HAnalyzePage from '../pages/HAnalyzePage';

const text = (el: Element | null) => (el?.textContent ?? '').replace(/\s+/g, ' ').trim();
const page = () => (document.body.textContent ?? '').replace(/\s+/g, ' ');

const LIVE = 'https://chinorumbam2000-ux.github.io/h-analyze-by-probesyq/';
const ASK = 'https://chinorumbam2000-ux.github.io/h-analyze-by-probesyq/#/ask';
const SOURCE = 'https://github.com/chinorumbam2000-ux/h-analyze-by-probesyq';

const PIPELINE = 'From Healthcare Data to Decision Intelligence';
const NAV = [
  ['Demonstrates', 'What H-Analyze Demonstrates'],
  ['Pipeline', PIPELINE],
  ['Analytics', 'Explore the Analytics'],
  ['Data Quality', 'Data Quality & Governance'],
  ['Architecture', 'Technical Architecture'],
  ['Ask', 'Ask H-Analyze'],
  ['Data Use', 'Responsible Healthcare Data Use'],
  ['Explore', 'Explore H-Analyze'],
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
      'H-Analyze demonstrates healthcare analytics engineering, business intelligence and governed natural-language analytics using real open healthcare data.',
    );
    expect(within(hero).getAllByRole('link').map((a) => [text(a), a.getAttribute('href')])).toEqual([
      ['Try Live Demo (opens in a new tab)', LIVE],
      ['View Source Code (opens in a new tab)', SOURCE],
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
    expect(screen.getAllByRole('heading', { level: 2 }).map(text)).toEqual(NAV.map(([, heading]) => heading));
  });

  it('lists six capabilities H-Analyze demonstrates', () => {
    const section = screen.getByRole('region', { name: 'What H-Analyze Demonstrates' });
    expect(within(section).getAllByRole('heading', { level: 3 }).map(text)).toEqual([
      'Analytics engineering with SQL & dbt',
      'Governed metrics',
      'BI & dashboard design',
      'Healthcare data quality',
      'Natural-language analytics',
      'Responsible public-data handling',
    ]);
  });

  it('shows the pipeline from source to Ask H-Analyze', () => {
    const section = screen.getByRole('region', { name: PIPELINE });
    expect(within(section).getAllByRole('heading', { level: 3 }).map(text)).toEqual([
      'Source', 'DuckDB', 'dbt', 'Dimensional model', 'Governed metrics', 'Dashboard', 'Ask H-Analyze',
    ]);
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
    expect(captions[0]).toMatch(/^Laboratory Performance ?Compares governed turnaround-time metrics/);
    expect(captions[1]).toMatch(/^Workflow Bottlenecks ?Shows where measurable/);
  });

  it('explains data quality and governance without hiding issues', () => {
    const section = screen.getByRole('region', { name: 'Data Quality & Governance' });
    expect(text(section)).toContain('H-Analyze does not silently clean inconvenient records.');
    const items = within(within(section).getByRole('list', { name: 'Data-quality and governance controls' })).getAllByRole('listitem').map(text);
    expect(items.map((i) => i.split(':')[0])).toEqual([
      'Reconciliation', 'Flagged and excluded data', 'Small-cell suppression', 'Governed metrics', 'No raw patient data in the browser',
    ]);
  });

  it('groups the technical evidence and keeps test counts out of the page', () => {
    const section = screen.getByRole('region', { name: 'Technical Architecture' });
    expect(within(section).getAllByRole('heading', { level: 3 }).map(text)).toEqual(['Analytics engineering', 'Frontend & BI', 'Governance']);
    expect(text(section.querySelector('.rd-tech'))).toBe('Python · SQL · dbt · DuckDB · React · TypeScript · ECharts · GitHub Actions');
    expect(text(section)).toContain('Technical proof panel shows the current counts');
    expect(page()).not.toMatch(/\d[\d,]* (automated )?tests/i);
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

  it('states responsible data use, and never presents H-Analyze as a clinical tool', () => {
    const section = screen.getByRole('region', { name: 'Responsible Healthcare Data Use' });
    expect(within(section).getAllByRole('listitem')).toHaveLength(6);
    for (const s of ['Open MIMIC demo', 'Illustrative sample', 'De-identified source', 'Aggregate data only', 'Disclosure controls']) {
      expect(text(section)).toContain(s);
    }
    expect(page()).not.toMatch(/clinical decision support|clinical AI assistant|production-ready|HIPAA compliant|enterprise-grade/i);
    expect(page()).not.toMatch(/LLM|large language model|text-to-SQL/i);
  });

  it('closes with Explore H-Analyze: the recommended path, Try Live Demo, View GitHub and the documentation', () => {
    const section = screen.getByRole('region', { name: 'Explore H-Analyze' });
    expect(text(section.querySelector('.rd-path'))).toBe(
      'Recommended path: Executive Overview → , then Laboratory Performance → , then Ask H-Analyze',
    );
    expect(within(section).getAllByRole('link').map((a) => [text(a), a.getAttribute('href')])).toEqual([
      ['Try Live Demo (opens in a new tab)', LIVE],
      ['View GitHub (opens in a new tab)', SOURCE],
      ['Read Technical Documentation (opens in a new tab)', `${SOURCE}#documentation`],
    ]);
  });

  it('opens every external link in a new tab, safely', () => {
    const external = screen.getAllByRole('link').filter((a) => a.getAttribute('href')?.startsWith('http'));
    expect(external).toHaveLength(6); // hero 2, Ask 1, Explore 3
    external.forEach((a) => {
      expect(a.getAttribute('target')).toBe('_blank');
      expect(a.getAttribute('rel')).toBe('noopener noreferrer');
    });
  });
});
