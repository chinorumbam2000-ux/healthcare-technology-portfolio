import { useEffect, type ReactNode } from 'react';
import type { PageId } from '../site';
import SectionNav from './SectionNav';
import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';

/**
 * The frame every page shares: skip link, header, the page's section
 * navigation (project pages only), one main region and the ownership footer.
 * A link to one of the page's sections (#id) lands on that section.
 */
export default function PageShell({
  page,
  sections,
  children,
}: {
  page: PageId;
  sections?: ReadonlyArray<{ label: string; target: string }>;
  children: ReactNode;
}) {
  // The page renders after the browser has looked for a link's #section, so
  // land on it once the content exists (scroll-margin keeps it clear of the
  // sticky section row).
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView?.();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader page={page} />
      {sections && <SectionNav items={sections} />}
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}
