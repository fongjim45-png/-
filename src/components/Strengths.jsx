import { FiCpu, FiEye, FiLayers, FiZap } from 'react-icons/fi'
import LanyardCard from './LanyardCard'
import ShinyText from './ShinyText'

const strengths = [
  {
    icon: <FiEye size={22} />,
    title: '审美判断',
    label: 'Aesthetic Direction',
    desc: 'Composition, color and texture control. 视觉审美、构图、色彩和质感判断。',
  },
  {
    icon: <FiCpu size={22} />,
    title: '工具链',
    label: 'AI Workflow',
    desc: 'MJ, SD, ComfyUI, Runway and editing pipeline. 多工具整合与稳定创作流程。',
  },
  {
    icon: <FiLayers size={22} />,
    title: '视频叙事',
    label: 'Video Storytelling',
    desc: 'Pacing, shot mood and publishing context. 短视频节奏、镜头氛围与发布场景。',
  },
  {
    icon: <FiZap size={22} />,
    title: '快速交付',
    label: 'Fast Delivery',
    desc: 'Explore directions quickly and finish publishable assets. 快速探索方案并推进到可交付成片。',
  },
]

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

export default function Strengths() {
  return (
    <section className="section strengths-section" id="strengths">
      <div className="container strengths-container">
        <div className="section-heading center">
          <p className="section-label section-label-large">
            <ShinyText text="Included / 能力" {...titleShine} />
          </p>
        </div>

        <div className="strengths-grid lanyard-grid">
          {strengths.map((item, index) => (
            <LanyardCard item={item} index={index} key={item.title} />
          ))}
        </div>
      </div>
    </section>
  )
}
