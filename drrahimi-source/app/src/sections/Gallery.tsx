import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Gallery() {
  const cases = Array.from({ length: 9 }, (_, i) => i + 1);
  const [selectedCase, setSelectedCase] = useState<number | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const getCaseImages = (caseNum: number): string[] => {
    const caseImages: { [key: number]: string[] } = {
      1: ['/case1/mainc1.jpg'],
      2: ['/case2/mainc2.jpg', '/case2/1404-10-10 02.42.44.jpg', '/case2/1404-10-10 02.42.52.jpg', '/case2/1404-10-10 02.42.57.jpg', '/case2/1404-10-10 02.43.13.jpg', '/case2/1404-10-10 02.43.21.jpg'],
      3: ['/case3/mainc3.jpg', '/case3/1404-10-10 02.43.53.jpg', '/case3/1404-10-10 02.43.59.jpg', '/case3/1404-10-10 02.44.03.jpg', '/case3/1404-10-10 02.44.07.jpg', '/case3/1404-10-10 02.44.13.jpg'],
      4: ['/case4/mainc4.jpg', '/case4/1404-10-10 02.45.02.jpg', '/case4/1404-10-10 02.45.07.jpg', '/case4/1404-10-10 02.45.11.jpg', '/case4/1404-10-10 02.45.14.jpg', '/case4/1404-10-10 02.45.19.jpg'],
      5: ['/case5/mainc5.jpg', '/case5/1404-10-10 02.46.13.jpg', '/case5/1404-10-10 02.46.17.jpg', '/case5/1404-10-10 02.46.21.jpg', '/case5/1404-10-10 02.46.25.jpg', '/case5/1404-10-10 02.46.28.jpg', '/case5/1404-10-10 02.46.32.jpg'],
      6: ['/case6/mainc6.jpg', '/case6/1404-10-10 02.47.15.jpg', '/case6/1404-10-10 02.47.20.jpg', '/case6/1404-10-10 02.47.25.jpg', '/case6/1404-10-10 02.47.29.jpg', '/case6/1404-10-10 02.47.33.jpg'],
      7: ['/case7/mainc7.jpg', '/case7/1404-10-10 02.48.04.jpg', '/case7/1404-10-10 02.48.09.jpg', '/case7/1404-10-10 02.48.15.jpg', '/case7/1404-10-10 02.48.19.jpg', '/case7/1404-10-10 02.48.24.jpg', '/case7/1404-10-10 02.48.30.jpg'],
      8: ['/case8/mainc8.jpg', '/case8/1404-10-10 02.49.00.jpg', '/case8/1404-10-10 02.49.07.jpg', '/case8/1404-10-10 02.49.12.jpg', '/case8/1404-10-10 02.49.17.jpg', '/case8/1404-10-10 02.49.21.jpg'],
      9: ['/case9/mainc9.jpg', '/case9/1404-10-10 02.49.54.jpg', '/case9/1404-10-10 02.49.58.jpg', '/case9/1404-10-10 02.50.03.jpg', '/case9/1404-10-10 02.50.08.jpg', '/case9/1404-10-10 02.50.13.jpg'],
    };
    return caseImages[caseNum] || [];
  };

  const handlePrevImage = () => {
    const images = getCaseImages(selectedCase!);
    setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const handleNextImage = () => {
    const images = getCaseImages(selectedCase!);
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

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {cases.map((caseNum) => (
            <motion.div
              key={caseNum}
              className="relative group cursor-pointer"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              onClick={() => setSelectedCase(caseNum)}
            >
              <div className="absolute -top-2 -right-2 w-full h-full bg-brand-accent rounded-lg"></div>
              <img
                src={`/case${caseNum}/mainc${caseNum}.jpg`}
                alt={`Case ${caseNum}`}
                className="relative z-10 w-full h-64 object-cover rounded-lg shadow-lg group-hover:shadow-2xl transition-shadow"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center z-20">
                <span className="text-white text-lg font-bold">کیس {caseNum}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Modal for selected case */}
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
                      <img src="/logo.png" alt="Logo" className="w-8 h-8 ml-2" />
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
                      alt={`Case ${selectedCase} image ${currentImageIndex + 1}`}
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
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
