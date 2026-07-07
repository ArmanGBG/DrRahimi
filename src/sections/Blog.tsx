'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  keywords: string | null;
  content: string;
  coverImage: string | null;
  altCover: string | null;
  published: boolean;
  createdAt: string;
}

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/blog')
      .then(res => res.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Parse markdown-like content to HTML
  const renderContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      if (line.startsWith('### ')) {
        return <h3 key={i} className="text-xl font-bold text-brand-accent mt-6 mb-3">{line.replace('### ', '')}</h3>;
      }
      if (line.startsWith('## ')) {
        return <h2 key={i} className="text-2xl font-bold text-white mt-8 mb-4">{line.replace('## ', '')}</h2>;
      }
      if (line.startsWith('- ')) {
        return <li key={i} className="text-gray-200 mr-4 mb-1">{line.replace('- ', '')}</li>;
      }
      if (line.trim() === '') {
        return <br key={i} />;
      }
      return <p key={i} className="text-lg text-gray-200 mb-2">{line}</p>;
    });
  };

  return (
    <section id="blog" className="py-20 bg-brand-dark min-h-screen">
      <div className="container mx-auto px-4">
        <AnimatePresence mode="wait">
          {selectedPost ? (
            <motion.div
              key="full-view"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              transition={{ duration: 0.4 }}
              className="fixed inset-0 z-50 bg-brand-dark overflow-y-auto"
            >
              <div className="container mx-auto px-4 py-8">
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

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="max-w-4xl mx-auto"
                >
                  {selectedPost.coverImage && (
                    <img
                      src={selectedPost.coverImage}
                      alt={selectedPost.altCover || selectedPost.title}
                      className="w-full h-64 md:h-80 object-cover rounded-xl mb-8 shadow-2xl"
                    />
                  )}
                  <h1 className="text-2xl md:text-4xl font-bold text-white mb-8 text-center">
                    {selectedPost.title}
                  </h1>
                  <div className="text-gray-200 space-y-2 text-justify leading-loose">
                    {renderContent(selectedPost.content)}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ) : (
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

              {loading ? (
                <div className="text-center text-gray-400">در حال بارگذاری...</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {posts.map((post, index) => (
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
                        {post.coverImage && (
                          <div className="relative h-48 overflow-hidden">
                            <img
                              src={post.coverImage}
                              alt={post.altCover || post.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 to-transparent"></div>
                            <div className="absolute bottom-0 right-0 p-4">
                              <span className="text-brand-accent text-sm font-medium">
                                مطالعه بیشتر
                              </span>
                            </div>
                          </div>
                        )}
                        <div className="p-5">
                          <h3 className="text-lg font-bold text-white mb-3 line-clamp-2 group-hover:text-brand-accent transition-colors duration-300">
                            {post.title}
                          </h3>
                          {post.description && (
                            <p className="text-gray-300 text-sm line-clamp-3">
                              {post.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
