'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

interface GalleryCase {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  treatmentType: string | null;
  altImages: string | null;
  thumbnail: string | null;
  images: string;
  published: boolean;
}

export default function Gallery() {
  const [cases, setCases] = useState<GalleryCase[]>([]);
  const [selectedCase, setSelectedCase] = useState<GalleryCase | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/cases')
      .then(res => res.json())
      .then(data => {
        setCases(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const getCaseImages = (galleryCase: GalleryCase): string[] => {
    try {
      return JSON.parse(galleryCase.images);
    } catch {
      return [];
    }
  };

  const handlePrevImage = () => {
    if (!selectedCase) return;
    const images = getCaseImages(selectedCase);
    setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const handleNextImage = () => {
    if (!selectedCase) return;
    const images = getCaseImages(selectedCase);
    setCurrentImageIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  const handleClose = () => {
    setSelectedCase(null);
    setCurrentImageIndex(0);
  };

  return (
    <section id="gallery" className="py-20 bg-brand-dark">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 hover:text-brand-accent hover:scale-105 transition-all duration-300 cursor-default">
            گالری تصاویر
          </h2>
          <div className="w-24 h-1 bg-brand-accent mx-auto"></div>
        </motion.div>

        {loading ? (
          <div className="text-center text-gray-400">در حال بارگذاری...</div>
        ) : (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {cases.map((galleryCase, index) => (
              <motion.div
                key={galleryCase.id}
                className="relative group cursor-pointer"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                onClick={() => {
                  setSelectedCase(galleryCase);
                  setCurrentImageIndex(0);
                }}
              >
                <div className="absolute -top-2 -right-2 w-full h-full bg-brand-accent rounded-lg"></div>
                <img
                  src={galleryCase.thumbnail || getCaseImages(galleryCase)[0]}
                  alt={galleryCase.altImages || galleryCase.title}
                  className="relative z-10 w-full h-64 object-cover rounded-lg shadow-lg group-hover:shadow-2xl transition-shadow"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center z-20">
                  <span className="text-white text-lg font-bold">{galleryCase.treatmentType || `کیس ${index + 1}`}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Modal */}
        <AnimatePresence>
          {selectedCase && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
              onClick={handleClose}
            >
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-brand-dark rounded-lg max-w-4xl max-h-[90vh] overflow-hidden w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-4">
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center">
                      <img src="/logo.png" alt="لوگو کلینیک ارتودنسی دکتر رحیمی" className="w-8 h-8 ml-2" />
                      <h3 className="text-lg md:text-xl font-bold text-white text-right">زیبایی لبخندت ، تخصص منه!</h3>
                    </div>
                    <button
                      onClick={handleClose}
                      className="text-gray-300 hover:text-white transition-colors"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  
                  <div className="relative">
                    <img
                      src={getCaseImages(selectedCase)[currentImageIndex]}
                      alt={selectedCase.altImages || `نمونه ارتودنسی - تصویر ${currentImageIndex + 1}`}
                      className="w-full max-h-[50vh] md:max-h-[60vh] object-contain rounded"
                    />
                    
                    {getCaseImages(selectedCase).length > 1 && (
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
                  
                  {getCaseImages(selectedCase).length > 1 && (
                    <div className="flex justify-center mt-4 gap-2">
                      {getCaseImages(selectedCase).map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentImageIndex(idx)}
                          className={`w-3 h-3 rounded-full transition-colors ${idx === currentImageIndex ? 'bg-brand-accent' : 'bg-gray-500 hover:bg-gray-400'}`}
                        />
                      ))}
                    </div>
                  )}

                  {/* Link to individual page for SEO */}
                  <div className="text-center mt-4">
                    <Link
                      href={`/gallery/${selectedCase.slug}`}
                      className="text-brand-accent hover:text-white transition-colors text-sm"
                    >
                      مشاهده صفحه کیس
                    </Link>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
