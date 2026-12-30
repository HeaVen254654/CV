import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { TOOLS_MAP } from '../data/projects';

function formatTime(secs) {
  if (!secs || Number.isNaN(secs)) return '0:00';
  const m = Math.floor(secs / 60);
  const s = String(Math.floor(secs % 60)).padStart(2, '0');
  return `${m}:${s}`;
}

export default function ProjectModal({ project, lang, t, onClose }) {
  const localized = project ? project[lang] || project.en : null;
  const hasVideo = Boolean(project?.video);
  const shots = project?.shots || [];

  const [mode, setMode] = useState(hasVideo ? 'video' : 'photo');
  const [shotIdx, setShotIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [curTime, setCurTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [aspectRatio, setAspectRatio] = useState(project?.ratio || '16 / 9');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const videoRef = useRef(null);
  const playerCardRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    setMode(project.video ? 'video' : 'photo');
    setShotIdx(0);
    setIsPlaying(false);
    setCurTime(0);
    setDuration(0);
    setAspectRatio(project.ratio || '16 / 9');
    setLightboxOpen(false);
  }, [project]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (!project) return;
      if (e.key === 'Escape') {
        if (lightboxOpen) setLightboxOpen(false);
        else onClose();
      } else if (e.key === 'ArrowLeft' && shots.length > 0 && (mode === 'photo' || lightboxOpen)) {
        setShotIdx((i) => (i - 1 + shots.length) % shots.length);
      } else if (e.key === 'ArrowRight' && shots.length > 0 && (mode === 'photo' || lightboxOpen)) {
        setShotIdx((i) => (i + 1) % shots.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, lightboxOpen, mode, shots.length, onClose]);

  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  if (!project || !localized) return null;

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
    } else {
      v.pause();
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const selectVideoMode = () => {
    setMode('video');
    const v = videoRef.current;
    if (v && v.videoWidth && v.videoHeight) {
      setAspectRatio(`${v.videoWidth} / ${v.videoHeight}`);
    } else {
      setAspectRatio(project.ratio || '16 / 9');
    }
  };

  const selectShot = (idx) => {
    const v = videoRef.current;
    if (v && !v.paused) v.pause();
    setMode('photo');
    setShotIdx(idx);
    setAspectRatio(project.video ? '16 / 9' : project.ratio || '4 / 3');
  };

  const handleFullscreen = () => {
    if (mode === 'photo') {
      setLightboxOpen(true);
      return;
    }
    const card = playerCardRef.current;
    if (!card) return;
    if (!document.fullscreenElement) {
      card.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const currentPhotoSrc = shots[shotIdx]?.full || project.poster;
  const showThumbs = (hasVideo && shots.length > 0) || (!hasVideo && shots.length > 1);

  return (
    <AnimatePresence>
      <motion.div
        className="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="modal-shell"
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 18 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Close project"
            onClick={onClose}
          >
            <X size={20} />
          </button>

          <div className="detail-grid">
            <div className="detail-info-col">
              <h2 className="detail-title">{project.title}</h2>
              <p className="detail-subtitle">{localized.category}</p>
              <p className="detail-desc">{localized.desc}</p>

              <div className="meta-list">
                <div className="meta-row">
                  <span className="meta-label">{t.projects.tools}</span>
                  <div className="meta-value tools-group">
                    {project.tools.map((key) => {
                      const tool = TOOLS_MAP[key];
                      if (!tool) return null;
                      return (
                        <span key={key} className="tool-item">
                          <img src={tool.icon} alt={tool.name} className="tool-item-icon" />
                          <span>{tool.name}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div className="meta-row">
                  <span className="meta-label">{t.projects.role}</span>
                  <span className="meta-value">{localized.role}</span>
                </div>

                <div className="meta-row">
                  <span className="meta-label">{t.projects.duration}</span>
                  <span className="meta-value">{localized.duration}</span>
                </div>
              </div>
            </div>

            <div className="detail-media-col">
              <div className="video-player-card" ref={playerCardRef}>
                <div
                  className={`player-screen ${mode === 'photo' ? 'clickable' : ''}`}
                  style={{ aspectRatio }}
                  onClick={mode === 'photo' ? () => setLightboxOpen(true) : undefined}
                >
                  {hasVideo && (
                    <video
                      ref={videoRef}
                      src={project.video}
                      poster={project.poster}
                      playsInline
                      preload="metadata"
                      style={{ display: mode === 'video' ? 'block' : 'none' }}
                      onLoadedMetadata={(e) => {
                        const v = e.currentTarget;
                        setDuration(v.duration || 0);
                        if (v.videoWidth && v.videoHeight) {
                          setAspectRatio(`${v.videoWidth} / ${v.videoHeight}`);
                        }
                      }}
                      onTimeUpdate={(e) => setCurTime(e.currentTarget.currentTime)}
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                    />
                  )}

                  {mode === 'photo' && (
                    <img
                      src={currentPhotoSrc}
                      alt={`${project.title} ${shotIdx + 1}`}
                      className="player-photo-view"
                    />
                  )}

                  {mode === 'video' && !isPlaying && (
                    <button
                      type="button"
                      className="center-play-btn"
                      aria-label="Play video"
                      onClick={togglePlay}
                    >
                      <Play size={24} fill="white" />
                    </button>
                  )}
                </div>

                <div className="player-controls-bar">
                  {mode === 'video' ? (
                    <>
                      <button
                        type="button"
                        className="ctrl-btn"
                        aria-label="Play/Pause"
                        onClick={togglePlay}
                      >
                        {isPlaying ? <Pause size={16} fill="white" /> : <Play size={16} fill="white" />}
                      </button>

                      <span className="player-timer">
                        {formatTime(curTime)} / {formatTime(duration)}
                      </span>

                      <div
                        className="progress-bar-wrap"
                        onClick={(e) => {
                          const v = videoRef.current;
                          if (!v || !duration) return;
                          const rect = e.currentTarget.getBoundingClientRect();
                          const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                          v.currentTime = pct * duration;
                        }}
                      >
                        <div className="progress-track">
                          <div
                            className="progress-fill"
                            style={{ width: duration ? `${(curTime / duration) * 100}%` : '0%' }}
                          />
                        </div>
                      </div>

                      <button
                        type="button"
                        className="ctrl-btn"
                        aria-label="Mute/Unmute"
                        onClick={toggleMute}
                      >
                        {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        className="ctrl-btn"
                        aria-label="Previous"
                        onClick={() => setShotIdx((i) => (i - 1 + shots.length) % shots.length)}
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        className="ctrl-btn"
                        aria-label="Next"
                        onClick={() => setShotIdx((i) => (i + 1) % shots.length)}
                      >
                        <ChevronRight size={18} />
                      </button>
                      <span className="player-timer">
                        {shotIdx + 1} / {shots.length} {t.projects.shots}
                      </span>
                      <div className="progress-bar-wrap">
                        <div className="progress-track">
                          <div
                            className="progress-fill"
                            style={{ width: `${((shotIdx + 1) / shots.length) * 100}%` }}
                          />
                        </div>
                      </div>
                    </>
                  )}

                  <div className="badge-4k">4K</div>

                  <button
                    type="button"
                    className="ctrl-btn"
                    aria-label="Fullscreen"
                    onClick={handleFullscreen}
                  >
                    <Maximize2 size={17} />
                  </button>
                </div>
              </div>

              {showThumbs && (
                <div
                  className="thumbnails-row"
                  style={{
                    gridTemplateColumns:
                      hasVideo && shots.length === 5
                        ? 'repeat(3, 1fr)'
                        : shots.length === 9
                        ? 'repeat(3, 1fr)'
                        : 'repeat(4, 1fr)',
                    gap: '10px',
                  }}
                >
                  {hasVideo && (
                    <button
                      type="button"
                      className={`thumb-item ${mode === 'video' ? 'active' : ''}`}
                      onClick={selectVideoMode}
                      aria-label="Play Video"
                    >
                      <img src={project.poster} alt={`${project.title} video`} />
                      <span className="thumb-play-badge" aria-hidden="true">
                        <Play size={18} fill="white" />
                      </span>
                    </button>
                  )}
                  {shots.map((s, idx) => (
                    <button
                      key={s.full}
                      type="button"
                      className={`thumb-item ${!hasVideo ? 'ratio-4-3' : ''} ${
                        mode === 'photo' && shotIdx === idx ? 'active' : ''
                      }`}
                      onClick={() => selectShot(idx)}
                      aria-label={`Shot ${idx + 1}`}
                    >
                      <img src={s.thumb} alt={`${project.title} ${idx + 1}`} />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {lightboxOpen && shots.length > 0 && (
          <div className="lightbox-modal active" onClick={() => setLightboxOpen(false)}>
            <button
              type="button"
              className="lightbox-close-btn"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close"
            >
              <X size={20} />
            </button>
            <button
              type="button"
              className="lightbox-nav-btn lightbox-prev-btn"
              onClick={(e) => {
                e.stopPropagation();
                setShotIdx((i) => (i - 1 + shots.length) % shots.length);
              }}
              aria-label="Previous"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              type="button"
              className="lightbox-nav-btn lightbox-next-btn"
              onClick={(e) => {
                e.stopPropagation();
                setShotIdx((i) => (i + 1) % shots.length);
              }}
              aria-label="Next"
            >
              <ChevronRight size={24} />
            </button>
            <div className="lightbox-img-wrap" onClick={(e) => e.stopPropagation()}>
              <img src={currentPhotoSrc} alt="Fullscreen" className="lightbox-img" />
            </div>
            <div className="lightbox-counter">
              {shotIdx + 1} / {shots.length}
            </div>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
