'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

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

  return (
    <section id="blog" className="py-20 bg-brand-dark min-h-screen">
      <div className="container mx-auto px-4">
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
                <Link href={`/blog/${post.slug}`}>
                  <div className="bg-brand-primary rounded-lg overflow-hidden shadow-xl cursor-pointer group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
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
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
