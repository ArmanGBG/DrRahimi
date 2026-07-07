'use client';

import { motion } from 'framer-motion';

export default function Services() {
  const services = [
    'ارتودنسی ثابت و متحرک',
    'ارتودنسی نامرئی (شفاف)',
    'ارتودنسی پیشگیری',
    'استفاده از به روز ترین تکنیک های ارتودنسی (پیچ های فکی = مینی اسکرو)',
    'انجام درمان ارتودنسی بدون کشیدن دندان و بدون جراحی فک در کیس های حد وسط',
    'بستن فضای دندان از دست رفته و حذف نیاز به ایمپلنت',
  ];

  return (
    <section id="services" className="py-20 bg-brand-primary">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 hover:text-brand-accent hover:scale-105 transition-all duration-300 cursor-default">
            خدمات ما
          </h2>
          <div className="w-24 h-1 bg-brand-accent mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Column */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="absolute -top-4 -right-4 w-full h-full bg-brand-accent rounded-lg"></div>
            <img
              src="/clinic.png"
              alt="کلینیک ارتودنسی دکتر رحیمی در ارومیه"
              className="relative z-10 w-full h-80 md:h-96 object-cover rounded-lg shadow-lg"
            />
          </motion.div>

          {/* Text Column */}
          <motion.div
            className="text-right"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="bg-brand-dark/80 backdrop-blur-md rounded-lg p-6 md:p-8 shadow-2xl">
              <div className="flex items-center justify-start mb-6">
                <img src="/logo.png" alt="لوگو کلینیک ارتودنسی دکتر رحیمی" className="w-10 h-10 md:w-12 md:h-12 object-contain ml-4" />
                <h3 className="text-xl md:text-2xl font-bold text-white">درمان‌ ارتودنسی با تکنیک‌های نوین</h3>
              </div>

              <ul className="text-base md:text-lg text-gray-200 leading-relaxed space-y-3">
                {services.map((service, index) => (
                  <motion.li 
                    key={index}
                    className="flex items-start"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <span className="text-brand-accent ml-2 mt-1 shrink-0">•</span>
                    <span>{service}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
