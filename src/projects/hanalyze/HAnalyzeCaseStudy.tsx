import ActionButtons from '../../components/ActionButtons';
import ExternalLink from '../../components/ExternalLink';
import Screenshot from '../../components/Screenshot';
import {
  ASK,
  ASK_URL,
  CLOSING,
  DEMONSTRATES,
  DOCUMENTATION_URL,
  GALLERY,
  HANALYZE,
  HERO_SHOT,
  HOW_IT_WORKS,
  LIVE_DEMO_URL,
  QUALITY,
  SCREENS,
  PIPELINE_URL,
  WORKSPACE_URL,
} from './hanalyze';
import askShot from './screenshots/ask.webp';
import bottlenecksShot from './screenshots/bottlenecks.webp';
import labShot from './screenshots/lab.webp';
import overviewShot from './screenshots/overview.webp';

const GALLERY_SRC: Record<(typeof GALLERY)[number]['key'], string> = {
  lab: labShot,
  bottlenecks: bottlenecksShot,
};

/**
 * A short list with a check mark beside each line. A line that starts with
 * "Label: " shows the label in bold.
 */
function CheckList({ items, label }: { items: ReadonlyArray<string>; label?: string }) {
  return (
    <ul role="list" className="rd-checks" aria-label={label}>
      {items.map((item) => {
        const [head, ...rest] = item.split(': ');
        return (
          <li key={item} className="rd-checks__item">
            <svg className="rd-checks__icon" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false">
              <path d="M4.5 10.5 8 14l7.5-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>
              {rest.length ? (
                <>
                  <strong className="ha-check__label">{head}:</strong> {rest.join(': ')}
                </>
              ) : (
                item
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** A downward arrow between two steps (decorative). */
function DownArrow() {
  return (
    <svg className="rd-flow__arrow" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
      <path d="M8 2v11M3.5 8.5 8 13l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The hero: what H-Analyze is, the two ways in, and the Executive Overview. */
function Hero() {
  return (
    <section className="try-it" aria-labelledby="hanalyze-title">
      <div className="container">
        <p className="eyebrow">{HANALYZE.eyebrow}</p>
        <h1 id="hanalyze-title" className="try-it__title">
          {HANALYZE.title}
        </h1>
        <p className="try-it__subtitle">{HANALYZE.subtitle}</p>
        <p className="try-it__lede">{HANALYZE.description}</p>
        <ActionButtons
          primary={{ label: HANALYZE.primaryCta, href: LIVE_DEMO_URL }}
          secondary={{ label: HANALYZE.secondaryCta, href: DOCUMENTATION_URL }}
        />
        <Screenshot src={overviewShot} width={HERO_SHOT.width} height={HERO_SHOT.height} alt={HERO_SHOT.alt} caption={HERO_SHOT.caption} />
      </div>
    </section>
  );
}

function Demonstrates() {
  return (
    <section className="case-section" aria-labelledby="ha-demonstrates-title">
      <div className="container case-section__grid">
        <h2 id="ha-demonstrates-title" className="case-section__title">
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

/** How it works: one numbered flow from source to Ask H-Analyze, then testing and the stack, once. */
function HowItWorks() {
  return (
    <section className="case-section" aria-labelledby="ha-how-title">
      <div className="container case-section__grid">
        <h2 id="ha-how-title" className="case-section__title">
          {HOW_IT_WORKS.heading}
        </h2>
        <div className="rd-incident">
          <p className="about__lead">{HOW_IT_WORKS.lead}</p>
          <ol className="phases rd-steps" aria-label="The H-Analyze pipeline, from source data to Ask H-Analyze">
            {HOW_IT_WORKS.steps.map((step, i) => (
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
          <p className="rd-arch__testing">{HOW_IT_WORKS.testing}</p>
          <p className="rd-arch__testing ha-workspace" data-testid="ha-workspace">
            <strong>{HOW_IT_WORKS.workspace.title}.</strong> {HOW_IT_WORKS.workspace.text}{' '}
            <ExternalLink href={WORKSPACE_URL} className="ha-text-link">
              {HOW_IT_WORKS.workspace.cta}
            </ExternalLink>
          </p>
          <p className="rd-tech">{HOW_IT_WORKS.tech}</p>
        </div>
      </div>
    </section>
  );
}

function Screens() {
  return (
    <section className="case-section" aria-labelledby="ha-screens-title">
      <div className="container">
        <div className="case-section__grid">
          <h2 id="ha-screens-title" className="case-section__title">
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

/** Data quality and responsible public-data use, as two groups. */
function Quality() {
  return (
    <section className="case-section" aria-labelledby="ha-quality-title">
      <div className="container case-section__grid">
        <h2 id="ha-quality-title" className="case-section__title">
          {QUALITY.heading}
        </h2>
        <div className="rd-arch">
          <p className="about__lead">{QUALITY.lead}</p>
          {QUALITY.groups.map((group) => (
            <div key={group.title} className="ha-group">
              <h3 className="ha-group__title">{group.title}</h3>
              <CheckList items={group.items} label={group.title} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** How a question becomes a grounded answer, then the answer itself. */
function Ask() {
  return (
    <section className="case-section" aria-labelledby="ha-ask-title">
      <div className="container">
        <div className="case-section__grid">
          <h2 id="ha-ask-title" className="case-section__title">
            {ASK.heading}
          </h2>
          <div className="rd-arch">
            <ol className="rd-flow" aria-label="How Ask H-Analyze answers, from question to grounded answer">
              {ASK.flow.map((step, i) => (
                <li key={step} className="rd-flow__step">
                  {i > 0 && <DownArrow />}
                  <span className="rd-flow__node">{step}</span>
                </li>
              ))}
            </ol>
            <p className="ha-ask__nosql">{ASK.noSql}</p>
            <p className="rd-arch__testing">{ASK.text}</p>
            <p className="ha-ask__link">
              <ExternalLink href={ASK_URL} className="ha-text-link">
                {ASK.cta}
              </ExternalLink>
            </p>
          </div>
        </div>
        <Screenshot
          className="try-it__shot ha-ask__shot"
          src={askShot}
          width={ASK.shot.width}
          height={ASK.shot.height}
          alt={ASK.shot.alt}
          caption={ASK.shot.caption}
          lazy
        />
      </div>
    </section>
  );
}

/** The closing call to action: the two ways in and the documentation. */
function Closing() {
  return (
    <section className="case-section rd-live ha-closing" aria-labelledby="ha-closing-title">
      <div className="container ha-closing__row">
        <h2 id="ha-closing-title" className="ha-closing__title">
          {CLOSING.heading}
        </h2>
        <ActionButtons
          primary={{ label: CLOSING.primaryCta, href: LIVE_DEMO_URL }}
          secondary={{ label: CLOSING.secondaryCta, href: DOCUMENTATION_URL }}
        />
        <p className="ha-docs">
          <ExternalLink href={PIPELINE_URL} className="ha-text-link">
            {CLOSING.pipelineCta}
          </ExternalLink>
        </p>
      </div>
    </section>
  );
}

/**
 * The H-Analyze by ProbeSyQ project page, in page order: hero, capabilities,
 * how it works, the analytics, data quality and responsible use, Ask
 * H-Analyze, and a closing call to action.
 */
export default function HAnalyzeCaseStudy() {
  return (
    <>
      <Hero />
      <Demonstrates />
      <HowItWorks />
      <Screens />
      <Quality />
      <Ask />
      <Closing />
    </>
  );
}
