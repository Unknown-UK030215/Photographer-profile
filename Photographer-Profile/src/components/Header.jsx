import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <Link to="/" className="logo">
            Photo<span className="highlight">Graph</span>
          </Link>
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/achievements">Achievements</Link></li>
            <li><Link to="/events">Events</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/upload">Upload</Link></li>
            <li><Link to="/booking" className="nav-book-btn">Book Now</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
