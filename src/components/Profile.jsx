import BorderGlow from './BorderGlow'
import ShinyText from './ShinyText'
import profileAvatar from '/profile-avatar.jpg'

const stats = [
  { value: 'J1m-AIGC', label: 'Creator ID / 创作者 ID' },
  { value: '37127876972', label: 'Douyin ID / 抖音号' },
  { value: 'AI Visual', label: 'Focus / 创作方向' },
]

const glowProps = {
  edgeSensitivity: 28,
  glowColor: '4 100 62',
  backgroundColor: 'rgba(14, 12, 16, 0.72)',
  glowRadius: 34,
  glowIntensity: 1.1,
  coneSpread: 24,
  colors: ['#ff2a1f', '#f472b6', '#38bdf8'],
  fillOpacity: 0.32,
}

const titleShine = {
  color: '#b5b5b5',
  shineColor: '#ffffff',
  speed: 2,
  delay: 0,
  spread: 120,
  direction: 'left',
  yoyo: true,
  pauseOnHover: false,
}

export default function Profile() {
  return (
    <section className="section profile-section" id="profile">
      <div className="container profile-container">
        <BorderGlow
          className="profile-glow-card"
          {...glowProps}
          borderRadius={18}
          glowRadius={42}
          glowIntensity={1.2}
          animated
          fillOpacity={0.38}
        >
          <div className="profile-grid">
            <div className="profile-portrait">
              <BorderGlow className="portrait-glow-card" {...glowProps} borderRadius={10}>
                <div className="portrait-frame">
                  <img src={profileAvatar} alt="J1m-AIGC avatar" />
                  <small>AIGC Portfolio</small>
                </div>
              </BorderGlow>
            </div>

            <div className="profile-copy">
              <p className="section-label section-label-large">
                <ShinyText text="About / 关于" {...titleShine} />
              </p>
              <p className="profile-bio">
                我是 J1m-AIGC，视觉设计师 / AI 设计师 / AIGC 创作者。专注用生成式影像、动态视觉和设计审美，把概念快速转化为适合发布与传播的视频作品。
              </p>
              <p className="profile-bio">
                I combine visual direction, AI workflows and short-form storytelling to build cinematic, polished and social-ready creative assets.
              </p>

              <div className="profile-stats">
                {stats.map((item) => (
                  <BorderGlow className="stat-glow-card" key={item.label} {...glowProps} borderRadius={10} glowRadius={26}>
                    <div className="stat-item">
                      <strong>{item.value}</strong>
                      <span>{item.label}</span>
                    </div>
                  </BorderGlow>
                ))}
              </div>
            </div>
          </div>
        </BorderGlow>
      </div>
    </section>
  )
}
