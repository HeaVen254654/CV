import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

export default function Hero({ t }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="home-section">
      <img src="assets/hero_bg.webp" alt="" className="home-bg-img" aria-hidden="true" />
      <div className="home-gradient-overlay" aria-hidden="true" />

      <div className="site-wrap home-container">
        <motion.div
          className="home-content"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hero-meta-row">
            <span className="hero-tag">{t.hero.tag}</span>
            <span className="hero-exp-badge">
              <span className="exp-dot" aria-hidden="true" />
              <span>{t.hero.exp}</span>
            </span>
          </div>

          <h1 className="hero-title">
            <span className="line-1">{t.hero.line1}</span>
            <span className="line-2">{t.hero.line2}</span>
          </h1>

          <p className="hero-desc">{t.hero.desc}</p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => scrollTo('projects')}
            >
              <span>{t.hero.viewProjects}</span>
              <ArrowRight size={18} className="btn-arrow-icon" />
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => scrollTo('about')}
            >
              {t.hero.aboutMe}
            </button>
          </div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        className="scroll-cue"
        aria-label="Scroll to projects"
        onClick={() => scrollTo('projects')}
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown size={22} />
      </motion.button>
    </section>
  );
}
