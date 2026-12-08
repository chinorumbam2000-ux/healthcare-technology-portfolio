import PageShell from '../components/PageShell';
import ResolveDeskCaseStudy from '../projects/resolvedesk/ResolveDeskCaseStudy';
import { SECTION_NAV } from '../projects/resolvedesk/resolvedesk';

/** resolvedesk/: the ResolveDesk by ProbeSyQ project page. */
export default function ResolveDeskPage() {
  return (
    <PageShell page="resolvedesk" sections={SECTION_NAV}>
      <ResolveDeskCaseStudy />
    </PageShell>
  );
}
