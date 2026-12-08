import { OWNER_NAME, PROJECT_LINKS, SITE_LABEL, pageHref, type PageId } from '../site';

/**
 * The portfolio's identity bar: my name (a link to the portfolio homepage)
 * and, beside it, a switcher between the featured projects. The current page
 * is marked with aria-current. A project page's section navigation sits
 * directly below this bar (SectionNav).
 */
export default function SiteHeader({ page }: { page: PageId }) {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <p className="site-header__identity">
          <a
            href={pageHref(page, 'home')}
            className="site-header__home"
            aria-current={page === 'home' ? 'page' : undefined}
          >
            <span className="site-header__name">{OWNER_NAME}</span>
          </a>
          <span className="site-header__label">{SITE_LABEL}</span>
        </p>
        <nav className="site-nav" aria-label="Projects">
          <ul role="list" className="site-nav__list">
            {PROJECT_LINKS.map((link) => (
              <li key={link.page}>
                <a
                  href={pageHref(page, link.page)}
                  className="site-nav__link"
                  aria-current={page === link.page ? 'page' : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
