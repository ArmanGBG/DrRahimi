'use client';

import { useState, useEffect } from 'react';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { href: '#home', label: 'خانه', id: 'home' },
    { href: '#about', label: 'درباره ما', id: 'about' },
    { href: '#services', label: 'خدمات', id: 'services' },
    { href: '#blog', label: 'مطالب خواندنی', id: 'blog' },
    { href: '#gallery', label: 'گالری تصاویر', id: 'gallery' },
    { href: '#installment', label: 'طرح اقساطی', id: 'installment' },
    { href: '#contact', label: 'تماس با ما', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => item.id);
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed bottom-0 w-full z-50 bg-brand-dark h-14 md:h-16 flex justify-center items-center gap-3 md:gap-8 font-sans border-t border-brand-primary/50 px-2">
      {navItems.map((item) => (
        <a
          key={item.href}
          href={item.href}
          onClick={(e) => handleClick(e, item.href)}
          className={`relative overflow-hidden text-[11px] md:text-base transition-colors pb-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-brand-accent after:scale-x-0 after:origin-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-left ${
            activeSection === item.id 
              ? 'text-brand-accent after:scale-x-100' 
              : 'text-gray-400 hover:text-white'
          }`}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
