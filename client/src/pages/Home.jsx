import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import Highlights from '../components/Highlights.jsx';
import Skills from '../components/Skills.jsx';
import Projects from '../components/Projects.jsx';
import Education from '../components/Education.jsx';
import Certifications from '../components/Certifications.jsx';
import LanguagesInterests from '../components/LanguagesInterests.jsx';
import Contact from '../components/Contact.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <Highlights />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Certifications />
      <LanguagesInterests />
      <Contact />
    </>
  );
}
