import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Profile from './components/Profile'
import Projects from './components/Projects'
import Strengths from './components/Strengths'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Profile />
      <Projects />
      <Strengths />
      <Footer />
    </div>
  )
}

export default App
