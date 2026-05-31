import { Link } from 'react-router-dom';

function Hero() {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-content">
          <h1>Capturing Moments,<br/>Creating Memories</h1>
          <p>Professional photography services for weddings, events, portraits, and more. Let's tell your story through stunning visuals.</p>
          <div className="hero-buttons">
            <Link to="/gallery" className="btn btn-primary">View Gallery</Link>
            <Link to="/booking" className="btn btn-secondary">Book Now</Link>
          </div>
        </div>
        <div className="hero-image">
          <img src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=professional%20photographer%20holding%20camera%20in%20studio%2C%20elegant%20portrait%2C%20high%20quality&image_size=square_hd" alt="Photographer" />
        </div>
      </div>
    </section>
  )
}

export default Hero
