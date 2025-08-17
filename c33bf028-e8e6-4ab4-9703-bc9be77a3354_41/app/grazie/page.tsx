'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import Cursor from '../components/Cursor';

export default function GraziePage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="relative min-h-screen">
      <Navigation />
      <Cursor />
      
      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url('https://readdy.ai/api/search-image?query=Beautiful%20Moroccan%20sunset%20landscape%20with%20golden%20sand%20dunes%2C%20traditional%20Berber%20camp%20with%20colorful%20tents%2C%20warm%20orange%20and%20pink%20sky%2C%20peaceful%20desert%20atmosphere%2C%20celebration%20of%20successful%20journey%20planning%2C%20magical%20Sahara%20desert%20experience&width=1920&height=1080&seq=thank-you-morocco&orientation=landscape')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60"></div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Success Icon */}
            <div className="w-24 h-24 mx-auto mb-8 bg-green-500/20 rounded-full flex items-center justify-center border-2 border-green-400">
              <div className="w-12 h-12 flex items-center justify-center">
                <i className="ri-check-line text-4xl text-green-400"></i>
              </div>
            </div>

            {/* Main Title */}
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 font-serif leading-tight">
              Grazie!
            </h1>
            
            <h2 className="text-2xl md:text-4xl font-semibold text-orange-300 mb-8">
              La Tua Avventura Marocchina Inizia Qui
            </h2>
            
            <p className="text-lg md:text-xl text-gray-200 mb-12 max-w-2xl mx-auto leading-relaxed">
              Abbiamo ricevuto la tua richiesta e stiamo già preparando un itinerario personalizzato che catturerà l'essenza del Marocco secondo i tuoi desideri.
            </p>

            {/* What Happens Next */}
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/20 mb-12">
              <h3 className="text-2xl font-bold text-white mb-8">Cosa Succede Ora?</h3>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-orange-500/20 rounded-full flex items-center justify-center">
                    <div className="w-8 h-8 flex items-center justify-center">
                      <i className="ri-search-line text-2xl text-orange-400"></i>
                    </div>
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">Analisi Personalizzata</h4>
                  <p className="text-gray-300 text-sm">Il nostro team studia le tue preferenze per creare l'itinerario perfetto</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-orange-500/20 rounded-full flex items-center justify-center">
                    <div className="w-8 h-8 flex items-center justify-center">
                      <i className="ri-phone-line text-2xl text-orange-400"></i>
                    </div>
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">Contatto Entro 24h</h4>
                  <p className="text-gray-300 text-sm">Ti contatteremo per discutere i dettagli del tuo viaggio da sogno</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-orange-500/20 rounded-full flex items-center justify-center">
                    <div className="w-8 h-8 flex items-center justify-center">
                      <i className="ri-map-line text-2xl text-orange-400"></i>
                    </div>
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">Itinerario Su Misura</h4>
                  <p className="text-gray-300 text-sm">Riceverai un programma dettagliato creato appositamente per te</p>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link 
                href="/"
                className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 cursor-pointer whitespace-nowrap shadow-lg"
              >
                Torna alla Homepage
              </Link>
              
              <Link 
                href="/plan-safari"
                className="bg-white/10 hover:bg-white/20 text-white border-2 border-white/20 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 cursor-pointer whitespace-nowrap"
              >
                Pianifica un Altro Viaggio
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-10 left-10 opacity-30">
          <div className="w-32 h-32 border border-orange-400/30 rounded-full"></div>
        </div>
        <div className="absolute top-20 right-20 opacity-20">
          <div className="w-24 h-24 border border-white/30 rounded-full"></div>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-orange-900">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h3 className="text-3xl font-bold text-white mb-8">Hai Domande?</h3>
          <p className="text-lg text-gray-300 mb-8">
            Il nostro team è sempre disponibile per aiutarti a realizzare il viaggio perfetto in Marocco.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
              <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                <i className="ri-phone-line text-2xl text-orange-400"></i>
              </div>
              <h4 className="text-white font-semibold mb-2">Chiamaci</h4>
              <p className="text-gray-300">+212 5XX XXX XXX</p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
              <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                <i className="ri-mail-line text-2xl text-orange-400"></i>
              </div>
              <h4 className="text-white font-semibold mb-2">Scrivici</h4>
              <p className="text-gray-300">info@theoriginalmorocco.com</p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
              <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                <i className="ri-time-line text-2xl text-orange-400"></i>
              </div>
              <h4 className="text-white font-semibold mb-2">Orari</h4>
              <p className="text-gray-300">Lun-Ven 9:00-18:00</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}