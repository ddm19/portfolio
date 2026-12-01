import { AUTOMATION_PLANS } from 'config/site';
import Hero from 'components/Hero/Hero';
import HeroFlow from 'components/Hero/HeroFlow';
import Intro from 'components/Intro/Intro';
import Problems from 'components/Problems/Problems';
import UseCases from 'components/UseCases/UseCases';
import CrossLink from 'components/CrossLink/CrossLink';
import Demos from 'components/Demos/Demos';
import Plans from 'components/Plans/Plans';
import Process from 'components/Process/Process';
import Faq from 'components/Faq/Faq';
import Contact from 'components/Contact/Contact';

export default function Automation() {
  return (
    <>
      <Hero namespace="hero" plans={AUTOMATION_PLANS} visual={<HeroFlow />} />
      <Intro namespace="hero" />
      <Problems />
      <Demos />
      <UseCases variant="automation" />
      <Plans />
      <Process variant="automation" />
      <Faq variant="automation" />
      <CrossLink to="web" />
      <Contact defaultInterest="automation" />
    </>
  );
}
