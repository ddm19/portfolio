import { WEB_PLANS } from 'config/site';
import Hero from 'components/Hero/Hero';
import WebHeroVisual from 'components/Hero/WebHeroVisual';
import Intro from 'components/Intro/Intro';
import Includes from 'components/Includes/Includes';
import UseCases from 'components/UseCases/UseCases';
import CrossLink from 'components/CrossLink/CrossLink';
import WebServices from 'components/WebServices/WebServices';
import Process from 'components/Process/Process';
import Projects from 'components/Projects/Projects';
import Faq from 'components/Faq/Faq';
import Contact from 'components/Contact/Contact';

export default function WebDevelopment() {
  return (
    <>
      <Hero namespace="webHero" plans={WEB_PLANS} visual={<WebHeroVisual />} />
      <Intro namespace="webHero" />
      <Includes />
      <UseCases variant="web" />
      <WebServices />
      <Process variant="web" />
      <Projects />
      <Faq variant="web" />
      <CrossLink to="automation" />
      <Contact defaultInterest="web" />
    </>
  );
}
