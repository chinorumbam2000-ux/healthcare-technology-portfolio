import { render, screen, within } from '@testing-library/react';
import ResolveDeskPage from '../pages/ResolveDeskPage';

const text = (el: Element | null) => (el?.textContent ?? '').replace(/\s+/g, ' ').trim();
const page = () => (document.body.textContent ?? '').replace(/\s+/g, ' ');

const LIVE = 'https://chinorumbam2000-ux.github.io/resolvedesk-by-probesyq/';
const SOURCE = 'https://github.com/chinorumbam2000-ux/resolvedesk-by-probesyq';

const NAV = [
  ['Demonstrates', 'What ResolveDesk Demonstrates'],
  ['Scenario', 'Example Support Scenario'],
  ['How It Works', 'How It Works'],
  ['Screens', 'Inside ResolveDesk'],
  ['Architecture', 'Technical Architecture'],
  ['Data Use', 'Responsible Healthcare Data Use'],
  ['Live Demo', 'Live Recruiter Demo'],
];

describe('ResolveDesk by ProbeSyQ project page', () => {
  beforeEach(() => {
    render(<ResolveDeskPage />);
  });

  it('leads with the title, subtitle, approved description and the two actions', () => {
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('ResolveDesk by ProbeSyQ');
    const hero = screen.getByRole('region', { name: 'ResolveDesk by ProbeSyQ' });
    expect(text(hero)).toContain('Healthcare Application Support & Issue Resolution Platform');
    expect(text(hero)).toContain(
      'It is a working full-stack application, demonstrated publicly with synthetic data.',
    );
    const links = within(hero).getAllByRole('link');
    expect(links.map((a) => [text(a), a.getAttribute('href')])).toEqual([
      ['Try Live Demo (opens in a new tab)', LIVE],
      ['View Source Code (opens in a new tab)', SOURCE],
    ]);
    expect(within(hero).getByRole('img').getAttribute('alt')).toMatch(/^ResolveDesk ticket INC-1001/);
  });

  it('marks ResolveDesk as the current project and links back home', () => {
    const banner = screen.getByRole('banner');
    expect(within(banner).getByRole('link', { name: 'Munyaradzi Chinorumba' }).getAttribute('href')).toBe('../');
    const projects = within(screen.getByRole('navigation', { name: 'Projects' })).getAllByRole('link');
    expect(projects.map((a) => [text(a), a.getAttribute('href'), a.getAttribute('aria-current')])).toEqual([
      ['Signal', '../signal/', null],
      ['ResolveDesk', '../resolvedesk/', 'page'],
    ]);
  });

  it('has a section navigation whose links reach each section heading', () => {
    const nav = screen.getByRole('navigation', { name: 'Sections' });
    expect(screen.getByRole('banner').nextElementSibling).toBe(nav);
    const links = within(nav).getAllByRole('link');
    expect(links.map(text)).toEqual(NAV.map(([label]) => label));
    links.forEach((a, i) => {
      const target = document.getElementById((a.getAttribute('href') ?? '').slice(1));
      expect(target?.tagName).toBe('H2');
      expect(text(target)).toBe(NAV[i][1]);
    });
  });

  it('lists five things ResolveDesk demonstrates', () => {
    const section = screen.getByRole('region', { name: 'What ResolveDesk Demonstrates' });
    expect(within(section).getAllByRole('heading', { level: 3 }).map(text)).toEqual([
      'EHR and LIS application support',
      'Healthcare workflow awareness',
      'Interoperability support',
      'Root cause and validation discipline',
      'Application operations concepts',
    ]);
  });

  it('walks INC-1001 in eight steps, and places escalation in INC-1005 and INC-1008, not INC-1001', () => {
    const section = screen.getByRole('region', { name: 'Example Support Scenario' });
    const steps = within(section).getAllByRole('heading', { level: 3 }).map(text);
    expect(steps.slice(0, 8)).toEqual([
      'Reported', 'Triaged and assigned', 'LIS result confirmed', 'Interface problem identified',
      'Root cause', 'Corrective action', 'Validation', 'Resolved, then closed',
    ]);
    expect(steps).not.toContain('Escalated');
    expect(text(section)).toContain('INC-1001 itself did not need an escalation.');
    expect(text(section)).toContain('INC-1005');
    expect(text(section)).toContain('INC-1008');
  });

  it('shows the lifecycle in order, with validation required before resolution', () => {
    const flow = screen.getByRole('list', { name: 'The support lifecycle' });
    expect(within(flow).getAllByRole('listitem').map(text)).toEqual([
      'Report', 'Triage', 'Assign', 'Investigate', 'Escalate if required', 'Corrective Action',
      'ValidateRequired before Resolve', 'Resolve', 'Close',
    ]);
    expect(text(screen.getByRole('region', { name: 'How It Works' }))).toContain('Validation is required before resolution.');
  });

  it('shows five screenshots in all, each with its purpose', () => {
    expect(screen.getAllByRole('img')).toHaveLength(5);
    const screens = screen.getByRole('region', { name: 'Inside ResolveDesk' });
    expect(within(screens).getAllByRole('img')).toHaveLength(4);
    screen.getAllByRole('img').forEach((img) => expect(img.getAttribute('alt')?.length).toBeGreaterThan(40));
  });

  it('summarizes the architecture and the technology line', () => {
    const section = screen.getByRole('region', { name: 'Technical Architecture' });
    const layers = within(within(section).getByRole('list', { name: /Architecture/ })).getAllByRole('listitem');
    expect(layers.map((l) => l.querySelector('.rd-flow__node')?.firstChild?.textContent)).toEqual([
      'React + TypeScript', 'Fastify API', 'PostgreSQL',
    ]);
    expect(text(section)).toContain(
      'React · TypeScript · Fastify · PostgreSQL · REST API · RBAC · Server-side Sessions · Docker · GitHub Pages',
    );
  });

  it('states responsible data use without compliance claims', () => {
    const section = screen.getByRole('region', { name: 'Responsible Healthcare Data Use' });
    expect(within(section).getAllByRole('listitem')).toHaveLength(5);
    expect(text(section)).toContain('ResolveDesk is not represented as HIPAA compliant, certified, or production clinical software.');
    expect(page()).not.toMatch(/production-ready|enterprise-grade|Epic-certified/i);
  });

  it('closes with the live demo, the recommended path, and Try Live Demo and View Full Source', () => {
    const section = screen.getByRole('region', { name: 'Live Recruiter Demo' });
    // Read aloud: "Application Analyst, then Try a guided incident, then follow…"; shown with arrows.
    expect(text(section.querySelector('.rd-path'))).toMatch(
      /^Recommended demo: Application Analyst → , then Try a guided incident → , then follow the laboratory-result scenario ?\.$/,
    );
    expect(within(section).getAllByRole('link').map((a) => [text(a), a.getAttribute('href')])).toEqual([
      ['Try Live Demo (opens in a new tab)', LIVE],
      ['View Full Source (opens in a new tab)', SOURCE],
    ]);
  });
});
