import PageShell from '../components/PageShell';
import SignalCaseStudy from '../projects/signal/SignalCaseStudy';
import { SECTION_NAV } from '../projects/signal/signal';

/** signal/: the Signal by ProbeSyQ capstone case study. */
export default function SignalPage() {
  return (
    <PageShell page="signal" sections={SECTION_NAV}>
      <SignalCaseStudy />
    </PageShell>
  );
}
