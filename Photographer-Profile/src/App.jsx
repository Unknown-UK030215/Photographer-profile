import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import Achievements from './components/Achievements'
import Events from './components/Events'
import Gallery from './components/Gallery'
import Upload from './components/Upload'
import Booking from './components/Booking'
import Footer from './components/Footer'
import './App.css'

function Home() {
  return (
    <>
      <Hero />
      <Achievements />
      <Gallery />
    </>
  )
}

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/events" element={<Events />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/upload" element={<Upload />} />
            <Route path="/booking" element={<Booking />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
