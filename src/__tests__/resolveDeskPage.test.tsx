import { render, screen, within } from '@testing-library/react';
import ResolveDeskPage from '../pages/ResolveDeskPage';
import assurance from '../projects/resolvedesk/assurance-summary.json';

const text = (el: Element | null) => (el?.textContent ?? '').replace(/\s+/g, ' ').trim();
const page = () => (document.body.textContent ?? '').replace(/\s+/g, ' ');

const LIVE = 'https://chinorumbam2000-ux.github.io/resolvedesk-by-probesyq/';
const DOCUMENTATION = 'https://github.com/chinorumbam2000-ux/resolvedesk-by-probesyq';

const INCIDENT = 'One Incident, From Disruption to Recovery';
const NAV = [
  ['Problem', 'The Problem It Addresses'],
  ['Capabilities', 'What ResolveDesk Does'],
  ['Incident', INCIDENT],
  ['Screens', 'Inside ResolveDesk'],
  ['Evidence', 'Architecture and Evidence'],
  ['Data Use', 'Scope and Responsible Data Use'],
  ['Explore', 'Explore ResolveDesk'],
];

describe('ResolveDesk by ProbeSyQ project page', () => {
  beforeEach(() => {
    render(<ResolveDeskPage />);
  });

  it('leads with the title, subtitle, a short description and the two actions', () => {
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('ResolveDesk by ProbeSyQ');
    const hero = screen.getByRole('region', { name: 'ResolveDesk by ProbeSyQ' });
    expect(text(hero)).toContain('Healthcare Application Support & Incident Resolution Platform');
    expect(text(hero)).toContain(
      'ResolveDesk by ProbeSyQ is a healthcare application-support and incident-resolution platform designed to manage clinical information system disruptions through evidence-based investigation, corrective action, technical validation, operational recovery and knowledge retention.',
    );
    const links = within(hero).getAllByRole('link');
    expect(links.map((a) => [text(a), a.getAttribute('href')])).toEqual([
      ['Open the Public Workspace (opens in a new tab)', LIVE],
      ['View Technical Documentation (opens in a new tab)', DOCUMENTATION],
    ]);
    expect(within(hero).getByRole('img').getAttribute('alt')).toMatch(/INC-1015/);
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

  it('names three problems, then six capabilities, without repeating the hero in paragraphs', () => {
    const headings = (name: string) => within(screen.getByRole('region', { name })).getAllByRole('heading', { level: 3 }).map(text);
    expect(headings('The Problem It Addresses')).toHaveLength(3);
    expect(headings('What ResolveDesk Does')).toEqual([
      'Clinical systems investigation',
      'Laboratory incident simulations',
      'Validation and recovery',
      'Return to investigation',
      'Operational dashboard',
      'Knowledge and prevention',
    ]);
  });

  it('takes INC-1015 from report to recovery, and marks what is required before each end', () => {
    const section = screen.getByRole('region', { name: INCIDENT });
    expect(within(section).getAllByRole('heading', { level: 3 }).map(text)).toEqual([
      'Report', 'Investigate', 'Confirm the cause', 'Correct', 'Validate Required before resolution',
      'Recover Required before closure', 'Close and learn',
    ]);
    expect(text(section)).toContain('A synthetic case (INC-1015)');
  });

  it('shows five screenshots in all, each with its purpose', () => {
    expect(screen.getAllByRole('img')).toHaveLength(5);
    const screens = screen.getByRole('region', { name: 'Inside ResolveDesk' });
    expect(within(screens).getAllByRole('img')).toHaveLength(4);
    screen.getAllByRole('img').forEach((img) => expect(img.getAttribute('alt')?.length).toBeGreaterThan(40));
  });

  it('shows the architecture once, its server-side controls, and one secondary technology line', () => {
    const section = screen.getByRole('region', { name: 'Architecture and Evidence' });
    const layers = within(within(section).getByRole('list', { name: /Architecture/ })).getAllByRole('listitem');
    expect(layers.map(text)).toEqual(['React + TypeScript', 'Fastify API', 'PostgreSQL']);
    expect(within(within(section).getByRole('list', { name: 'Server-side controls' })).getAllByRole('listitem')).toHaveLength(3);
    expect(section.querySelectorAll('.rd-tech')).toHaveLength(1);
    // Security mechanics belong in the ResolveDesk repository, not here.
    expect(page()).not.toMatch(/scrypt|HttpOnly|CSRF|SameSite|rate limit|token hash/i);
  });

  it('takes its assurance figures from the generated summary, and says who made the reference model', () => {
    const section = screen.getByRole('region', { name: 'Architecture and Evidence' });
    const results = within(section).getByRole('list', { name: /last recorded run/ });
    const n = (value: number) => value.toLocaleString('en-US');
    expect(within(results).getAllByRole('listitem')).toHaveLength(4);
    for (const figure of [assurance.unitTests, assurance.databaseTests, assurance.requestsToApi + assurance.requestsToWorkspace, assurance.dashboards]) {
      expect(text(results)).toContain(n(figure));
    }
    expect(text(results)).toContain(`${assurance.faultsCaught} of ${assurance.faultsPlanted}`);
    expect(text(section)).toContain('by the same author. It is not an outside audit.');
  });

  it('states responsible data use without compliance claims', () => {
    const section = screen.getByRole('region', { name: 'Scope and Responsible Data Use' });
    expect(within(section).getAllByRole('listitem')).toHaveLength(5);
    expect(text(section)).toContain('It has not been clinically validated, makes no compliance or certification claim, and is not ready for unrestricted production use.');
    expect(page()).not.toMatch(/production-ready|enterprise-grade|Epic-certified|HIPAA compliant/i);
    // The disclaimer appears once on the page, and nothing calls this a recruiter demo.
    expect(page().match(/no PHI is used/g)).toHaveLength(1);
    expect(page()).not.toMatch(/recruiter|live demo/i);
  });

  it('closes with Explore ResolveDesk: the suggested path and the two actions', () => {
    const section = screen.getByRole('region', { name: 'Explore ResolveDesk' });
    // Read aloud: "Application Analyst, then Incident Simulations, then INC-1015"; shown with arrows.
    expect(text(section.querySelector('.rd-path'))).toBe('Suggested path: Application Analyst → , then Incident Simulations → , then INC-1015');
    expect(within(section).getAllByRole('link').map((a) => [text(a), a.getAttribute('href')])).toEqual([
      ['Open the Public Workspace (opens in a new tab)', LIVE],
      ['View Technical Documentation (opens in a new tab)', DOCUMENTATION],
    ]);
    expect(within(section).queryAllByRole('img')).toHaveLength(0);
    // The source is private: nothing on the page offers it.
    expect(page()).not.toMatch(/source code|full source/i);
  });
});
