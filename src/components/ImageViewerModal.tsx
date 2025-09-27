import React from 'react';
import { Button } from './ui/button';
import { X, Download, ZoomIn, ZoomOut, RotateCw } from 'lucide-react';

interface ImageViewerModalProps {
  imageUrl: string;
  isOpen: boolean;
  onClose: () => void;
  alt?: string;
}

const ImageViewerModal: React.FC<ImageViewerModalProps> = ({ 
  imageUrl, 
  isOpen, 
  onClose, 
  alt = "Image" 
}) => {
  const [scale, setScale] = React.useState(1);
  const [rotation, setRotation] = React.useState(0);

  React.useEffect(() => {
    if (isOpen) {
      // Reset scale and rotation when modal opens
      setScale(1);
      setRotation(0);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    } else {
      // Restore body scroll when modal closes
      document.body.style.overflow = 'unset';
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleZoomIn = () => {
    setScale(prev => Math.min(prev + 0.25, 3));
  };

  const handleZoomOut = () => {
    setScale(prev => Math.max(prev - 0.25, 0.5));
  };

  const handleRotate = () => {
    setRotation(prev => (prev + 90) % 360);
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `facility-request-image-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
      onClick={handleBackdropClick}
    >
      <div className="relative max-w-full max-h-full">
        {/* Close Button */}
        <Button
          variant="outline"
          size="sm"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-white"
        >
          <X className="h-4 w-4" />
        </Button>

        {/* Image Controls */}
        <div className="absolute top-4 left-4 z-10 flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleZoomIn}
            className="bg-white/90 hover:bg-white"
            disabled={scale >= 3}
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleZoomOut}
            className="bg-white/90 hover:bg-white"
            disabled={scale <= 0.5}
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleRotate}
            className="bg-white/90 hover:bg-white"
          >
            <RotateCw className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleDownload}
            className="bg-white/90 hover:bg-white"
          >
            <Download className="h-4 w-4" />
          </Button>
        </div>

        {/* Image */}
        <div className="flex items-center justify-center min-h-screen">
          <img
            src={imageUrl}
            alt={alt}
            className="max-w-full max-h-full object-contain transition-transform duration-200"
            style={{
              transform: `scale(${scale}) rotate(${rotation}deg)`,
            }}
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              const parent = target.parentElement;
              if (parent) {
                parent.innerHTML = `
                  <div class="w-96 h-64 flex flex-col items-center justify-center bg-gray-800 text-white rounded-lg">
                    <div class="text-6xl mb-4">📷</div>
                    <div class="text-lg font-medium">Image failed to load</div>
                    <div class="text-sm text-gray-300 mt-2">The image URL may be invalid or expired</div>
                  </div>
                `;
              }
            }}
          />
        </div>

        {/* Scale Indicator */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/90 px-3 py-1 rounded-full text-sm font-medium">
          {Math.round(scale * 100)}%
        </div>

        {/* Instructions */}
        <div className="absolute bottom-4 right-4 bg-white/90 px-3 py-1 rounded-full text-xs text-gray-600">
          Click outside to close • Scroll to zoom • Drag to pan
        </div>
      </div>
    </div>
  );
};

export default ImageViewerModal;
