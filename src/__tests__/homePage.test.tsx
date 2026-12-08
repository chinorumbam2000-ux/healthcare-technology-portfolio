import { render, screen, within } from '@testing-library/react';
import HomePage from '../pages/HomePage';

const text = (el: Element | null) => (el?.textContent ?? '').replace(/\s+/g, ' ').trim();

const SIGNAL_LIVE = 'https://chinorumbam2000-ux.github.io/signal-by-probesyq/';
const SIGNAL_SOURCE = 'https://github.com/chinorumbam2000-ux/signal-by-probesyq';
const RD_LIVE = 'https://chinorumbam2000-ux.github.io/resolvedesk-by-probesyq/';
const RD_SOURCE = 'https://github.com/chinorumbam2000-ux/resolvedesk-by-probesyq';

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
    expect(roles).toEqual(['Healthcare Technology Analyst', 'Clinical Informatics Analyst', 'EHR / LIS Analyst', 'Healthcare Data Analyst']);
    expect(within(screen.getByRole('list', { name: 'Focus areas' })).getAllByRole('listitem').map(text)).toContain('EHR / LIS application analysis');
  });

  it('marks the homepage as current in the header and links to both project pages', () => {
    const banner = screen.getByRole('banner');
    const home = within(banner).getByRole('link', { name: 'Munyaradzi Chinorumba' });
    expect(home.getAttribute('href')).toBe('./');
    expect(home.getAttribute('aria-current')).toBe('page');
    const projects = within(screen.getByRole('navigation', { name: 'Projects' })).getAllByRole('link');
    expect(projects.map((a) => [text(a), a.getAttribute('href'), a.getAttribute('aria-current')])).toEqual([
      ['Signal', './signal/', null],
      ['ResolveDesk', './resolvedesk/', null],
    ]);
  });

  it('features Signal and ResolveDesk side by side, Signal first, each with exactly two actions', () => {
    const cards = screen.getAllByRole('article');
    expect(cards.map((c) => text(within(c).getByRole('heading', { level: 3 })))).toEqual([
      'Signal by ProbeSyQ',
      'ResolveDesk by ProbeSyQ',
    ]);
    const external = (card: HTMLElement) =>
      within(card).getAllByRole('link').filter((a) => a.getAttribute('target') === '_blank');
    expect(external(cards[0]).map((a) => [text(a), a.getAttribute('href')])).toEqual([
      ['Try the Live Application (opens in a new tab)', SIGNAL_LIVE],
      ['View Source Code (opens in a new tab)', SIGNAL_SOURCE],
    ]);
    expect(external(cards[1]).map((a) => [text(a), a.getAttribute('href')])).toEqual([
      ['Try Live Demo (opens in a new tab)', RD_LIVE],
      ['View Source Code (opens in a new tab)', RD_SOURCE],
    ]);
    // The title is the way to each project's own page.
    expect(within(cards[0]).getByRole('link', { name: 'Signal by ProbeSyQ' }).getAttribute('href')).toBe('./signal/');
    expect(within(cards[1]).getByRole('link', { name: 'ResolveDesk by ProbeSyQ' }).getAttribute('href')).toBe('./resolvedesk/');
  });

  it('uses the approved ResolveDesk card copy', () => {
    const card = screen.getAllByRole('article')[1];
    expect(text(card)).toContain('Healthcare Application Support & Issue Resolution Platform');
    expect(text(card)).toContain(
      'A working platform for EHR, LIS and clinical application support, built around realistic healthcare incidents. It takes an issue through triage, investigation and escalation to a documented root cause, validation and closure.',
    );
  });

  it('positions the two projects as complementary', () => {
    expect(text(screen.getByRole('region', { name: 'Featured projects' }))).toContain(
      'Signal shows how health data moves and what it reveals; ResolveDesk shows how the systems that carry it are supported when something goes wrong.',
    );
    expect(document.body.textContent).not.toMatch(/HIPAA compliant|production-ready|enterprise-grade|Epic-certified/i);
  });
});

describe('Footer on every page', () => {
  it('claims the three trademarks, with ™ only', async () => {
    const { default: ResolveDeskPage } = await import('../pages/ResolveDeskPage');
    for (const Page of [HomePage, ResolveDeskPage]) {
      const { unmount } = render(<Page />);
      expect(within(screen.getByRole('contentinfo')).getByText(
        'ProbeSyQ™, Signal by ProbeSyQ™, and ResolveDesk by ProbeSyQ™ are trademarks claimed by their owner.',
      )).toBeTruthy();
      expect(document.body.textContent).not.toContain('®');
      unmount();
    }
  });
});
