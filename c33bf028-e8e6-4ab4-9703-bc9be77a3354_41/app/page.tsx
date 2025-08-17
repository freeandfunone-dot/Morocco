
'use client';

import { useState } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Cursor from './components/Cursor';

export default function Home() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsLoading(true);
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setIsLoading(false);
        setSubmitted(true);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-orange-900 to-slate-800" suppressHydrationWarning={true}>
      <Navigation />
      <Cursor />

      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 md:pt-24"
        style={{
          backgroundImage: `url('https://static.readdy.ai/image/39571e3e9c9bfcd2d0e69a3afcb5379e/71599c284972d4c62846caf5b2465200.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />

        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
          {/* Logo/Brand */}
          <div className="mb-6 sm:mb-8">
            <div className="flex justify-center">
              <img 
                src="https://static.readdy.ai/image/39571e3e9c9bfcd2d0e69a3afcb5379e/774454ac4330ffe4307c9db72cdbc5f0.png" 
                alt="The Original Morocco" 
                className="h-16 sm:h-20 md:h-24 w-auto"
              />
            </div>
            <div className="w-16 sm:w-20 md:w-24 h-1 bg-gradient-to-r from-orange-400 to-amber-300 mx-auto rounded-full mt-4 sm:mt-6"></div>
          </div>

          {/* Main Content */}
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 font-serif tracking-wider leading-tight">
                Originale e Straordinario
              </h1>

              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto font-light leading-relaxed">
                Il nostro nuovo sito è in arrivo. Lascia la tua email per essere il primo a scoprire le meraviglie che ti aspettano.
              </p>

              {/* Newsletter Signup */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/20 max-w-sm sm:max-w-md mx-auto mb-8 sm:mb-12">
                <h3 className="text-white font-semibold mb-4 text-base sm:text-lg">Resta aggiornato</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="La tua email"
                    className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent backdrop-blur-sm text-sm sm:text-base"
                    required
                  />
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer text-sm sm:text-base"
                  >
                    {isLoading ? 'Invio in corso...' : 'Avvisami quando sarà pronto'}
                  </button>

                  {isSubmitted && (
                    <div className="mt-4 p-3 bg-green-500/20 border border-green-400/30 rounded-lg">
                      <p className="text-green-300 text-sm">Grazie! Ti avviseremo non appena sarà pronto.</p>
                    </div>
                  )}
                </form>

                {/* Progress Indicator */}
                <div className="max-w-sm sm:max-w-md mx-auto" suppressHydrationWarning={true}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-400 text-xs sm:text-sm">Progresso sviluppo</span>
                    <span className="text-orange-400 font-semibold text-xs sm:text-sm">75%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div className="bg-gradient-to-r from-orange-500 to-orange-400 h-2 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
