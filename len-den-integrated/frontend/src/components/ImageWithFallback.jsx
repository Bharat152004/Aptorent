import React, { useState } from 'react';

// Category-based fallback images
const categoryImages = {
  "Clothing": "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
  "Electronics": "https://images.unsplash.com/photo-1498049794561-7780e7231661?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
  "Musical instruments": "https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
  "Sporting goods": "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
  "Tools & equipment": "https://images.unsplash.com/photo-1581166397057-235af2b3c6dd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
  "Furniture": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
  "Party": "https://images.unsplash.com/photo-1519671482677-504be0270b15?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
  "Other": "https://images.unsplash.com/photo-1553481187-be93c21490a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
};

const DEFAULT_PLACEHOLDER = "https://images.unsplash.com/photo-1553481187-be93c21490a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60";

const ImageWithFallback = ({ 
  src, 
  alt = "Image", 
  className = "", 
  category = "Other",
  onError: onErrorProp,
  ...props 
}) => {
  const [imgSrc, setImgSrc] = useState(src || categoryImages[category] || DEFAULT_PLACEHOLDER);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const handleError = (e) => {
    if (hasError) return; // Prevent infinite loops
    
    setHasError(true);
    setIsLoading(false);
    
    // Try fallback by category
    const fallback = categoryImages[category] || DEFAULT_PLACEHOLDER;
    if (imgSrc !== fallback) {
      setImgSrc(fallback);
      setHasError(false);
      return;
    }
    
    // Last resort: use default placeholder
    if (imgSrc !== DEFAULT_PLACEHOLDER) {
      setImgSrc(DEFAULT_PLACEHOLDER);
      setHasError(false);
      return;
    }
    
    // If both failed, keep the error state
    if (onErrorProp) {
      onErrorProp(e);
    }
  };

  const handleLoad = () => {
    setIsLoading(false);
    setHasError(false);
  };

  return (
    <>
      {isLoading && (
        <div className={`${className} bg-gray-700 animate-pulse flex items-center justify-center`}>
          <span className="text-gray-500 text-sm">Loading...</span>
        </div>
      )}
      <img
        src={imgSrc}
        alt={alt}
        className={`${className} ${isLoading ? 'hidden' : ''}`}
        onError={handleError}
        onLoad={handleLoad}
        {...props}
      />
    </>
  );
};

// Export category images for use in other components
export { categoryImages, DEFAULT_PLACEHOLDER };
export default ImageWithFallback;
