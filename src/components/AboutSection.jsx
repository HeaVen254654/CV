import { motion } from 'framer-motion';
import { Download } from 'lucide-react';

const SKILLS = [
  { name: 'Unreal Engine', icon: 'assets/icon_unreal.svg' },
  { name: 'Cinema 4D', icon: 'assets/icon_c4d.svg' },
  { name: 'Blender', icon: 'assets/icon_blender.svg' },
  { name: 'After Effects', icon: 'assets/icon_ae.svg' },
];

export default function AboutSection({ t }) {
  return (
    <section id="about" className="section-block about-section">
      <div className="site-wrap">
        <motion.div
          className="about-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="about-grid about-grid-no-photo">
            <div className="about-content">
              <h2 className="page-title">{t.about.title}</h2>
              <p className="page-subtitle about-subtitle">{t.about.subtitle}</p>

              <div className="about-bio">
                {t.about.bio.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="about-actions">
                <a
                  href={t.about.resumeHref}
                  download={t.about.resumeDownload}
                  className="btn btn-primary about-resume-btn"
                >
                  <Download size={18} style={{ marginRight: '10px' }} />
                  <span>{t.about.resumeText}</span>
                </a>
              </div>
            </div>

            <div className="about-skills-col">
              <h3 className="section-label">{t.about.skillsLabel}</h3>
              <div className="skills-cards-row skills-grid-2x2">
                {SKILLS.map((skill) => (
                  <motion.div
                    key={skill.name}
                    className="skill-card"
                    whileHover={{ y: -4, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  >
                    <div className="skill-icon">
                      <img src={skill.icon} alt={skill.name} />
                    </div>
                    <h4 className="skill-name">{skill.name}</h4>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
