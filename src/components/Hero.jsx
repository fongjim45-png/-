import { FiPlay } from 'react-icons/fi'
import ShinyText from './ShinyText'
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
      <div className="hero-opening-curtain">
        <span className="curtain-panel curtain-panel-left" />
        <span className="curtain-panel curtain-panel-right" />
        <span className="curtain-line" />
      </div>

      <div className="hero-content hero-overlay-content">
        <div className="hero-glass-panel">
          <h1 className="hero-title">
            <span className="hero-title-main hero-reveal-mask">
              <span className="hero-reveal">
                <ShinyText
                  text="J1m-AIGC"
                  color="#ff2a1f"
                  shineColor="#ffffff"
                  speed={2.8}
                  spread={112}
                  yoyo
                />
              </span>
            </span>
            <span className="hero-title-sub hero-reveal-mask">
              <span className="hero-reveal">
                <ShinyText
                  text="From idea to visual impact"
                  color="rgba(255, 255, 255, 0.62)"
                  shineColor="#ffffff"
                  speed={3.1}
                  spread={118}
                  delay={0.2}
                />
              </span>
            </span>
          </h1>
          <div className="hero-actions">
            <button className="btn-primary hero-action-item" type="button" onClick={() => scrollTo('projects')}>
              <FiPlay size={16} />
              <ShinyText text="View Works / 查看作品" color="#ffffff" shineColor="#ffe9e6" speed={2.2} spread={120} />
            </button>
            <button className="btn-secondary hero-action-item" type="button" onClick={() => scrollTo('contact')}>
              <ShinyText text="Book a Project / 项目合作" color="#ffffff" shineColor="#ffb7b1" speed={2.4} spread={120} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
