import PageShell from '../components/PageShell';
import HAnalyzeCaseStudy from '../projects/hanalyze/HAnalyzeCaseStudy';
import { SECTION_NAV } from '../projects/hanalyze/hanalyze';

/** h-analyze/: the H-Analyze by ProbeSyQ project page. */
export default function HAnalyzePage() {
  return (
    <PageShell page="h-analyze" sections={SECTION_NAV}>
      <HAnalyzeCaseStudy />
    </PageShell>
  );
}
