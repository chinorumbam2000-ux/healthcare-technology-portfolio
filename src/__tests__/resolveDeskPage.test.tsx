import { render, screen, within } from '@testing-library/react';
import ResolveDeskPage from '../pages/ResolveDeskPage';

const text = (el: Element | null) => (el?.textContent ?? '').replace(/\s+/g, ' ').trim();
const page = () => (document.body.textContent ?? '').replace(/\s+/g, ' ');

const LIVE = 'https://chinorumbam2000-ux.github.io/resolvedesk-by-probesyq/';
const SOURCE = 'https://github.com/chinorumbam2000-ux/resolvedesk-by-probesyq';

const INCIDENT = 'How ResolveDesk Handles a Healthcare Support Incident';
const NAV = [
  ['Demonstrates', 'What ResolveDesk Demonstrates'],
  ['Incident', INCIDENT],
  ['Screens', 'Inside ResolveDesk'],
  ['Architecture', 'Technical Architecture'],
  ['Data Use', 'Responsible Healthcare Data Use'],
  ['Explore', 'Explore ResolveDesk'],
];

describe('ResolveDesk by ProbeSyQ project page', () => {
  beforeEach(() => {
    render(<ResolveDeskPage />);
  });

  it('leads with the title, subtitle, a short description and the two actions', () => {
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
    // The hero does not walk the lifecycle; the incident section does.
    expect(text(hero)).not.toMatch(/triage|escalat|closure/i);
  });

  it('marks ResolveDesk as the current project and links back home', () => {
    const banner = screen.getByRole('banner');
    expect(within(banner).getByRole('link', { name: 'Munyaradzi Chinorumba' }).getAttribute('href')).toBe('../');
    const projects = within(screen.getByRole('navigation', { name: 'Projects' })).getAllByRole('link');
    expect(projects.map((a) => [text(a), a.getAttribute('href'), a.getAttribute('aria-current')])).toEqual([
      ['Signal', '../signal/', null],
      ['ResolveDesk', '../resolvedesk/', 'page'],
      ['H-Analyze', '../h-analyze/', null],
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

  it('lists six things ResolveDesk demonstrates, without repeating the hero in paragraphs', () => {
    const section = screen.getByRole('region', { name: 'What ResolveDesk Demonstrates' });
    expect(within(section).getAllByRole('heading', { level: 3 }).map(text)).toEqual([
      'EHR and LIS application support',
      'Investigation and troubleshooting',
      'Interface and HL7 incident management',
      'Escalation and collaboration',
      'Root cause and validation discipline',
      'Role-based operational support',
    ]);
    expect(section.querySelectorAll(':scope p:not(.decision__line)')).toHaveLength(0);
  });

  it('walks the seven-step lifecycle through INC-1001, with escalation shown in the INC-1015 simulation, not INC-1001', () => {
    const section = screen.getByRole('region', { name: INCIDENT });
    const steps = within(section).getAllByRole('heading', { level: 3 }).map(text);
    expect(steps).toEqual([
      'Report', 'Triage & Assign', 'Investigate', 'Escalate if Required', 'Corrective Action',
      'Validate Required before resolution', 'Resolve & Close',
    ]);
    const examples = [...section.querySelectorAll('.rd-step__example')].map(text);
    expect(examples).toHaveLength(7);
    expect(examples[3]).toContain('INC-1001 did not need escalation.');
    expect(examples[3]).toContain('INC-1015');
    expect(examples[3]).not.toMatch(/INC-1005|INC-1008|complete yourself/);
    expect(text(section)).toContain('(INC-1001)');
    expect(text(section)).toContain('guided laboratory support simulations');
  });

  it('shows five screenshots in all, each with its purpose', () => {
    expect(screen.getAllByRole('img')).toHaveLength(5);
    const screens = screen.getByRole('region', { name: 'Inside ResolveDesk' });
    expect(within(screens).getAllByRole('img')).toHaveLength(4);
    screen.getAllByRole('img').forEach((img) => expect(img.getAttribute('alt')?.length).toBeGreaterThan(40));
  });

  it('shows the architecture once, its server-side controls, and one secondary technology line', () => {
    const section = screen.getByRole('region', { name: 'Technical Architecture' });
    const layers = within(within(section).getByRole('list', { name: /Architecture/ })).getAllByRole('listitem');
    expect(layers.map(text)).toEqual(['React + TypeScript', 'Fastify API', 'PostgreSQL']);
    expect(within(within(section).getByRole('list', { name: 'Server-side controls' })).getAllByRole('listitem').map(text)).toEqual([
      'Server-side authentication and role-based access control',
      'Transactional workflow actions',
      'Optimistic concurrency protection',
      'Append-only audit history',
    ]);
    expect(section.querySelectorAll('.rd-tech')).toHaveLength(1);
    expect(text(section.querySelector('.rd-tech'))).toBe('React · TypeScript · Fastify · PostgreSQL · REST API · RBAC · GitHub Pages');
    // Security mechanics belong in the ResolveDesk repository, not here.
    expect(page()).not.toMatch(/scrypt|HttpOnly|CSRF|SameSite|rate limit|token hash/i);
  });

  it('states responsible data use without compliance claims', () => {
    const section = screen.getByRole('region', { name: 'Responsible Healthcare Data Use' });
    expect(within(section).getAllByRole('listitem')).toHaveLength(5);
    expect(text(section)).toContain('ResolveDesk is not represented as production clinical software');
    expect(page()).not.toMatch(/production-ready|enterprise-grade|Epic-certified|HIPAA compliant/i);
    // The disclaimer appears once on the page.
    expect(page().match(/No real patient information/g)).toHaveLength(1);
  });

  it('closes with Explore ResolveDesk: the recommended path and Try Live Demo and View Full Source', () => {
    const section = screen.getByRole('region', { name: 'Explore ResolveDesk' });
    // Read aloud: "Application Analyst, then Try a guided incident"; shown with an arrow.
    expect(text(section.querySelector('.rd-path'))).toBe('Recommended demo: Application Analyst → , then Try a guided incident');
    expect(within(section).getAllByRole('link').map((a) => [text(a), a.getAttribute('href')])).toEqual([
      ['Try Live Demo (opens in a new tab)', LIVE],
      ['View Full Source (opens in a new tab)', SOURCE],
    ]);
    expect(within(section).queryAllByRole('img')).toHaveLength(0);
  });
});
