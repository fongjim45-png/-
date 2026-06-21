import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Profile from './components/Profile'
import Projects from './components/Projects'
import Strengths from './components/Strengths'
import Footer from './components/Footer'
import LazyGrainient from './components/LazyGrainient'
import ClickSpark from './components/ClickSpark'
import usePortfolioMotion from './hooks/usePortfolioMotion'
import './App.css'

function App() {
  usePortfolioMotion()

  return (
    <ClickSpark sparkColor="#ff2a1f" sparkSize={12} sparkRadius={24} sparkCount={10} duration={520} extraScale={1.1}>
      <div className="app">
        <Navbar />
        <Hero />
        <main className="after-hero-stage">
          <LazyGrainient
            className="after-hero-grainient"
            color1="#481414"
            color2="#1f1b2f"
            color3="#97b1cf"
            timeSpeed={0.25}
            colorBalance={0}
            warpStrength={1}
            warpFrequency={5}
            warpSpeed={2}
            warpAmplitude={50}
            blendAngle={0}
            blendSoftness={0.05}
            rotationAmount={500}
            noiseScale={2}
            grainAmount={0.1}
            grainScale={2}
            grainAnimated={false}
            contrast={1.5}
            gamma={1}
            saturation={1}
            centerX={0}
            centerY={0}
            zoom={0.9}
          />
          <div className="after-hero-overlay" />
          <Profile />
          <Projects />
          <Strengths />
        </main>
        <Footer />
      </div>
    </ClickSpark>
  )
}

export default App
