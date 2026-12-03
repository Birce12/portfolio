import About from '../components/About';
import Contact from '../components/Contact';
import Education from '../components/Education';
import Experience from '../components/Experience';
import Hero from '../components/Hero';
import ProjectGrid from '../components/ProjectGrid';
import Section from '../components/Section';
import Skills from '../components/Skills';
import { usePageMeta } from '../components/usePageMeta';
import { useLang } from '../i18n';

export default function Home() {
  const { t } = useLang();
  usePageMeta(t('meta.homeTitle'), t('meta.homeDescription'));

  return (
    <>
      <Hero />
      <div className="wrap grid items-start gap-6 py-10 xl:grid-cols-[1fr_2fr]">
        <Section id="skills" title={t('sections.skills')} className="panel">
          <Skills />
        </Section>
        <Section id="projects" title={t('sections.projects')} className="panel">
          <ProjectGrid />
        </Section>
      </div>
      <About />
      <Experience />
      <Education />
      <Contact />
    </>
  );
}
