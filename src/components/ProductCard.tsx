import { useState } from 'react';
import ImageModal from './ImageModal';
import { ZoomIcon } from './Icons';

interface ProductCardProps {
  id: number;
  name: string;
  category: string;
  images: string[];
}

const ProductCard = ({ name, category, images }: ProductCardProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const imageCount = images.length;
  const currentImage = images[currentImageIndex] || images[0];

  const handleImageClick = () => {
    setIsModalOpen(true);
  };

  const handleThumbnailClick = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex(index);
  };

  return (
    <>
      <div className="product-card">
        <div 
          className="product-image-wrapper"
          onMouseEnter={() => setIsZoomed(true)}
          onMouseLeave={() => setIsZoomed(false)}
          onClick={handleImageClick}
        >
          <img 
            src={currentImage} 
            alt={name} 
            className={`product-image ${isZoomed ? 'zoomed' : ''}`}
            loading="lazy"
          />
          
          {/* Image Counter Badge */}
          {imageCount > 1 && (
            <div className="product-image-count">
              {currentImageIndex + 1} / {imageCount}
            </div>
          )}
          
          {/* Thumbnail Navigation */}
          {imageCount > 1 && (
            <div className="product-thumbnails" onClick={(e) => e.stopPropagation()}>
              {images.slice(0, Math.min(4, imageCount)).map((img, index) => (
                <button
                  key={index}
                  className={`product-thumbnail ${currentImageIndex === index ? 'active' : ''}`}
                  onClick={(e) => handleThumbnailClick(index, e)}
                  aria-label={`View image ${index + 1}`}
                >
                  <img src={img} alt={`${name} view ${index + 1}`} />
                </button>
              ))}
              {imageCount > 4 && (
                <div className="product-thumbnail-more">
                  +{imageCount - 4}
                </div>
              )}
            </div>
          )}
          
          <div className="product-overlay">
            <div className="product-actions">
              <button 
                className="product-zoom-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleImageClick();
                }}
                aria-label="Zoom image"
              >
                <ZoomIcon />
                {imageCount > 1 && <span className="image-count-badge">{imageCount}</span>}
              </button>
              <a 
                href={`https://wa.me/94760617465?text=Hi, I'm interested in ${encodeURIComponent(name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="product-inquiry-btn"
                onClick={(e) => e.stopPropagation()}
              >
                Inquire Now
              </a>
            </div>
          </div>
          <div className="product-zoom-indicator">
            <ZoomIcon />
            <span>Click to zoom {imageCount > 1 && `(${imageCount} images)`}</span>
          </div>
        </div>
        <div className="product-info">
          <span className="product-category">{category}</span>
          <h3 className="product-name">{name}</h3>
        </div>
      </div>
      <ImageModal
        images={images}
        productName={name}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default ProductCard;

