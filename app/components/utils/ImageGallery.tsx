// src/components/ImageGallery.tsx (or .jsx)
import React, {useState} from 'react';
import {clsx} from 'clsx';
interface ImageGalleryProps {
  /** Array of image URLs */
  images: string[];
  imageFit?: 'cover' | 'contain';
  /** Base alt text for images (will be appended with index) */
  altText?: string;
  /** Tailwind classes for the main container */
  className?: string;
}

const ImageGallery: React.FC<ImageGalleryProps> = ({
  images,
  imageFit = 'cover',
  altText = 'Product image',
  className,
}) => {
  // Handle cases with no images

  // State to track the currently selected image index
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Get the URL of the currently selected large image
  const activeIndex = selectedIndex < images.length ? selectedIndex : 0;
  const selectedImageUrl = images[activeIndex];

  const handleThumbnailClick = (index: number) => {
    setSelectedIndex(index);
  };
  if (!images || images.length === 0) {
    return (
      <div className={clsx('text-center text-muted-foreground', className)}>
        No images provided.
      </div>
    );
  }

  return (
    <div className={className}>
      {/* Large Image Display */}
      <div className="mb-3 md:mb-4 aspect-square w-full overflow-hidden rounded-lg border border-border bg-muted relative z-0">
        {selectedImageUrl ? (
          <img
            key={selectedIndex} // Re-render img element on change if needed for transitions
            src={selectedImageUrl}
            alt={`${altText} ${activeIndex + 1}`}
            className={clsx(
              'h-full w-full',
              imageFit === 'contain' ? 'object-contain' : 'object-cover',
            )}
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-muted-foreground">
            Image not available
          </div>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto p-1 md:grid md:grid-cols-5 md:gap-3 md:overflow-visible">
          {images.map((imageUrl, index) => {
            return (
              <button
                key={imageUrl}
                type="button"
                aria-pressed={activeIndex === index}
                onClick={() => handleThumbnailClick(index)}
                className={clsx(
                  'aspect-square w-16 shrink-0 overflow-hidden rounded-md md:w-full border transition-all duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                  'hover:border-primary/80', // Subtle hover border
                  activeIndex === index
                    ? 'border-primary ring-2 ring-primary ring-offset-2' // Selected state
                    : 'border-border hover:opacity-90', // Default state
                )}
                aria-label={`View image ${index + 1}`}
              >
                <img
                  src={imageUrl}
                  alt={`${altText} thumbnail ${index + 1}`}
                  className="h-full w-full object-cover" // Ensure thumbnail images also cover their square area
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ImageGallery;
