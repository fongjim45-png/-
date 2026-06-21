import BorderGlow from './BorderGlow'
import ShinyText from './ShinyText'
import './LanyardCard.css'

const glowProps = {
  edgeSensitivity: 24,
  glowColor: '6 100 62',
  backgroundColor: 'rgba(18, 18, 21, 0.9)',
  borderRadius: 18,
  glowRadius: 28,
  glowIntensity: 0.9,
  coneSpread: 24,
  colors: ['#ff2a1f', '#f472b6', '#38bdf8'],
  fillOpacity: 0.26,
}

export default function LanyardCard({ item, index }) {
  const number = String(index + 1).padStart(2, '0')

  return (
    <article className="lanyard-card" style={{ '--lanyard-delay': `${index * 85}ms` }}>
      <div className="lanyard-cord" />
      <div className="lanyard-clip">
        <span />
      </div>
      <BorderGlow className="lanyard-glow-card" {...glowProps} animated={index === 0}>
        <div className="lanyard-badge">
          <div className="lanyard-badge-top">
            <div className="strength-icon">{item.icon}</div>
            <span>{number}</span>
          </div>
          <p className="lanyard-label">
            <ShinyText text={item.label} color="#c8cbd1" shineColor="#ffffff" speed={2.8} spread={120} />
          </p>
          <h3>
            <ShinyText text={item.title} color="#ffffff" shineColor="#ffd7d3" speed={2.7} spread={118} yoyo />
          </h3>
          <p>{item.desc}</p>
        </div>
      </BorderGlow>
    </article>
  )
}
