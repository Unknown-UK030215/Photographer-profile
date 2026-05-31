function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-info">
            <h3>PhotoGraph</h3>
            <p>Capturing life's beautiful moments, one frame at a time.</p>
          </div>
          <div className="footer-links">
            <div>
              <h4>Quick Links</h4>
              <ul>
                <li><a href="/">Home</a></li>
                <li><a href="/achievements">Achievements</a></li>
                <li><a href="/events">Events</a></li>
                <li><a href="/gallery">Gallery</a></li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul>
                <li>Email: hello@photograph.com</li>
                <li>Phone: +1 (555) 123-4567</li>
                <li>Location: New York, NY</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 PhotoGraph. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
