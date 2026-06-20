import { FiArrowDown, FiPlay } from 'react-icons/fi'
import heroBg from '/hero-bg.png'
import heroVideo from '/hero-video.mp4'

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero-section hero-video-stage" id="hero">
      <video
        className="hero-background-video"
        src={heroVideo}
        poster={heroBg}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="AIGC full-screen background video"
      />
      <div className="hero-video-tint" />
      <div className="hero-video-noise" />

      <div className="hero-content hero-overlay-content">
        <div className="hero-glass-panel">
          <p className="hero-eyebrow">Visual Designer 视觉设计师 / AI Designer / AIGC Creator</p>
          <h1 className="hero-title">
            J1m-AIGC
            <span>From idea to visual impact</span>
          </h1>
          <div className="hero-actions">
            <button className="btn-primary" type="button" onClick={() => scrollTo('projects')}>
              <FiPlay size={16} />
              View Works / 查看作品
            </button>
            <button className="btn-secondary" type="button" onClick={() => scrollTo('contact')}>
              Book a Project / 项目合作
            </button>
          </div>
        </div>
      </div>

      <button className="hero-scroll" type="button" onClick={() => scrollTo('profile')} aria-label="滚动到账号介绍">
        <span />
        <FiArrowDown size={14} />
      </button>
    </section>
  )
}
