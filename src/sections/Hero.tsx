'use client';

import { Instagram, Youtube, MapPin, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  const copyPhone = () => {
    navigator.clipboard.writeText('09222565833');
    alert('شماره تلفن کپی شد!');
  };

  return (
    <section id="home" className="min-h-screen flex relative overflow-hidden bg-brand-primary">
      {/* Mobile Layout: Image on top, info below */}
      <div className="flex flex-col lg:hidden w-full min-h-screen">
        {/* Mobile Hero Image */}
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative w-full h-[45vh] min-h-[320px]"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: 'url(/hero.png)' }}
          ></div>
          {/* Gradient overlay from bottom */}
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/30 via-transparent to-brand-dark/90"></div>
        </motion.div>

        {/* Mobile Info Block */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 bg-brand-dark/90 backdrop-blur-md border-t border-white/10 px-6 py-8 text-white flex flex-col justify-center"
        >
          <div className="flex flex-col items-center text-center gap-2">
            <div className="mb-4">
              <img src="/logo.png" alt="لوگو کلینیک ارتودنسی دکتر رحیمی" className="w-28 object-contain inline" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">دکتر هانیه رحیمی</h1>
            <p className="text-base sm:text-lg text-brand-accent font-medium mt-1">متخصص ارتودنسی و ناهنجاری‌های فک و صورت</p>
            <div className="flex flex-col gap-1 mt-2 text-sm text-gray-300">
              <span>دارنده بورد تخصصی ارتودنسی</span>
              <span>رتبه ۴ کشوری در آزمون تخصصی، بدون استفاده از سهمیه</span>
              <span>فارغ‌التحصیل ممتاز با رتبه برتر ورودی از دانشگاه سراسری</span>
              <span>عضو هیئت علمی دانشگاه</span>
              <span>مترجم کتب تخصصی ارتودنسی</span>
            </div>
            <p className="text-lg sm:text-xl text-white font-light italic mt-4">زیبایی لبخندت ، تخصص منه!</p>
            <div className="w-full h-[1px] bg-white/20 my-3"></div>
            
            <a 
              href="https://maps.app.goo.gl/LhLYYKN8PpK31f7T6" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-full flex flex-row items-start justify-start gap-2 text-sm text-gray-200 leading-relaxed text-right hover:text-brand-accent transition-colors"
            >
              <MapPin className="w-6 h-6 mt-1 shrink-0" />
              <div className="text-right">
                ارومیه، خیابان حسنی، رو به روی بیمارستان کوثر<br />
                ساختمان تهران پلاس، طبقه نهم
              </div>
            </a>
            
            <div className="w-full mt-3 flex items-center justify-start gap-2 text-lg font-bold text-white group">
              <Phone className="w-5 h-5 shrink-0 group-hover:text-brand-accent transition-colors" />
              <span 
                dir="ltr" 
                className="cursor-pointer hover:text-brand-accent transition-colors ml-4" 
                onClick={copyPhone}
              >
                ۰۹۲۲ ۲۵۶ ۵۸۳۳
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Desktop Layout: Side by side */}
      <div className="hidden lg:flex w-full min-h-screen">
        {/* Left Column - Info */}
        <div className="w-[45%] flex flex-col relative z-10">
          {/* Info Block */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute top-0 right-[15%] bottom-0 h-full w-[85%] z-10 bg-brand-dark/80 backdrop-blur-md border border-white/10 p-6 sm:px-10 shadow-2xl text-white"
          >
            <div className="flex flex-col justify-center items-center text-center gap-2 h-full">
              <div className="w-full text-center mb-6">
                <img src="/logo.png" alt="لوگو کلینیک ارتودنسی دکتر رحیمی" className="w-56 object-contain inline" />
              </div>
              <h1 className="text-5xl lg:text-6xl font-black text-white leading-tight">دکتر هانیه رحیمی</h1>
              <p className="text-xl text-brand-accent font-medium mt-2">متخصص ارتودنسی و ناهنجاری‌های فک و صورت</p>
              <div className="flex flex-col gap-1 mt-2 text-base text-gray-300">
                <span>دارنده بورد تخصصی ارتودنسی</span>
                <span>رتبه ۴ کشوری در آزمون تخصصی، بدون استفاده از سهمیه</span>
                <span>فارغ‌التحصیل ممتاز با رتبه برتر ورودی از دانشگاه سراسری</span>
                <span>عضو هیئت علمی دانشگاه</span>
                <span>مترجم کتب تخصصی ارتودنسی</span>
              </div>
              <p className="text-2xl text-white font-light italic mt-4">زیبایی لبخندت ، تخصص منه!</p>
              <div className="w-full h-[1px] bg-white/20 my-4"></div>
              
              <a 
                href="https://maps.app.goo.gl/LhLYYKN8PpK31f7T6" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full mt-6 flex flex-row items-start justify-start gap-2 text-sm text-gray-200 leading-relaxed text-right hover:text-brand-accent transition-colors"
              >
                <MapPin className="w-8 h-8 mt-1 shrink-0" />
                <div className="text-right">
                  ارومیه، خیابان حسنی، رو به روی بیمارستان کوثر<br />
                  ساختمان تهران پلاس، طبقه نهم
                </div>
              </a>
              
              <div className="w-full mt-4 flex items-center justify-start gap-2 text-xl font-bold text-white group">
                <Phone className="w-5 h-5 shrink-0 group-hover:text-brand-accent transition-colors" />
                <span 
                  dir="ltr" 
                  className="cursor-pointer hover:text-brand-accent transition-colors ml-4" 
                  onClick={copyPhone}
                >
                  ۰۹۲۲ ۲۵۶ ۵۸۳۳
                </span>
              </div>
            </div>
          </motion.div>

          {/* Dark Sidebar - Desktop only */}
          <div
            className="bg-brand-primary flex-1 relative"
            style={{ clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0 100%)' }}
          >
          </div>
        </div>

        {/* Right Column - Doctor Photo */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-[55%] relative bg-brand-primary"
          style={{ clipPath: 'polygon(0 0, 80% 0, 100% 100%, 0 100%)' }}
        >
          <div
            className="h-full bg-contain bg-no-repeat"
            style={{ backgroundImage: 'url(/hero.png)', backgroundPosition: '40% 10%' }}
          ></div>
        </motion.div>
      </div>

      {/* Diamond Button */}
      <motion.a 
        href="https://doctor-yab.ir/Search/45503/%d8%af%da%a9%d8%aa%d8%b1-%d9%87%d8%a7%d9%86%db%8c%d9%87-%d8%b1%d8%ad%db%8c%d9%85%db%8c/" 
        target="_blank" 
        rel="noopener noreferrer" 
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="absolute bottom-20 lg:bottom-[-2.5rem] left-[5%] z-[100] w-20 h-20 md:w-28 md:h-28 lg:w-32 lg:h-32 bg-brand-accent rotate-45 shadow-2xl hover:bg-[#FFE5B4] transition-colors duration-300 ease-in-out block"
      >
        <div className="-rotate-45 flex h-full w-full items-center justify-center">
          <span className="text-white font-bold text-center leading-tight text-xs md:text-sm">
            درخواست<br/>مشاوره
          </span>
        </div>
      </motion.a>

      {/* Social Icons */}
      <div className="fixed top-4 right-4 z-50 flex flex-row gap-3 md:flex-col md:space-y-4 md:top-auto md:bottom-24 md:right-6">
        <motion.a 
          href="https://youtube.com/@dr.hanierahimi?si=9I1F91cvAQsebBgq" 
          target="_blank" 
          rel="noopener noreferrer" 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="block w-10 h-10 md:w-12 md:h-12 bg-brand-primary rounded-full flex items-center justify-center text-white hover:bg-brand-accent transition-colors ring-2 ring-brand-accent/30"
        >
          <Youtube className="w-5 h-5 md:w-6 md:h-6" />
        </motion.a>
        <motion.a 
          href="https://www.instagram.com/dr.hanierahimi?igsh=MTZjMTV0eHFkd2F2bA==" 
          target="_blank" 
          rel="noopener noreferrer" 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="block w-10 h-10 md:w-12 md:h-12 bg-brand-primary rounded-full flex items-center justify-center text-white hover:bg-brand-accent transition-colors ring-2 ring-brand-accent/30"
        >
          <Instagram className="w-5 h-5 md:w-6 md:h-6" />
        </motion.a>
      </div>
    </section>
  );
}
