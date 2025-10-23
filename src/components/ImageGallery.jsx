import React, { useState } from 'react';
import "../styles/ImageGallery.css";

const images = [
  { id: 1, src: '/Gallery1.webp', alt: 'Main View' },
  { id: 2, src: '/Gallery2.webp', alt: 'Window View' },
  { id: 3, src: '/Gallery3.webp', alt: 'Front View' },
  { id: 4, src: '/Gallery4.webp', alt: 'Back View' },
  { id: 5, src: '/Gallery5.webp', alt: 'Road View' },
  { id: 6, src: '/Gallery6.webp', alt: 'Side View' },
  { id: 7, src: '/Gallery7.webp', alt: 'Residential View' },
];

const ImageGallery = () => {
  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div id="gallery" className="gallery-wrapper">
      <h2 className="gallery-title">Dream Home Views</h2>

    <div className="image-gallery-container">
      
      <div className="thumbnail-list">
        {images.map((image) => (
          <img
            key={image.id}
            src={image.src}
            alt={`Thumbnail ${image.id}`}
            className={`thumbnail-image ${selectedImage.id === image.id ? 'active' : ''}`}
            onClick={() => setSelectedImage(image)}
          />
        ))}
      </div>
      
      <div className="main-image-viewer">
        <img
          src={selectedImage.src}
          alt={selectedImage.alt}
          className="main-image"
        />
      </div>
      
    </div>
    </div>
  );
};

export default ImageGallery;