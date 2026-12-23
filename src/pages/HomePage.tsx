import PageShell from '../components/PageShell';
import ProjectCard from '../components/ProjectCard';
import { HOME, PROJECTS_INTRO, PROJECT_CARDS } from '../home/home';
import { HERO_SHOT as HANALYZE_SHOT } from '../projects/hanalyze/hanalyze';
import hAnalyzeShot from '../projects/hanalyze/screenshots/overview.webp';
import { HERO_SHOT } from '../projects/resolvedesk/resolvedesk';
import resolveDeskShot from '../projects/resolvedesk/screenshots/04-ticket-detail-ehr-lis.png';
import { DASHBOARD_SHOT } from '../projects/signal/signal';
import signalShot from '../projects/signal/signal-dashboard.webp';
import { OWNER_NAME } from '../site';

const CARD_IMAGES = {
  signal: { src: signalShot, width: DASHBOARD_SHOT.width, height: DASHBOARD_SHOT.height },
  resolvedesk: { src: resolveDeskShot, width: HERO_SHOT.width, height: HERO_SHOT.height },
  'h-analyze': { src: hAnalyzeShot, width: HANALYZE_SHOT.width, height: HANALYZE_SHOT.height },
} as const;

/** The portfolio homepage: an introduction, then the three featured projects. */
export default function HomePage() {
  return (
    <PageShell page="home">
      <section className="try-it home-hero" aria-labelledby="home-title">
        <div className="container">
          <p className="eyebrow">{HOME.eyebrow}</p>
          <h1 id="home-title" className="try-it__title">
            {OWNER_NAME}
          </h1>
          <p className="try-it__lede">{HOME.lede}</p>

          <div className="home-hero__lists">
            <div>
              <h2 id="home-focus-title" className="about__subhead">
                {HOME.focus.heading}
              </h2>
              <ul role="list" className="roles" aria-labelledby="home-focus-title">
                {HOME.focus.items.map((item) => (
                  <li key={item} className="roles__item">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 id="home-roles-title" className="about__subhead">
                {HOME.roles.heading}
              </h2>
              <ul role="list" className="roles" aria-labelledby="home-roles-title">
                {HOME.roles.items.map((role) => (
                  <li key={role} className="roles__item">
                    {role}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="case-section projects" aria-labelledby="projects-title">
        <div className="container">
          <h2 id="projects-title" className="case-section__title">
            {PROJECTS_INTRO.heading}
          </h2>
          <p className="projects__intro">{PROJECTS_INTRO.text}</p>
          <div className="projects__grid">
            {PROJECT_CARDS.map((project) => (
              <ProjectCard key={project.page} project={project} image={CARD_IMAGES[project.page]} />
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
