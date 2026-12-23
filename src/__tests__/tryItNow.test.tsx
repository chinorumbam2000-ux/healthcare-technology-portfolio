import { render, screen, within } from '@testing-library/react';
import SignalPage from '../pages/SignalPage';

const LIVE = 'https://chinorumbam2000-ux.github.io/signal-by-probesyq/';
const SOURCE = 'https://github.com/chinorumbam2000-ux/signal-by-probesyq';

describe('Stage 1: Try It Now', () => {
  beforeEach(() => {
    render(<SignalPage />);
  });

  it('leads with the project title, the program label and the supporting line, exactly', () => {
    const title = screen.getByRole('heading', { level: 1 });
    expect(title.textContent).toBe('Signal by ProbeSyQ — Outbreak Intelligence');
    expect(screen.getByText('MS Healthcare Technology Capstone')).toBeTruthy();
    expect(screen.getByText('Explore the working public prototype using synthetic data.')).toBeTruthy();
  });

  it('opens the live application in a new tab, and says so', () => {
    const live = screen.getByRole('link', { name: 'Try the Live Application (opens in a new tab)' });
    expect(live.getAttribute('href')).toBe(LIVE);
    expect(live.getAttribute('target')).toBe('_blank');
    expect(live.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('links the verified public source repository, in a new tab', () => {
    const source = screen.getByRole('link', { name: 'View Source Code (opens in a new tab)' });
    expect(source.getAttribute('href')).toBe(SOURCE);
    expect(source.getAttribute('target')).toBe('_blank');
    expect(source.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('puts the live application first and styles it as the primary action', () => {
    // Stage 1's two links are the first in the main content, and Stage 1 has no others
    // (before main come only the skip link and the section navigation).
    const hero = screen.getByRole('region', { name: 'Signal by ProbeSyQ — Outbreak Intelligence' });
    const links = within(hero).getAllByRole('link');
    expect(links.map((a) => a.getAttribute('href'))).toEqual([LIVE, SOURCE]);
    expect(within(screen.getByRole('main')).getAllByRole('link').slice(0, 2)).toEqual(links);
    expect(links[0].className).toContain('button--primary');
    expect(links[1].className).toContain('button--secondary');
  });

  it('gives demo access as Signal accepts it: any name, the preset role, any password', () => {
    const access = screen.getByRole('region', { name: 'Demo access' });
    const pairs = [...access.querySelectorAll('dl > div')].map((row) => [
      row.querySelector('dt')?.textContent,
      row.querySelector('dd')?.textContent,
    ]);
    expect(pairs).toEqual([
      ['Name', 'Any name'],
      ['Role', 'Public Health Analyst'],
      ['Password', 'Any password'],
    ]);
    expect(within(access).getByText('No account needed: the role is preset, and the password is never stored.')).toBeTruthy();
  });

  it('shows the real application, with a description of what is on screen', () => {
    const shot = screen.getByRole('img');
    expect(shot.getAttribute('alt')).toMatch(/^The Signal Dashboard on Scenario Replay Day 5/);
    expect(shot.getAttribute('width')).toBe('2880');
    expect(shot.getAttribute('height')).toBe('1800');
    expect(screen.getByText('The Signal Dashboard in the live prototype, on Scenario Replay Day 5.')).toBeTruthy();
  });

  it('contains Stages 1–10C: their headings, and no other section', () => {
    expect(screen.getAllByRole('heading').map((h) => `${h.tagName}:${h.textContent}`)).toEqual([
      'H1:Signal by ProbeSyQ — Outbreak Intelligence',
      'H2:Demo access',
      'H2:The Pitch',
      'H2:The Problem Worth Solving',
      'H2:Why Now',
      'H3:A growing surveillance ecosystem',
      'H3:Where Signal fits',
      'H3:AI is changing the work—but governance matters',
      'H2:How I Built Signal',
      'H3:Technology stack',
      'H3:Key design decisions',
      'H4:Sidecar, not replacement',
      'H4:Synthetic data for the public prototype',
      'H4:Interpretable surveillance first',
      'H4:Vendor-neutral interoperability',
      'H4:Prototype first, production architecture next',
      'H2:See Signal in Action',
      'H2:Proof It Works',
      'H3:Automated frontend testing',
      'H3:Production browser validation',
      'H3:Responsive & accessibility validation',
      'H3:Build integrity',
      'H3:Testing changed the product',
      'H4:Routing and sign-in',
      'H4:Landing-page simplification',
      'H4:Surveillance wording',
      'H4:Responsive behavior',
      'H4:Accessibility',
      'H3:What this does not prove',
      'H2:Responsible AI',
      'H3:Deliberate limits on AI',
      'H3:Human oversight',
      'H3:Bias and fairness',
      'H3:Privacy and security',
      'H3:Standards and auditability',
      'H3:Risk → Control',
      'H3:Before real-world AI deployment',
      'H2:Business Impact & What’s Next',
      'H3:Potential organizational value',
      'H4:Earlier surveillance visibility',
      'H4:Better use of existing laboratory data',
      'H4:Lower-disruption integration model',
      'H4:More structured investigation',
      'H3:What implementation would cost',
      'H3:A phased adoption path',
      'H4:Phase 1: Connect',
      'H4:Phase 2: Validate',
      'H4:Phase 3: Pilot',
      'H4:Phase 4: Scale',
      'H3:Current limitations',
      'H3:Next version roadmap',
      'H4:1. Real standards-based ingestion',
      'H4:2. Broader surveillance profiles',
      'H4:3. Stronger geographic intelligence',
      'H4:4. Validation framework',
      'H4:5. Security and governance',
      'H4:6. Pilot readiness',
      'H2:About Me & This Project',
      'H3:Target roles',
      'H3:Skills this project demonstrates',
      'H4:Clinical information systems',
      'H4:Interoperability',
      'H4:Laboratory informatics',
      'H4:Healthcare analytics',
      'H4:Software development',
      'H4:Testing & accessibility',
      'H4:Responsible AI & governance',
      'H4:Product & systems thinking',
      'H2:What I Learned',
      'H2:Credits',
      'H3:Project',
      'H3:Technologies & third-party resources',
      'H2:Sources',
      'H2:AI Use Disclosure',
      'H3:OpenAI',
      'H3:Claude — Anthropic',
      'H3:Development AI is not the same as product AI',
    ]);
    // Later sections' names, as they would appear as headings (case-sensitive:
    // Stage 4's intro mentions "responsible AI" in running text).
    const text = document.body.textContent ?? '';
    for (const later of [
      'Reflection', 'Qualifications', 'Education', 'Certifications', 'References',
    ]) {
      expect(text).not.toContain(later);
    }
    // One Sources section (Stage 10C); Stage 3's and Stage 4's attribution lines still open with "Sources:".
    expect(screen.getAllByRole('heading', { name: /^Sources/ }).map((h) => h.tagName)).toEqual(['H2']);
    expect(screen.getAllByRole('region').map((r) => r.getAttribute('aria-labelledby'))).toEqual([
      'signal-title', 'demo-access-title', 'pitch-title', 'problem-title', 'why-now-title', 'built-title', 'demo-title', 'proof-title', 'rai-title', 'biz-title', 'about-title', 'reflection-title', 'credits-title', 'sources-title', 'ai-disclosure-title',
    ]);
  });

  it('has no unfilled placeholders', () => {
    expect(document.body.textContent).not.toMatch(/\[[^\]]*\]|TODO|placeholder/i);
  });

  it('frames the page with the portfolio shell: header identity, one main region, and the ownership footer', () => {
    expect(within(screen.getByRole('banner')).getByText('Munyaradzi Chinorumba')).toBeTruthy();
    expect(screen.getAllByRole('main')).toHaveLength(1);
    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByText('© 2026 Munyaradzi Chinorumba. All rights reserved.')).toBeTruthy();
    expect(within(footer).getByText('ProbeSyQ™, Signal by ProbeSyQ™, ResolveDesk by ProbeSyQ™, and H-Analyze by ProbeSyQ™ are trademarks claimed by their owner.')).toBeTruthy();
    expect(document.body.textContent).not.toContain('®');
  });
});
