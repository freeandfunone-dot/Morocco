
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${ 
      isScrolled ? 'bg-black/90 backdrop-blur-md py-3 sm:py-4' : 'bg-transparent py-4 sm:py-6'
    }`} suppressHydrationWarning={true}>
      <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between">
        <Link href="/" className="cursor-pointer hover:opacity-80 transition-opacity">
          <img 
            src="https://static.readdy.ai/image/39571e3e9c9bfcd2d0e69a3afcb5379e/81004b34fb0d5dc146d32790ce810ab8.png" 
            alt="Il Marocco Originale" 
            className="h-8 sm:h-10 md:h-12 w-auto"
          />
        </Link>

        <div className="hidden lg:flex items-center">
          <Link href="/plan-safari" className="bg-orange-600 hover:bg-orange-700 text-white px-4 xl:px-6 py-2 xl:py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 cursor-pointer shadow-lg text-sm xl:text-base whitespace-nowrap">
            Pianifica il Viaggio
          </Link>
        </div>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden text-white hover:text-orange-400 transition-colors cursor-pointer"
          suppressHydrationWarning={true}
        >
          <div className="w-6 h-6 flex items-center justify-center">
            <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-xl sm:text-2xl`}></i>
          </div>
        </button>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden bg-black/95 backdrop-blur-md px-4 sm:px-6 py-4 sm:py-6" suppressHydrationWarning={true}>
          <Link 
            href="/plan-safari" 
            className="block bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-full font-semibold transition-colors cursor-pointer text-center text-base"
            onClick={() => setIsMenuOpen(false)}
          >
            Pianifica il Viaggio
          </Link>
        </div>
      )}
    </nav>
  );
}
