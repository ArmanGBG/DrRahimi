import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { blogPosts, type BlogPost } from '../data/blogPosts';

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section id="blog" className="py-20 bg-brand-dark min-h-screen">
      <div className="container mx-auto px-4">
        <AnimatePresence mode="wait">
          {selectedPost ? (
            // Full Page View
            <motion.div
              key="full-view"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              transition={{ duration: 0.4 }}
              className="fixed inset-0 z-50 bg-brand-dark overflow-y-auto"
            >
              <div className="container mx-auto px-4 py-8">
                {/* Header with Back Button */}
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center justify-between mb-8"
                >
                  <button
                    onClick={() => setSelectedPost(null)}
                    className="flex items-center gap-2 text-brand-accent hover:text-white transition-colors duration-300 text-xl"
                  >
                    ← بازگشت
                  </button>
                  <button
                    onClick={() => setSelectedPost(null)}
                    className="text-gray-400 hover:text-white transition-colors duration-300 text-3xl leading-none"
                  >
                    ✕
                  </button>
                </motion.div>

                {/* Content */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="max-w-4xl mx-auto"
                >
                  <img
                    src={selectedPost.image}
                    alt={selectedPost.title}
                    className="w-full h-64 md:h-80 object-cover rounded-xl mb-8 shadow-2xl"
                  />
                  <h1 className="text-2xl md:text-4xl font-bold text-white mb-8 text-center">
                    {selectedPost.title}
                  </h1>
                  <div className="text-gray-200 space-y-4 text-justify leading-loose">
                    {selectedPost.content.split('\n').map((line, i) => (
                      <p key={i} className="text-lg">
                        {line}
                      </p>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ) : (
            // Grid View
            <motion.div
              key="grid-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 hover:text-brand-accent hover:scale-105 transition-all duration-300 cursor-default">
                  مطالب خواندنی
                </h2>
                <div className="w-24 h-1 bg-brand-accent mx-auto"></div>
                <p className="mt-4 text-gray-300 text-lg">
                  مقالات و نکات کاربردی درباره ارتودنسی و سلامت دهان و دندان
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogPosts.map((post, index) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    viewport={{ once: true }}
                  >
                    <div 
                      className="bg-brand-primary rounded-lg overflow-hidden shadow-xl cursor-pointer group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                      onClick={() => setSelectedPost(post)}
                    >
                      {/* Image */}
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 to-transparent"></div>
                        <div className="absolute bottom-0 right-0 p-4">
                          <span className="text-brand-accent text-sm font-medium">
                            مطالعه بیشتر
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-5">
                        <h3 className="text-lg font-bold text-white mb-3 line-clamp-2 group-hover:text-brand-accent transition-colors duration-300">
                          {post.title}
                        </h3>
                        <p className="text-gray-300 text-sm line-clamp-3">
                          {post.content.split('\n')[0]}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
