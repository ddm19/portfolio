import { WEB_PLANS } from 'config/site';
import Hero from 'components/Hero/Hero';
import WebHeroVisual from 'components/Hero/WebHeroVisual';
import Includes from 'components/Includes/Includes';
import WebServices from 'components/WebServices/WebServices';
import Process from 'components/Process/Process';
import Projects from 'components/Projects/Projects';
import Faq from 'components/Faq/Faq';
import Contact from 'components/Contact/Contact';

export default function WebDevelopment() {
  return (
    <>
      <Hero namespace="webHero" plans={WEB_PLANS} visual={<WebHeroVisual />} />
      <Includes />
      <WebServices />
      <Process variant="web" />
      <Projects />
      <Faq variant="web" />
      <Contact defaultInterest="web" />
    </>
  );
}
