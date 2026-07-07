import Navbar from '@/sections/Navbar';
import Hero from '@/sections/Hero';
import AboutDoctor from '@/sections/AboutDoctor';
import Services from '@/sections/Services';
import Blog from '@/sections/Blog';
import Gallery from '@/sections/Gallery';
import Installment from '@/sections/Installment';
import Footer from '@/sections/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-brand-dark">
      <Navbar />
      <main>
        <Hero />
        <AboutDoctor />
        <Services />
        <Blog />
        <Gallery />
        <Installment />
      </main>
      <Footer />

      {/* Schema Markup for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Physician",
            "name": "دکتر هانیه رحیمی",
            "description": "متخصص ارتودنسی و ناهنجاری‌های فک و صورت در ارومیه",
            "medicalSpecialty": "ارتودنسی",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "خیابان حسنی، رو به روی بیمارستان کوثر، ساختمان تهران پلاس، طبقه نهم",
              "addressLocality": "ارومیه",
              "addressCountry": "IR"
            },
            "telephone": "+989222565833",
            "url": "https://drrahimi.ir",
            "openingHours": "Sa-We 16:00-20:00",
            "image": "/logo.png"
          }),
        }}
      />
    </div>
  );
}
