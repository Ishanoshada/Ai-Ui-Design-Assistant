import React, { useState, useEffect } from 'react';
import { Icon } from './Icon';

interface ImageModalProps {
  imageUrl: string;
  onClose: () => void;
}

export const ImageModal: React.FC<ImageModalProps> = ({ imageUrl, onClose }) => {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden'; // Prevent background scrolling

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  const handleZoomIn = (e: React.MouseEvent) => {
    e.stopPropagation();
    setScale(prev => Math.min(prev + 0.2, 3));
  };
  const handleZoomOut = (e: React.MouseEvent) => {
    e.stopPropagation();
    setScale(prev => Math.max(prev - 0.2, 0.5));
  };

  const buttonClasses = "p-2 bg-black/60 text-white rounded-full hover:bg-black/80 transition-colors focus:outline-none focus:ring-2 focus:ring-white";

  return (
    <div 
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Image preview"
    >
      <div 
        className="relative max-w-[90vw] max-h-[90vh] flex items-center justify-center"
        onClick={e => e.stopPropagation()} // Prevent closing when clicking on the image container
      >
        <img
          src={imageUrl}
          alt="UI Design Preview"
          className="max-w-full max-h-full object-contain rounded-lg shadow-2xl transition-transform duration-300"
          style={{ transform: `scale(${scale})` }}
        />
      </div>

      {/* Controls */}
      <div className="absolute top-4 right-4 flex items-center gap-3">
        <div className="flex items-center gap-2 p-1 bg-black/50 rounded-full">
            <button onClick={handleZoomOut} className={buttonClasses} aria-label="Zoom out">
              <Icon name="zoom-out" className="w-6 h-6" />
            </button>
            <button onClick={handleZoomIn} className={buttonClasses} aria-label="Zoom in">
              <Icon name="zoom-in" className="w-6 h-6" />
            </button>
        </div>
        <button onClick={onClose} className={buttonClasses} aria-label="Close">
          <Icon name="close" className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};
