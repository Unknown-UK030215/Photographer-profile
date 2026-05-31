import { useState } from 'react'

function Gallery() {
  const [galleryItems, setGalleryItems] = useState([
    { id: 1, type: 'image', url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=beautiful%20wedding%20photography%2C%20bride%20and%20groom%2C%20romantic%2C%20high%20quality&image_size=square_hd', title: 'Wedding Moment' },
    { id: 2, type: 'image', url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=professional%20portrait%20photography%2C%20elegant%2C%20studio%20lighting&image_size=square_hd', title: 'Studio Portrait' },
    { id: 3, type: 'image', url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=landscape%20photography%2C%20mountain%20sunset%2C%20nature%20scene&image_size=square_hd', title: 'Mountain Sunset' },
    { id: 4, type: 'image', url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=corporate%20event%20photography%2C%20professional%20business%20setting&image_size=square_hd', title: 'Corporate Event' },
    { id: 5, type: 'image', url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=street%20photography%2C%20urban%20scene%2C%20city%20life&image_size=square_hd', title: 'Urban Street' },
    { id: 6, type: 'image', url: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=wildlife%20photography%2C%20bird%20in%20nature%2C%20detailed&image_size=square_hd', title: 'Wildlife' }
  ])

  return (
    <section className="gallery-section">
      <div className="container">
        <h2 className="section-title">Gallery</h2>
        <div className="gallery-grid">
          {galleryItems.map((item) => (
            <div key={item.id} className="gallery-item">
              <img src={item.url} alt={item.title} />
              <div className="overlay">
                <h3>{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
