import VideoIntro from '@/components/VideoIntro/VideoIntro';

import About from '@/components/About/About';
import Skills from '@/components/Skills/Skills';
import Projects from '@/components/Projects/Projects';
import Timeline from '@/components/Timeline/Timeline';
import Certifications from '@/components/Certifications/Certifications';
import Contact from '@/components/Contact/Contact';
import Footer from '@/components/Footer/Footer';
import GlobalParticles from '@/components/GlobalParticles/GlobalParticles';
import MouseGlow from '@/components/MouseGlow/MouseGlow'; 

export const metadata = {
  title: 'Ganesh K | Full Stack Developer',
  description:
    'Portfolio of Ganesh K - MCA Student, Full Stack Developer, and AI Enthusiast.',
};

export default function Home() {
  return (
    <main>

      {/* Hero Section */}
      <VideoIntro
        videoSrc="/videos/hero.mp4"
        firstName="Ganesh"
        lastName="K"
        tagline="MCA Student • Full Stack Developer • AI Enthusiast"
        subtitle={
          <>
            Building <em>intelligent digital experiences</em>
            <br />
            using modern web technologies and AI-powered solutions.
          </>
        }
        stats={[
          {
            num: '10+',
            label: 'Projects',
          },
          {
            num: '15+',
            label: 'Technologies',
          },
          {
            num: '2+',
            label: 'Years',
          },
        ]}
      />

      {/* About */}
      <About />

      {/* Skills */}
      <Skills />

      {/* Projects */}
      <Projects />

      {/* Timeline */}
      <Timeline />

      {/* Certifications */}
      <Certifications />

      {/* Contact */}
      <Contact />

      {/* Footer */}
      <Footer />
      <GlobalParticles />
      <MouseGlow />
    </main>
  );
}