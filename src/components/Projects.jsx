import BorderGlow from './BorderGlow'
import ShinyText from './ShinyText'
import TiltedCard from './TiltedCard'

const projects = [
  {
    title: '仿真人风格',
    tag: 'Style 01 / 仿真人',
    colors: ['#332828', '#6b2427', '#17171b'],
    featured: true,
  },
  {
    title: '金源风格',
    tag: 'Style 02 / 金源',
    colors: ['#c92722', '#621918', '#09090b'],
  },
  {
    title: '动漫风格',
    tag: 'Style 03 / 动漫',
    colors: ['#d62b25', '#521719', '#0b0b0f'],
  },
  {
    title: '2D风格',
    tag: 'Style 04 / 2D',
    colors: ['#8f1d21', '#23151e', '#08090d'],
    featured: true,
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

const cardGlowProps = {
  edgeSensitivity: 24,
  glowColor: '6 100 62',
  backgroundColor: 'rgba(15, 15, 18, 0.86)',
  borderRadius: 14,
  glowRadius: 30,
  glowIntensity: 0.95,
  coneSpread: 24,
  colors: ['#ff2a1f', '#f472b6', '#38bdf8'],
  fillOpacity: 0.26,
}

const makeProjectImage = (project, index) => {
  const [a, b, c] = project.colors
  const number = String(index + 1).padStart(2, '0')
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 720">
      <defs>
        <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stop-color="${a}"/>
          <stop offset="0.48" stop-color="${b}"/>
          <stop offset="1" stop-color="${c}"/>
        </linearGradient>
        <radialGradient id="hot" cx="28%" cy="22%" r="52%">
          <stop offset="0" stop-color="#ff2a1f" stop-opacity="0.44"/>
          <stop offset="1" stop-color="#ff2a1f" stop-opacity="0"/>
        </radialGradient>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/>
          <feColorMatrix type="saturate" values="0"/>
          <feComponentTransfer>
            <feFuncA type="table" tableValues="0 0.18"/>
          </feComponentTransfer>
        </filter>
      </defs>
      <rect width="1200" height="720" fill="url(#bg)"/>
      <rect width="1200" height="720" fill="url(#hot)"/>
      <rect width="1200" height="720" filter="url(#grain)" opacity="0.34"/>
      <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle"
        fill="#ffffff" opacity="0.25"
        font-family="Inter, Arial, sans-serif" font-size="180" font-weight="900">${number}</text>
    </svg>
  `

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

export default function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container projects-container">
        <div className="section-heading split projects-heading">
          <div>
            <p className="section-label section-label-large projects-title-single">
              <ShinyText text="Selected Works / 精选作品" {...titleShine} />
            </p>
          </div>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <BorderGlow
              className={`project-card project-glow-card${project.featured ? ' featured' : ''}`}
              key={project.title}
              {...cardGlowProps}
              animated={index === 0}
            >
              <div className="project-tilt-visual">
                <TiltedCard
                  imageSrc={makeProjectImage(project, index)}
                  altText={project.title}
                  captionText={project.title}
                  containerHeight={project.featured ? '320px' : '260px'}
                  containerWidth="100%"
                  imageHeight="100%"
                  imageWidth="100%"
                  rotateAmplitude={10}
                  scaleOnHover={1.045}
                  showMobileWarning={false}
                  showTooltip
                  displayOverlayContent
                  overlayContent={
                    <div className="project-tilt-overlay">
                      <span>{String(index + 1).padStart(2, '0')}</span>
                    </div>
                  }
                />
              </div>
              <div className="project-body">
                <span className="project-tag">
                  <ShinyText text={project.tag} color="#ff2a1f" shineColor="#ffffff" speed={2.6} spread={120} />
                </span>
                <h3>
                  <ShinyText text={project.title} color="#ffffff" shineColor="#ffd7d3" speed={2.7} spread={118} yoyo />
                </h3>
              </div>
            </BorderGlow>
          ))}
        </div>
      </div>
    </section>
  )
}
