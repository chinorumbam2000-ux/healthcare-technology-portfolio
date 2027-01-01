import { render, screen, within } from '@testing-library/react';
import HomePage from '../pages/HomePage';

const text = (el: Element | null) => (el?.textContent ?? '').replace(/\s+/g, ' ').trim();

const SIGNAL_LIVE = 'https://chinorumbam2000-ux.github.io/signal-by-probesyq/';
const SIGNAL_SOURCE = 'https://github.com/chinorumbam2000-ux/signal-by-probesyq';
const RD_LIVE = 'https://chinorumbam2000-ux.github.io/resolvedesk-by-probesyq/';
const RD_DOCUMENTATION = 'https://github.com/chinorumbam2000-ux/resolvedesk-by-probesyq';
const HA_LIVE = 'https://chinorumbam2000-ux.github.io/h-analyze-by-probesyq/';
const HA_DOCUMENTATION = 'https://github.com/chinorumbam2000-ux/h-analyze-by-probesyq';

describe('Portfolio homepage', () => {
  beforeEach(() => {
    render(<HomePage />);
  });

  it('introduces me, with the portfolio shell around it', () => {
    expect(screen.getAllByRole('link')[0].getAttribute('href')).toBe('#main');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Munyaradzi Chinorumba');
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.queryByRole('navigation', { name: 'Sections' })).toBeNull();
    expect(text(screen.getByRole('main'))).toContain('Medical Laboratory Sciences');
    const roles = within(screen.getByRole('list', { name: 'Target roles' })).getAllByRole('listitem').map(text);
    expect(roles).toEqual(['LIS / EHR Analyst', 'Clinical Informatics Analyst', 'Healthcare Data Analyst', 'Analytics Engineer']);
    expect(within(screen.getByRole('list', { name: 'Focus areas' })).getAllByRole('listitem').map(text)).toContain('EHR / LIS application analysis');
  });

  it('marks the homepage as current in the header and links to all three project pages', () => {
    const banner = screen.getByRole('banner');
    const home = within(banner).getByRole('link', { name: 'Munyaradzi Chinorumba' });
    expect(home.getAttribute('href')).toBe('./');
    expect(home.getAttribute('aria-current')).toBe('page');
    const projects = within(screen.getByRole('navigation', { name: 'Projects' })).getAllByRole('link');
    expect(projects.map((a) => [text(a), a.getAttribute('href'), a.getAttribute('aria-current')])).toEqual([
      ['Signal', './signal/', null],
      ['ResolveDesk', './resolvedesk/', null],
      ['H-Analyze', './h-analyze/', null],
    ]);
  });

  it('features Signal, ResolveDesk and H-Analyze in that order, each with exactly two actions', () => {
    const cards = screen.getAllByRole('article');
    expect(cards.map((c) => text(within(c).getByRole('heading', { level: 3 })))).toEqual([
      'Signal by ProbeSyQ',
      'ResolveDesk by ProbeSyQ',
      'H-Analyze by ProbeSyQ',
    ]);
    const external = (card: HTMLElement) =>
      within(card).getAllByRole('link').filter((a) => a.getAttribute('target') === '_blank');
    expect(external(cards[0]).map((a) => [text(a), a.getAttribute('href')])).toEqual([
      ['Try the Live Application (opens in a new tab)', SIGNAL_LIVE],
      ['View Source Code (opens in a new tab)', SIGNAL_SOURCE],
    ]);
    expect(external(cards[1]).map((a) => [text(a), a.getAttribute('href')])).toEqual([
      ['Open the Public Workspace (opens in a new tab)', RD_LIVE],
      ['View Technical Documentation (opens in a new tab)', RD_DOCUMENTATION],
    ]);
    expect(external(cards[2]).map((a) => [text(a), a.getAttribute('href')])).toEqual([
      ['Open H-Analyze (opens in a new tab)', HA_LIVE],
      ['View Technical Documentation (opens in a new tab)', HA_DOCUMENTATION],
    ]);
    // The title is the way to each project's own page.
    expect(within(cards[0]).getByRole('link', { name: 'Signal by ProbeSyQ' }).getAttribute('href')).toBe('./signal/');
    expect(within(cards[1]).getByRole('link', { name: 'ResolveDesk by ProbeSyQ' }).getAttribute('href')).toBe('./resolvedesk/');
    expect(within(cards[2]).getByRole('link', { name: 'H-Analyze by ProbeSyQ' }).getAttribute('href')).toBe('./h-analyze/');
  });

  it('presents H-Analyze as its own analytics-engineering project, with a screenshot', () => {
    const card = screen.getAllByRole('article')[2];
    expect(text(card)).toContain('Healthcare Analytics Engineering & Decision Intelligence');
    expect(text(card)).toContain(
      'H-Analyze turns healthcare operational data into tested analytical models, governed metrics, interactive BI and evidence-grounded analytics.',
    );
    expect([...within(card).getByRole('list').children].map(text)).toEqual([
      'Analytics engineering — dbt / DuckDB',
      'Dimensional modeling',
      'Governed healthcare BI',
      'Data quality & grounded analytics',
    ]);
    const img = card.querySelector('img')!;
    expect(img.getAttribute('src')).toMatch(/overview.*\.webp$/);
    expect([img.getAttribute('width'), img.getAttribute('height')]).toEqual(['1440', '900']);
    // Not framed as a clinical tool, nor as part of another project.
    expect(text(card)).not.toMatch(/clinical decision support|diagnos|Signal|ResolveDesk/i);
  });

  it('balances the three cards: a short description and at most four tags each', () => {
    const cards = screen.getAllByRole('article');
    expect(cards).toHaveLength(3);
    const lengths = cards.map((c) => text(c.querySelector('.project-card__text')).length);
    lengths.forEach((n) => expect(n).toBeGreaterThan(100));
    lengths.forEach((n) => expect(n).toBeLessThanOrEqual(170));
    for (const c of cards) expect(within(c).getByRole('list').children.length).toBe(4);
  });

  it('keeps each card to what it is, what it demonstrates and where to explore it', () => {
    const card = screen.getAllByRole('article')[1];
    expect(text(card)).toContain('Healthcare Application Support & Incident Resolution Platform');
    expect(text(card)).toContain('from clinical impact to a proven cause, a validated fix and a department that has recovered');
    // No workflow walk-through on the homepage.
    expect(text(screen.getByRole('main'))).not.toMatch(/triage, investigation|root cause, validation and closure/i);
    for (const c of screen.getAllByRole('article')) {
      expect(within(c).getByRole('heading', { level: 4 }).textContent).toBe('Demonstrates');
    }
  });

  it('introduces my background once, without repeating the focus list in the introduction', () => {
    // The introduction and focus list, without the job titles (the role "Analytics Engineer" is not a repeat).
    const region = screen.getByRole('region', { name: 'Munyaradzi Chinorumba' }).cloneNode(true) as HTMLElement;
    region.querySelector('[aria-labelledby="home-roles-title"]')?.remove();
    const intro = text(region);
    expect(intro.match(/Medical Laboratory Sciences/g)).toHaveLength(1);
    expect(intro.match(/interoperability/gi)).toHaveLength(1);
    expect(intro.match(/analytics/gi)).toHaveLength(1);
  });

  it('says which projects have public source code, and which do not', () => {
    expect(text(screen.getByRole('region', { name: 'Featured projects' }))).toContain(
      'Signal has public source code; ResolveDesk and H-Analyze have public technical documentation, and their source is private.',
    );
  });

  it('positions the three projects as complementary, once', () => {
    expect(text(screen.getByRole('region', { name: 'Featured projects' }))).toContain(
      'Signal shows how health data moves and what it reveals; ResolveDesk shows how the systems carrying that data are supported when something goes wrong; H-Analyze shows how operational data becomes governed, trustworthy analytics.',
    );
    expect(document.body.textContent?.match(/trustworthy analytics/g)).toHaveLength(1);
    expect(document.body.textContent?.match(/what it reveals/g)).toHaveLength(1);
    expect(document.body.textContent).not.toMatch(/HIPAA compliant|production-ready|enterprise-grade|Epic-certified/i);
  });
});

describe('Footer on every page', () => {
  it('claims the four trademarks, with ™ only', async () => {
    const { default: ResolveDeskPage } = await import('../pages/ResolveDeskPage');
    const { default: HAnalyzePage } = await import('../pages/HAnalyzePage');
    for (const Page of [HomePage, ResolveDeskPage, HAnalyzePage]) {
      const { unmount } = render(<Page />);
      expect(within(screen.getByRole('contentinfo')).getByText(
        'ProbeSyQ™, Signal by ProbeSyQ™, ResolveDesk by ProbeSyQ™, and H-Analyze by ProbeSyQ™ are trademarks claimed by their owner.',
      )).toBeTruthy();
      expect(document.body.textContent).not.toContain('®');
      unmount();
    }
  });
});
