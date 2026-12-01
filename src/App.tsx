import { useEffect } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import Header from 'components/Header/Header';
import Hero from 'components/Hero/Hero';
import Tools from 'components/Tools/Tools';
import Problems from 'components/Problems/Problems';
import Demos from 'components/Demos/Demos';
import Plans from 'components/Plans/Plans';
import Process from 'components/Process/Process';
import WebServices from 'components/WebServices/WebServices';
import Projects from 'components/Projects/Projects';
import About from 'components/About/About';
import Faq from 'components/Faq/Faq';
import Contact from 'components/Contact/Contact';
import Footer from 'components/Footer/Footer';

export default function App() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <Header />
        <main>
          <Hero />
          <Tools />
          <Problems />
          <Demos />
          <Plans />
          <Process />
          <WebServices />
          <Projects />
          <About />
          <Faq />
          <Contact />
        </main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  );
}
