import { FiCpu, FiEye, FiLayers, FiZap } from 'react-icons/fi'

const strengths = [
  {
    icon: <FiEye size={22} />,
    title: 'Aesthetic Direction / 审美判断',
    desc: 'Composition, color and texture control. 视觉审美、构图、色彩和质感判断。',
  },
  {
    icon: <FiCpu size={22} />,
    title: 'AI Workflow / 工具链',
    desc: 'MJ, SD, ComfyUI, Runway and editing pipeline. 多工具整合与稳定创作流程。',
  },
  {
    icon: <FiLayers size={22} />,
    title: 'Video Storytelling / 视频叙事',
    desc: 'Pacing, shot mood and publishing context. 短视频节奏、镜头氛围与发布场景。',
  },
  {
    icon: <FiZap size={22} />,
    title: 'Fast Delivery / 快速交付',
    desc: 'Explore directions quickly and finish publishable assets. 快速探索方案并推进到可交付成片。',
  },
]

export default function Strengths() {
  return (
    <section className="section strengths-section" id="strengths">
      <div className="container strengths-container">
        <div className="section-heading center">
          <p className="section-label">Capabilities / 能力模块</p>
          <h2 className="section-title">What's Included</h2>
          <p className="section-desc">
            用设计经验判断方向，用 AI 工具提升效率，用内容意识完成传播。
          </p>
        </div>

        <div className="strengths-grid">
          {strengths.map((item) => (
            <article className="strength-card" key={item.title}>
              <div className="strength-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
