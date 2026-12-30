import { useState, useEffect } from 'react';
import { TRANSLATIONS } from './data/i18n';
import WebGLBackdrop from './components/WebGLBackdrop';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import ProjectModal from './components/ProjectModal';

export default function App() {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('siteLang');
    return saved === 'ua' ? 'ua' : 'en';
  });
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  useEffect(() => {
    localStorage.setItem('siteLang', lang);
    document.documentElement.lang = lang === 'ua' ? 'uk' : 'en';
  }, [lang]);

  useEffect(() => {
    const ids = ['home', 'projects', 'about', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app-shell">
      <WebGLBackdrop />
      <Navbar lang={lang} setLang={setLang} t={t} activeSection={activeSection} />

      <main className="app-main">
        <Hero t={t} />
        <ProjectsSection lang={lang} t={t} onSelectProject={setSelectedProject} />
        <AboutSection t={t} />
        <ContactSection t={t} />
      </main>

      <footer className="site-footer">
        <div className="site-wrap">{t.footer.text}</div>
      </footer>

      <ProjectModal
        project={selectedProject}
        lang={lang}
        t={t}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
