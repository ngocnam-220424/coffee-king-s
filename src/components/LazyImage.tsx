import React, { useState, useEffect } from 'react';
import { imageStorage } from '../services/imageStorage';
import { ImageOff, Loader2 } from 'lucide-react';

interface LazyImageProps {
  imageId?: string;
  externalUrl?: string;
  alt: string;
  className?: string;
}

export const LazyImage: React.FC<LazyImageProps> = ({ imageId, externalUrl, alt, className }) => {
  const [src, setSrc] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let objectUrl: string | null = null;

    const loadImage = async () => {
      setLoading(true);
      setError(false);

      try {
        if (imageId) {
          const stored = await imageStorage.getImage(imageId);
          if (stored) {
            objectUrl = URL.createObjectURL(stored.blob);
            setSrc(objectUrl);
            setLoading(false);
            return;
          }
        }

        if (externalUrl) {
          setSrc(externalUrl);
          setLoading(false);
          return;
        }

        setError(true);
        setLoading(false);
      } catch (err) {
        console.error('Error loading image:', err);
        setError(true);
        setLoading(false);
      }
    };

    loadImage();

    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [imageId, externalUrl]);

  if (loading) {
    return (
      <div className={`flex items-center justify-center bg-slate-100 ${className}`}>
        <Loader2 className="w-5 h-5 text-slate-400 animate-spin" />
      </div>
    );
  }

  if (error || !src) {
    return (
      <div className={`flex items-center justify-center bg-slate-100 text-slate-300 ${className}`}>
        <ImageOff size={20} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      referrerPolicy="no-referrer"
      loading="lazy"
    />
  );
};
