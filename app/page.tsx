import Layout from './components/Layout';
import HeroClientWrapper from './components/HeroClient';
import About from './components/About';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Skills from './components/Skills';
import Projects from './components/Projects';
import GithubStats from './components/GithubStats';
import Resume from './components/Resume';
import AppointmentSection from './components/appointments/AppointmentSection';
import FAQ from './components/FAQ';
import Contact from './components/Contact';

export default function Home() {
  return (
    <Layout>
      <HeroClientWrapper />
      <About />
      <Experience />
      <Certifications />
      <Skills />
      <Projects />
      <GithubStats />
      <Resume />
      <AppointmentSection />
      <FAQ />
      <Contact />
    </Layout>
  );
}
