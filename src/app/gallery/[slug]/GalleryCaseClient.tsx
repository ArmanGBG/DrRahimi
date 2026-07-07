'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryCaseClientProps {
  galleryCase: {
    id: string;
    title: string;
    slug: string;
    description: string | null;
    treatmentType: string | null;
    altImages: string | null;
    thumbnail: string | null;
  };
  images: string[];
}

export default function GalleryCaseClient({ galleryCase, images }: GalleryCaseClientProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="min-h-screen bg-brand-dark py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <a href="/#gallery" className="inline-flex items-center gap-2 text-brand-accent hover:text-white transition-colors mb-8 text-lg">
            ← بازگشت به گالری
          </a>

          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 text-center">
            {galleryCase.title}
          </h1>

          {galleryCase.treatmentType && (
            <p className="text-brand-accent text-center text-lg mb-2">
              نوع درمان: {galleryCase.treatmentType}
            </p>
          )}

          {galleryCase.description && (
            <p className="text-gray-400 text-center mb-8 max-w-2xl mx-auto">
              {galleryCase.description}
            </p>
          )}

          {/* Main Image Viewer */}
          <div className="relative bg-brand-primary/20 rounded-xl overflow-hidden">
            <motion.img
              key={currentImageIndex}
              src={images[currentImageIndex]}
              alt={galleryCase.altImages || `${galleryCase.title} - تصویر ${currentImageIndex + 1}`}
              className="w-full max-h-[70vh] object-contain"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />

            {images.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail Navigation */}
          {images.length > 1 && (
            <div className="flex justify-center mt-4 gap-2 flex-wrap">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition-colors ${
                    idx === currentImageIndex ? 'border-brand-accent' : 'border-transparent hover:border-brand-primary'
                  }`}
                >
                  <img
                    src={images[idx]}
                    alt={`تصویر ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Image Counter */}
          <p className="text-gray-500 text-center mt-4 text-sm">
            تصویر {currentImageIndex + 1} از {images.length}
          </p>
        </div>
      </div>
    </div>
  );
}
