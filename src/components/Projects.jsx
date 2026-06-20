const projects = [
  { title: 'AI 电影感短片', tag: 'Video / 视频', note: 'Generative visual storytelling. 生成式影像叙事。', featured: true },
  { title: '东方未来视觉', tag: 'Concept / 概念', note: 'World-building and mood design. 概念画面与世界观设计。' },
  { title: '角色海报系列', tag: 'Poster / 海报', note: 'Character, cover and social visuals. 人物设定与社媒封面。' },
  { title: '动态视觉实验', tag: 'Motion / 动态', note: 'Rhythm-driven visual tests. 音乐与节奏可视化。' },
]

export default function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container projects-container">
        <div className="section-heading split">
          <div>
            <p className="section-label">Selected Works / 精选作品</p>
            <h2 className="section-title">AI Video & Visual Experiments</h2>
          </div>
          <p className="section-desc">
            A curated preview of AI video and visual experiments. 后续可替换为真实抖音截图、视频封面或作品原图。
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className={`project-card${project.featured ? ' featured' : ''}`} key={project.title}>
              <div className={`project-visual visual-${index + 1}`}>
                <span>{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="project-body">
                <span className="project-tag">{project.tag}</span>
                <h3>{project.title}</h3>
                <p>{project.note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
