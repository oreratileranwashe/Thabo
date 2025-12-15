import { useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

// Import images
import buildingMaintenance from './images/Building maintenance.png'
import buildingMaintenance1 from './images/Building maintenance1.png'
import pestControl from './images/Pest control.png'
import pestControl1 from './images/Pest control1.png'
import cleaning from './images/cleaning.png'
import training from './images/training.png'



function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const images = [
    {
      src: buildingMaintenance,
      title: 'Building Maintenance',
      description: 'Professional building maintenance services'
    },
    {
      src: buildingMaintenance1,
      title: 'Building Maintenance',
      description: 'Quality maintenance and repairs'
    },
    {
      src: pestControl,
      title: 'Pest Control',
      description: 'Integrated pest management solutions'
    },
    {
      src: pestControl1,
      title: 'Gardening Services',
      description: 'Comprehensive Gardening Solutions'
    },
    {
      src: cleaning,
      title: 'Professional Cleaning',
      description: 'Industrial cleaning services'
    },
    {
      src: training,
      title: 'Training',
      description: 'Skills Development & Training'
    }
  ]

  const openLightbox = (index) => {
    setCurrentIndex(index)
    setSelectedImage(images[index])
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  const goToNext = () => {
    const nextIndex = (currentIndex + 1) % images.length
    setCurrentIndex(nextIndex)
    setSelectedImage(images[nextIndex])
  }

  const goToPrevious = () => {
    const prevIndex = (currentIndex - 1 + images.length) % images.length
    setCurrentIndex(prevIndex)
    setSelectedImage(images[prevIndex])
  }

  const handleKeyDown = (e) => {
    if (!selectedImage) return
    if (e.key === 'ArrowRight') goToNext()
    if (e.key === 'ArrowLeft') goToPrevious()
    if (e.key === 'Escape') closeLightbox()
  }

  return (
    <section id="gallery" className="gallery" onKeyDown={handleKeyDown}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our Work Gallery</h2>
          <p className="section-subtitle">See our professional services in action</p>
        </div>

        <div className="gallery-grid">
          {images.map((image, index) => (
            <div 
              key={index} 
              className="gallery-item"
              onClick={() => openLightbox(index)}
            >
              <img 
                src={image.src} 
                alt={image.title}
                loading="lazy"
              />
              <div className="gallery-overlay">
                <h3>{image.title}</h3>
                <p>{image.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox}>
            <X size={32} />
          </button>
          
          <button 
            className="lightbox-nav lightbox-prev" 
            onClick={(e) => {
              e.stopPropagation()
              goToPrevious()
            }}
          >
            <ChevronLeft size={40} />
          </button>

          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage.src} alt={selectedImage.title} />
            <div className="lightbox-info">
              <h3>{selectedImage.title}</h3>
              <p>{selectedImage.description}</p>
              <span className="lightbox-counter">
                {currentIndex + 1} / {images.length}
              </span>
            </div>
          </div>

          <button 
            className="lightbox-nav lightbox-next" 
            onClick={(e) => {
              e.stopPropagation()
              goToNext()
            }}
          >
            <ChevronRight size={40} />
          </button>
        </div>
      )}
    </section>
  )
}

export default Gallery