import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import { PROJECTS, FILTER_OPTIONS } from '../data/projects';

export default function ProjectsSection({ lang, t, onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeFilter));

  return (
    <section id="projects" className="section-block projects-section">
      <div className="site-wrap">
        <motion.div
          className="projects-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <h2 className="page-title">{t.projects.title}</h2>
          <p className="page-subtitle">{t.projects.subtitle}</p>
        </motion.div>

        <div className="filters-row" role="tablist" aria-label="Project filters">
          {FILTER_OPTIONS.map((opt) => {
            const label = opt.labelKey ? t.projects[opt.labelKey] : opt.label;
            const isActive = activeFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-btn ${isActive ? 'active' : ''}`}
                onClick={() => setActiveFilter(opt.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="filterPillBg"
                    className="filter-pill-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="filter-btn-label">{label}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              const localized = project[lang] || project.en;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.24) }}
                  whileHover={{ y: -5 }}
                  className="project-card"
                  onClick={() => onSelectProject(project)}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                >
                  <div className="card-img-layer">
                    <img src={project.cover} alt={project.title} loading="lazy" />
                  </div>

                  {project.video && (
                    <span className="card-video-badge" aria-hidden="true">
                      <Play size={12} fill="currentColor" />
                      <span>HD</span>
                    </span>
                  )}

                  <div className="card-bottom-bar">
                    <div className="card-info">
                      <h3 className="card-title">{project.title}</h3>
                      <p className="card-category">{localized.category}</p>
                    </div>
                    <div className="card-arrow" aria-hidden="true">
                      <ArrowUpRight size={20} />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
