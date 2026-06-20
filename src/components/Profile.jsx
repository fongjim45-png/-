const stats = [
  { value: 'J1m-AIGC', label: 'Creator ID / 创作者 ID' },
  { value: '37127876972', label: 'Douyin ID / 抖音号' },
  { value: 'AI Visual', label: 'Focus / 创作方向' },
]

export default function Profile() {
  return (
    <section className="section profile-section" id="profile">
      <div className="container profile-grid">
        <div className="profile-portrait">
          <div className="portrait-frame">
            <span>J1m</span>
            <small>AIGC Portfolio</small>
          </div>
        </div>

        <div className="profile-copy">
          <p className="section-label">About / 关于</p>
          <h2 className="section-title">Visual designer turning ideas into video works.</h2>
          <p className="profile-bio">
            我是 J1m-AIGC，视觉设计师 / AI 设计师 / AIGC 创作者。专注用生成式影像、动态视觉和设计审美，把概念快速转化为适合发布与传播的视频作品。
          </p>
          <p className="profile-bio">
            I combine visual direction, AI workflows and short-form storytelling to build cinematic, polished and social-ready creative assets.
          </p>

          <div className="profile-stats">
            {stats.map((item) => (
              <div className="stat-item" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
