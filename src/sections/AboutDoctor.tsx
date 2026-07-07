'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Medal, Trophy, School, BookOpen } from 'lucide-react';

export default function AboutDoctor() {
  const credentials = [
    { icon: GraduationCap, text: 'دارنده بورد تخصصی ارتودنسی' },
    { icon: Medal, text: 'رتبه ۴ کشوری در آزمون تخصصی، بدون استفاده از سهمیه' },
    { icon: Trophy, text: 'فارغ‌التحصیل ممتاز با رتبه برتر ورودی از دانشگاه سراسری' },
    { icon: School, text: 'عضو هیئت علمی دانشگاه' },
    { icon: BookOpen, text: 'مترجم کتب تخصصی ارتودنسی' },
  ];

  return (
    <section id="about" className="py-20 bg-brand-dark">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Column */}
          <motion.div
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="absolute -top-4 -right-4 w-full h-full bg-brand-accent rounded-lg"></div>
            <img
              src="/aboutuspic.png"
              alt="دکتر هانیه رحیمی - متخصص ارتودنسی ارومیه"
              className="relative z-10 w-full h-80 md:h-96 object-cover rounded-lg shadow-lg"
            />
          </motion.div>
          
          {/* Text Column */}
          <motion.div
            className="text-right order-1 lg:order-2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 hover:text-brand-accent hover:scale-105 transition-all duration-300 cursor-default">
              دکتر هانیه رحیمی
            </h2>
            <p className="text-lg text-brand-accent font-medium mb-6">متخصص ارتودنسی و ناهنجاری‌های فک و صورت</p>
            <div className="text-lg text-gray-300 leading-relaxed space-y-3">
              {credentials.map((item, index) => (
                <motion.p 
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center justify-end"
                >
                  <span>{item.text}</span>
                  <item.icon className="inline w-5 h-5 mr-2 text-brand-accent shrink-0" />
                </motion.p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
