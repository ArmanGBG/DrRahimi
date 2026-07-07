'use client';

import { motion } from 'framer-motion';
import { Clock, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-gradient-to-r from-brand-primary via-brand-dark to-brand-primary py-12 pb-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 border border-brand-accent rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-24 h-24 border border-brand-accent rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 hover:text-brand-accent hover:scale-105 transition-all duration-300 cursor-default">
            تماس با ما
          </h2>
          <div className="w-16 h-1 bg-brand-accent mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Left - Working Hours */}
          <motion.div 
            className="text-center bg-brand-dark/50 backdrop-blur-sm rounded-lg p-6 shadow-lg border border-brand-accent/10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-center mb-4">
              <Clock className="w-8 h-8 text-brand-accent ml-3" />
              <h3 className="text-xl font-bold text-white">ساعات کاری</h3>
            </div>
            <p className="text-gray-300 mb-1">شنبه تا سه‌شنبه</p>
            <p className="text-gray-300">ساعت ۱۶ تا ۲۰</p>
          </motion.div>

          {/* Center - Address and Phone */}
          <motion.div 
            className="text-center bg-brand-dark/50 backdrop-blur-sm rounded-lg p-6 shadow-lg border border-brand-accent/10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <a 
              href="https://maps.app.goo.gl/LhLYYKN8PpK31f7T6" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="block hover:text-brand-accent transition-colors mb-4"
            >
              <div className="flex items-start justify-center">
                <MapPin className="w-6 h-6 text-brand-accent ml-2 mt-1 shrink-0" />
                <div className="text-right">
                  <p className="text-gray-300 mb-1">ارومیه، خیابان حسنی</p>
                  <p className="text-gray-300 mb-1">رو به روی بیمارستان کوثر</p>
                  <p className="text-gray-300">ساختمان تهران پلاس، طبقه نهم</p>
                </div>
              </div>
            </a>

            <div className="flex items-center justify-center">
              <Phone className="w-6 h-6 text-brand-accent ml-2" />
              <p className="text-brand-accent font-bold text-lg" dir="ltr">۰۹۲۲ ۲۵۶ ۵۸۳۳</p>
            </div>
          </motion.div>

          {/* Right - Logo */}
          <motion.div 
            className="text-center bg-brand-dark/50 backdrop-blur-sm rounded-lg p-6 shadow-lg border border-brand-accent/10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-col items-center">
              <a href="#home">
                <img 
                  src="/logo.png" 
                  alt="لوگو کلینیک ارتودنسی دکتر رحیمی" 
                  className="w-24 h-24 md:w-28 md:h-28 object-contain rounded-full border-2 border-brand-accent p-2 mb-4 cursor-pointer hover:scale-105 transition-transform" 
                />
              </a>
              <p className="text-gray-400 text-sm text-center">
                © 2026 کلینیک ارتودنسی دکتر هانیه رحیمی.<br />
                تمامی حقوق محفوظ است.
              </p>
              <a
                href="/admin"
                className="text-gray-500 hover:text-brand-accent transition-colors text-xs mt-3 inline-block"
              >
                مدیریت
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
