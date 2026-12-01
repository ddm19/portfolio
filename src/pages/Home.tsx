import HomeHero from 'components/Hero/HomeHero';
import Services from 'components/Services/Services';
import Tools from 'components/Tools/Tools';
import Projects from 'components/Projects/Projects';
import About from 'components/About/About';
import Contact from 'components/Contact/Contact';

export default function Home() {
  return (
    <>
      <HomeHero />
      <Services />
      <Tools />
      <Projects />
      <About />
      <Contact />
    </>
  );
}
