/** Site-wide identity, shared by the header and footer of every page. */
export const OWNER_NAME = 'Munyaradzi Chinorumba';
export const SITE_LABEL = 'Healthcare Technology Portfolio';
export const COPYRIGHT = '© 2026 Munyaradzi Chinorumba. All rights reserved.';
export const TRADEMARK = 'ProbeSyQ™, Signal by ProbeSyQ™, ResolveDesk by ProbeSyQ™, and H-Analyze by ProbeSyQ™ are trademarks claimed by their owner.';

/**
 * The portfolio's pages. Each is its own HTML file (index.html, signal/,
 * resolvedesk/, h-analyze/), so links between them are relative to the current page:
 * the build uses relative asset URLs and works from any GitHub Pages path.
 */
export type PageId = 'home' | 'signal' | 'resolvedesk' | 'h-analyze';

export function pageHref(from: PageId, to: PageId): string {
  const root = from === 'home' ? './' : '../';
  return to === 'home' ? root : `${root}${to}/`;
}

/** The featured projects, as the header's project switcher names them. */
export const PROJECT_LINKS: ReadonlyArray<{ page: Exclude<PageId, 'home'>; label: string }> = [
  { page: 'signal', label: 'Signal' },
  { page: 'resolvedesk', label: 'ResolveDesk' },
  { page: 'h-analyze', label: 'H-Analyze' },
];
