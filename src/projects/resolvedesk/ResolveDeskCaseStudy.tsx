import ActionButtons from '../../components/ActionButtons';
import Screenshot from '../../components/Screenshot';
import {
  ARCHITECTURE,
  DATA_USE,
  DEMONSTRATES,
  EXPLORE,
  GALLERY,
  HERO_SHOT,
  INCIDENT,
  LIVE_DEMO_URL,
  RESOLVEDESK,
  SCREENS,
  SOURCE_CODE_URL,
} from './resolvedesk';
import dashboardShot from './screenshots/02-analyst-dashboard.png';
import queueShot from './screenshots/03-ticket-queue.png';
import ticketShot from './screenshots/04-ticket-detail-ehr-lis.png';
import escalationShot from './screenshots/06-interface-escalation.png';
import resolutionShot from './screenshots/07-resolution-validation.png';

const GALLERY_SRC: Record<(typeof GALLERY)[number]['key'], string> = {
  dashboard: dashboardShot,
  queue: queueShot,
  escalation: escalationShot,
  resolution: resolutionShot,
};

/** Keeps incident numbers such as INC-1005 on one line (no break at the hyphen). */
function withIncidentIds(text: string) {
  return text.split(/(INC-\d+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/** A short list with a check mark beside each line. */
function CheckList({ items, label }: { items: ReadonlyArray<string>; label?: string }) {
  return (
    <ul role="list" className="rd-checks" aria-label={label}>
      {items.map((item) => (
        <li key={item} className="rd-checks__item">
          <svg className="rd-checks__icon" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false">
            <path d="M4.5 10.5 8 14l7.5-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** The hero: what ResolveDesk is, the two ways in, and the laboratory-result ticket. */
function Hero() {
  return (
    <section className="try-it" aria-labelledby="resolvedesk-title">
      <div className="container">
        <p className="eyebrow">{RESOLVEDESK.eyebrow}</p>
        <h1 id="resolvedesk-title" className="try-it__title">
          {RESOLVEDESK.title}
        </h1>
        <p className="try-it__subtitle">{RESOLVEDESK.subtitle}</p>
        <p className="try-it__lede">{RESOLVEDESK.description}</p>
        <ActionButtons
          primary={{ label: RESOLVEDESK.primaryCta, href: LIVE_DEMO_URL }}
          secondary={{ label: RESOLVEDESK.secondaryCta, href: SOURCE_CODE_URL }}
        />
        <Screenshot src={ticketShot} width={HERO_SHOT.width} height={HERO_SHOT.height} alt={HERO_SHOT.alt} caption={HERO_SHOT.caption} />
      </div>
    </section>
  );
}

function Demonstrates() {
  return (
    <section className="case-section" aria-labelledby="rd-demonstrates-title">
      <div className="container case-section__grid">
        <h2 id="rd-demonstrates-title" className="case-section__title">
          {DEMONSTRATES.heading}
        </h2>
        <ul role="list" className="decisions rd-points">
          {DEMONSTRATES.items.map((item) => (
            <li key={item.title} className="decision">
              <h3 className="decision__title">{item.title}</h3>
              <p className="decision__line">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The support lifecycle, each step shown with the INC-1001 scenario. */
function Incident() {
  return (
    <section className="case-section" aria-labelledby="rd-incident-title">
      <div className="container case-section__grid">
        <h2 id="rd-incident-title" className="case-section__title">
          {INCIDENT.heading}
        </h2>
        <div className="rd-incident">
          <p className="about__lead">{INCIDENT.lead}</p>
          <p className="about__text">{withIncidentIds(INCIDENT.intro)}</p>
          <ol className="phases rd-steps">
            {INCIDENT.steps.map((step, i) => (
              <li key={step.title} className="phase">
                <span className="phase__marker" aria-hidden="true">
                  {i + 1}
                </span>
                <div className="phase__body">
                  <h3 className="phase__title">
                    {step.title}
                    {'required' in step && <> <span className="rd-step__tag">{step.required}</span></>}
                  </h3>
                  <p className="phase__text">{step.text}</p>
                  <p className="rd-step__example">{withIncidentIds(step.example)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Screens() {
  return (
    <section className="case-section" aria-labelledby="rd-screens-title">
      <div className="container">
        <div className="case-section__grid">
          <h2 id="rd-screens-title" className="case-section__title">
            {SCREENS.heading}
          </h2>
          <div className="case-section__body">
            <p>{SCREENS.intro}</p>
          </div>
        </div>
        <ul role="list" className="rd-gallery">
          {GALLERY.map((shot) => (
            <li key={shot.key}>
              <Screenshot
                className="rd-gallery__item"
                src={GALLERY_SRC[shot.key]}
                width={shot.width}
                height={shot.height}
                alt={shot.alt}
                lazy
                caption={
                  <>
                    <span className="rd-gallery__title">{shot.title}</span>
                    <span className="rd-gallery__purpose">{shot.purpose}</span>
                  </>
                }
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** A downward arrow between two layers (decorative). */
function DownArrow() {
  return (
    <svg className="rd-flow__arrow" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
      <path d="M8 2v11M3.5 8.5 8 13l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Architecture() {
  return (
    <section className="case-section" aria-labelledby="rd-architecture-title">
      <div className="container case-section__grid">
        <h2 id="rd-architecture-title" className="case-section__title">
          {ARCHITECTURE.heading}
        </h2>
        <div className="rd-arch">
          <p className="about__lead">{ARCHITECTURE.lead}</p>
          <ol className="rd-flow" aria-label="Architecture, from the browser to the database">
            {ARCHITECTURE.layers.map((layer, i) => (
              <li key={layer} className="rd-flow__step">
                {i > 0 && <DownArrow />}
                <span className="rd-flow__node">{layer}</span>
              </li>
            ))}
          </ol>
          <CheckList items={ARCHITECTURE.features} label="Server-side controls" />
          <p className="rd-arch__testing">{ARCHITECTURE.testing}</p>
          <p className="rd-tech">{ARCHITECTURE.tech}</p>
        </div>
      </div>
    </section>
  );
}

function DataUse() {
  return (
    <section className="case-section" aria-labelledby="rd-data-title">
      <div className="container case-section__grid">
        <h2 id="rd-data-title" className="case-section__title">
          {DATA_USE.heading}
        </h2>
        <CheckList items={DATA_USE.items} />
      </div>
    </section>
  );
}

function Explore() {
  return (
    <section className="case-section rd-live" aria-labelledby="rd-explore-title">
      <div className="container case-section__grid">
        <h2 id="rd-explore-title" className="case-section__title">
          {EXPLORE.heading}
        </h2>
        <div className="case-section__body">
          <p className="rd-path">
            <span className="rd-path__label">{EXPLORE.recommendedLabel}:</span>{' '}
            {EXPLORE.recommended.map((step, i) => (
              <span key={step}>
                {i > 0 && <span aria-hidden="true"> → </span>}
                {i > 0 && <span className="sr-only">, then </span>}
                <strong>{step}</strong>
              </span>
            ))}
          </p>
          <ActionButtons
            primary={{ label: EXPLORE.primaryCta, href: LIVE_DEMO_URL }}
            secondary={{ label: EXPLORE.secondaryCta, href: SOURCE_CODE_URL }}
          />
        </div>
      </div>
    </section>
  );
}

/**
 * The ResolveDesk by ProbeSyQ project page, in page order: hero, what it
 * demonstrates, the support lifecycle through one incident, screens,
 * architecture, responsible data use, and where to explore it.
 */
export default function ResolveDeskCaseStudy() {
  return (
    <>
      <Hero />
      <Demonstrates />
      <Incident />
      <Screens />
      <Architecture />
      <DataUse />
      <Explore />
    </>
  );
}
