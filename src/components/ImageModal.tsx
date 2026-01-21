import { useEffect, useState } from 'react';
import { XIcon, ArrowRightIcon, ArrowLeftIcon } from './Icons';

interface ImageModalProps {
  images: string[];
  productName: string;
  isOpen: boolean;
  onClose: () => void;
}

const ImageModal = ({ images, productName, isOpen, onClose }: ImageModalProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const imageCount = images.length;
  const currentImage = images[currentIndex] || images[0];

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setCurrentIndex(0); // Reset to first image when modal opens
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    
    const handleArrowKeys = (e: KeyboardEvent) => {
      if (imageCount <= 1) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentIndex((prev) => (prev === 0 ? imageCount - 1 : prev - 1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentIndex((prev) => (prev === imageCount - 1 ? 0 : prev + 1));
      }
    };
    
    if (isOpen) {
      window.addEventListener('keydown', handleEscape);
      if (imageCount > 1) {
        window.addEventListener('keydown', handleArrowKeys);
      }
    }
    return () => {
      window.removeEventListener('keydown', handleEscape);
      if (imageCount > 1) {
        window.removeEventListener('keydown', handleArrowKeys);
      }
    };
  }, [isOpen, imageCount, onClose]);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? imageCount - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === imageCount - 1 ? 0 : prev + 1));
  };

  const handleThumbnailClick = (index: number) => {
    setCurrentIndex(index);
  };

  if (!isOpen) return null;

  return (
    <div className="image-modal-overlay" onClick={onClose}>
      <div className="image-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="image-modal-close" onClick={onClose} aria-label="Close">
          <XIcon />
        </button>
        
        {/* Navigation Buttons */}
        {imageCount > 1 && (
          <>
            <button 
              className="image-modal-nav image-modal-prev" 
              onClick={handlePrevious}
              aria-label="Previous image"
            >
              <ArrowLeftIcon />
            </button>
            <button 
              className="image-modal-nav image-modal-next" 
              onClick={handleNext}
              aria-label="Next image"
            >
              <ArrowRightIcon />
            </button>
          </>
        )}
        
        {/* Image Counter */}
        {imageCount > 1 && (
          <div className="image-modal-counter">
            {currentIndex + 1} / {imageCount}
          </div>
        )}
        
        <div className="image-modal-image-wrapper">
          <img 
            key={currentIndex}
            src={currentImage} 
            alt={`${productName} - Image ${currentIndex + 1}`}
            className="image-modal-image"
            loading="lazy"
          />
        </div>
        
        {/* Thumbnail Navigation */}
        {imageCount > 1 && (
          <div className="image-modal-thumbnails">
            {images.map((img, index) => (
              <button
                key={index}
                className={`image-modal-thumbnail ${currentIndex === index ? 'active' : ''}`}
                onClick={() => handleThumbnailClick(index)}
                aria-label={`View image ${index + 1}`}
              >
                <img src={img} alt={`${productName} thumbnail ${index + 1}`} />
              </button>
            ))}
          </div>
        )}
        
        <div className="image-modal-info">
          <h3>{productName}</h3>
          {imageCount > 1 && (
            <p className="image-modal-image-info">Image {currentIndex + 1} of {imageCount}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageModal;

