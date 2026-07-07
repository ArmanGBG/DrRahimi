'use client';

import { motion } from 'framer-motion';
import { CreditCard } from 'lucide-react';

export default function Installment() {
  return (
    <section id="installment" className="py-20 bg-brand-dark">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 hover:text-brand-accent hover:scale-105 transition-all duration-300 cursor-default">
            طرح اقساطی
          </h2>
          <div className="w-24 h-1 bg-brand-accent mx-auto"></div>
        </motion.div>

        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-brand-primary/90 via-brand-dark/80 to-brand-primary/90 backdrop-blur-md rounded-lg p-6 md:p-8 shadow-2xl border border-brand-accent/20">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-brand-accent/20 rounded-full flex items-center justify-center">
                <CreditCard className="w-8 h-8 text-brand-accent" />
              </div>
            </div>
            <p className="text-base md:text-lg text-white leading-relaxed text-center font-medium">
              «شروع به‌موقع درمان، کلید طلایی در نتیجه‌گیری موفق ارتودنسی است و مسائل مالی نباید مانع این زمان‌بندی حساس شوند. ما با درک این موضوع، ساختار پرداختی ویژه‌ای را طراحی کرده‌ایم که فشار هزینه‌های یکجا را از بین می‌برد. شما می‌توانید با استفاده از طرح تقسیط تا ۱۰ ماه، از همین امروز تحت نظر متخصص قرار گیرید و هزینه درمان را به مرور و متناسب با شرایط خود پرداخت نمایید. هدف ما، هموار کردن مسیر درمان برای شماست.»
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
