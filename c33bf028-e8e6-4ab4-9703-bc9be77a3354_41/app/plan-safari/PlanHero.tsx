
'use client';

import { useEffect, useRef, useState } from 'react';

export default function PlanHero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setMousePosition({ x, y });
      }
    };

    const heroElement = heroRef.current;
    if (heroElement) {
      heroElement.addEventListener('mousemove', handleMouseMove);
      return () => heroElement.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  return (
    <div 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url('https://readdy.ai/api/search-image?query=Stunning%20Sahara%20desert%20landscape%20with%20golden%20sand%20dunes%20at%20sunset%2C%20Berber%20camp%20with%20traditional%20tents%2C%20camel%20caravan%20silhouette%2C%20dramatic%20orange%20and%20red%20sky%2C%20magical%20Moroccan%20adventure%2C%20cinematic%20desert%20photography%2C%20warm%20lighting&width=1920&height=1080&seq=morocco-desert-hero&orientation=landscape')`,
        backgroundSize: 'cover',
        backgroundPosition: `${mousePosition.x}% ${mousePosition.y}%`,
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
      
      {/* Content - 居中显示 */}
      <div className="relative z-10 text-center max-w-7xl mx-auto px-6 w-full flex items-center justify-center min-h-screen">
        <div className="max-w-3xl">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 leading-tight font-serif">
            Un Viaggio nelle Emozioni
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-12 leading-relaxed max-w-2xl mx-auto">
            Dalle dune dorate del Sahara alle vette innevate dell'Atlante, dall'Oceano alle città millenarie, costruisci con noi il tuo viaggio perfetto in Marocco. Ogni dettaglio curato per un'esperienza autentica e indimenticabile.
          </p>
          
          <div className="flex justify-center">
            <button 
              onClick={() => {
                const element = document.getElementById('planning-form-section');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 cursor-pointer whitespace-nowrap shadow-lg"
            >
              Inizia a Pianificare Ora
            </button>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="w-6 h-6 flex items-center justify-center">
          <i className="ri-arrow-down-line text-2xl"></i>
        </div>
      </div>
    </div>
  );
}
