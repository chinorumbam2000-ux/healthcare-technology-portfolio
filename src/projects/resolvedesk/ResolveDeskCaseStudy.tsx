import ExternalLink from '../../components/ExternalLink';
import {
  ARCHITECTURE,
  DATA_USE,
  DEMONSTRATES,
  GALLERY,
  HERO_SHOT,
  LIVE_DEMO,
  LIVE_DEMO_URL,
  RESOLVEDESK,
  SCENARIO,
  SCREENS,
  SOURCE_CODE_URL,
  WORKFLOW,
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

/** A downward arrow between two steps of a vertical flow (decorative). */
function DownArrow() {
  return (
    <svg className="rd-flow__arrow" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
      <path d="M8 2v11M3.5 8.5 8 13l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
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

        <div className="try-it__actions">
          <ExternalLink href={LIVE_DEMO_URL} className="button button--primary">
            {RESOLVEDESK.primaryCta}
          </ExternalLink>
          <ExternalLink href={SOURCE_CODE_URL} className="button button--secondary">
            {RESOLVEDESK.secondaryCta}
          </ExternalLink>
        </div>

        <figure className="try-it__shot">
          <div className="try-it__frame">
            <img src={ticketShot} width={HERO_SHOT.width} height={HERO_SHOT.height} alt={HERO_SHOT.alt} decoding="async" />
          </div>
          <figcaption>{HERO_SHOT.caption}</figcaption>
        </figure>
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
        <div className="case-section__body">
          {DEMONSTRATES.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <ul role="list" className="decisions rd-points">
            {DEMONSTRATES.items.map((item) => (
              <li key={item.title} className="decision">
                <h3 className="decision__title">{item.title}</h3>
                <p className="decision__line">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Scenario() {
  return (
    <section className="case-section" aria-labelledby="rd-scenario-title">
      <div className="container case-section__grid">
        <h2 id="rd-scenario-title" className="case-section__title">
          {SCENARIO.heading}
        </h2>
        <div className="rd-scenario">
          <p className="about__lead">{SCENARIO.lead}</p>
          <p className="about__text">{withIncidentIds(SCENARIO.intro)}</p>
          <ol className="phases rd-steps">
            {SCENARIO.steps.map((step, i) => (
              <li key={step.title} className="phase">
                <span className="phase__marker" aria-hidden="true">
                  {i + 1}
                </span>
                <div className="phase__body">
                  <h3 className="phase__title">{step.title}</h3>
                  <p className="phase__text">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <aside className="rd-note" aria-labelledby="rd-escalation-title">
            <h3 id="rd-escalation-title" className="rd-note__title">
              {SCENARIO.escalationNote.title}
            </h3>
            <p className="rd-note__text">{withIncidentIds(SCENARIO.escalationNote.text)}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Workflow() {
  return (
    <section className="case-section" aria-labelledby="rd-workflow-title">
      <div className="container case-section__grid">
        <h2 id="rd-workflow-title" className="case-section__title">
          {WORKFLOW.heading}
        </h2>
        <div className="rd-workflow">
          <ol className="rd-flow" aria-label="The support lifecycle">
            {WORKFLOW.steps.map((step, i) => {
              const kind = 'required' in step ? ' rd-flow__node--required' : 'optional' in step ? ' rd-flow__node--optional' : '';
              return (
                <li key={step.label} className="rd-flow__step">
                  {i > 0 && <DownArrow />}
                  <span className={`rd-flow__node${kind}`}>
                    {step.label}
                    {'required' in step && <span className="rd-flow__tag">Required before Resolve</span>}
                  </span>
                </li>
              );
            })}
          </ol>
          <div className="rd-rule">
            <p className="rd-rule__title">{WORKFLOW.rule}</p>
            <p className="rd-rule__text">{WORKFLOW.ruleText}</p>
          </div>
          <p className="rd-workflow__statuses">{WORKFLOW.statuses}</p>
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
              <figure className="rd-gallery__item">
                <div className="try-it__frame">
                  <img
                    src={GALLERY_SRC[shot.key]}
                    width={shot.width}
                    height={shot.height}
                    alt={shot.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  <span className="rd-gallery__title">{shot.title}</span>
                  <span className="rd-gallery__purpose">{shot.purpose}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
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
          <ol className="rd-flow rd-flow--arch" aria-label="Architecture, from the browser to the database">
            {ARCHITECTURE.layers.map((layer) => (
              <li key={layer.label} className="rd-flow__step">
                {'via' in layer && (
                  <span className="rd-flow__via">
                    <DownArrow />
                    <span>{layer.via}</span>
                  </span>
                )}
                <span className="rd-flow__node rd-flow__node--layer">
                  {layer.label}
                  <span className="rd-flow__detail">{layer.detail}</span>
                </span>
              </li>
            ))}
          </ol>
          <ul role="list" className="decisions rd-points">
            {ARCHITECTURE.features.map((feature) => (
              <li key={feature.title} className="decision">
                <h3 className="decision__title">{feature.title}</h3>
                <p className="decision__line">{feature.text}</p>
              </li>
            ))}
          </ul>
          <p className="rd-arch__testing">{ARCHITECTURE.testing}</p>
          <p className="rd-tech">
            <span className="rd-tech__label">{ARCHITECTURE.techLabel}</span>
            <span className="rd-tech__list">{ARCHITECTURE.tech}</span>
          </p>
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
        <ul role="list" className="rd-checks">
          {DATA_USE.items.map((item) => (
            <li key={item} className="rd-checks__item">
              <svg className="rd-checks__icon" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false">
                <path d="M4.5 10.5 8 14l7.5-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function LiveDemo() {
  return (
    <section className="case-section rd-live" aria-labelledby="rd-live-title">
      <div className="container case-section__grid">
        <h2 id="rd-live-title" className="case-section__title">
          {LIVE_DEMO.heading}
        </h2>
        <div className="case-section__body">
          {LIVE_DEMO.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <p className="rd-path">
            <span className="rd-path__label">{LIVE_DEMO.recommendedLabel}:</span>{' '}
            {LIVE_DEMO.recommended.map((step, i) => (
              <span key={step}>
                {i > 0 && <span aria-hidden="true"> → </span>}
                {i > 0 && <span className="sr-only">, then </span>}
                {i < 2 ? <strong>{step}</strong> : step}
              </span>
            ))}
            .
          </p>
          <div className="try-it__actions">
            <ExternalLink href={LIVE_DEMO_URL} className="button button--primary">
              {LIVE_DEMO.primaryCta}
            </ExternalLink>
            <ExternalLink href={SOURCE_CODE_URL} className="button button--secondary">
              {LIVE_DEMO.secondaryCta}
            </ExternalLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * The ResolveDesk by ProbeSyQ project page, in page order: hero, what it
 * demonstrates, the INC-1001 scenario, the lifecycle, screens, architecture,
 * responsible data use and the live demo.
 */
export default function ResolveDeskCaseStudy() {
  return (
    <>
      <Hero />
      <Demonstrates />
      <Scenario />
      <Workflow />
      <Screens />
      <Architecture />
      <DataUse />
      <LiveDemo />
    </>
  );
}
