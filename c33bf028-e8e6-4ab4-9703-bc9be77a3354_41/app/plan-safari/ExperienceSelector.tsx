
'use client';

import { useState } from 'react';

export default function ExperienceSelector() {
  const [selectedExperience, setSelectedExperience] = useState('sahara-desert');

  const experiences = [
    {
      id: 'sahara-desert',
      title: 'Avventura nel Deserto del Sahara',
      duration: '3-7 Giorni',
      season: 'Tutto l\'Anno',
      highlights: ['Notte sotto le stelle nel deserto', 'Trekking sui dromedari', 'Campo berbero tradizionale', 'Alba sulle dune di Erg Chebbi'],
      image: 'https://readdy.ai/api/search-image?query=Spectacular%20Sahara%20desert%20camp%20at%20night%20with%20traditional%20Berber%20tents%2C%20golden%20sand%20dunes%20under%20starry%20sky%2C%20campfire%20glowing%2C%20camel%20silhouettes%2C%20magical%20Moroccan%20desert%20experience%2C%20warm%20orange%20lighting%2C%20romantic%20adventure&width=800&height=600&seq=sahara-desert&orientation=landscape'
    },
    {
      id: 'imperial-cities',
      title: 'Tour delle Città Imperiali',
      duration: '7-10 Giorni',
      season: 'Ottobre - Aprile',
      highlights: ['Marrakech e la Medina', 'Fez e le concerie', 'Meknes e Volubilis', 'Rabat capitale moderna'],
      image: 'https://readdy.ai/api/search-image?query=Beautiful%20Moroccan%20imperial%20city%20with%20traditional%20Islamic%20architecture%2C%20ornate%20palaces%2C%20bustling%20medina%20markets%2C%20colorful%20tiles%20and%20intricate%20geometric%20patterns%2C%20ancient%20monuments%2C%20vibrant%20cultural%20heritage%2C%20authentic%20Morocco%20travel&width=800&height=600&seq=imperial-cities&orientation=landscape'
    },
    {
      id: 'atlas-mountains',
      title: 'Trekking nell\'Atlante',
      duration: '5-8 Giorni',
      season: 'Aprile - Ottobre',
      highlights: ['Scalata del Toubkal', 'Villaggi berberi tradizionali', 'Cascate di Ouzoud', 'Valli di Ourika e Imlil'],
      image: 'https://readdy.ai/api/search-image?query=Stunning%20Atlas%20Mountains%20landscape%20with%20snow-capped%20peaks%2C%20traditional%20Berber%20village%20with%20adobe%20houses%2C%20terraced%20hillsides%2C%20mountain%20trekking%20trails%2C%20dramatic%20Moroccan%20highland%20scenery%2C%20adventure%20photography&width=800&height=600&seq=atlas-mountains&orientation=landscape'
    },
    {
      id: 'coastal-culture',
      title: 'Costa Atlantica e Cultura',
      duration: '6-9 Giorni',
      season: 'Tutto l\'Anno',
      highlights: ['Essaouira città del vento', 'Casablanca moderna', 'Asilah artistica', 'Sport acquatici e relax'],
      image: 'https://readdy.ai/api/search-image?query=Beautiful%20Moroccan%20coastal%20city%20with%20white%20and%20blue%20traditional%20architecture%2C%20Atlantic%20ocean%20waves%2C%20historic%20medina%20walls%2C%20fishing%20boats%20in%20harbor%2C%20charming%20seaside%20town%20atmosphere%2C%20Mediterranean%20style%20buildings&width=800&height=600&seq=coastal-culture&orientation=landscape'
    }
  ];

  const currentExperience = experiences.find(exp => exp.id === selectedExperience);

  return (
    <section className="py-20 bg-gradient-to-b from-orange-900 to-slate-900">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6 font-serif">Scegli la Tua Avventura</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Scopri il Marocco attraverso esperienze uniche che mostrano i paesaggi più spettacolari e il ricco patrimonio culturale del paese.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Experience List */}
          <div className="space-y-6">
            {experiences.map((experience) => (
              <div
                key={experience.id}
                onClick={() => setSelectedExperience(experience.id)}
                className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                  selectedExperience === experience.id
                    ? 'bg-orange-600/20 border-2 border-orange-500'
                    : 'bg-white/5 border-2 border-white/10 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-white">{experience.title}</h3>
                  <div className={`w-4 h-4 rounded-full ${
                    selectedExperience === experience.id ? 'bg-orange-500' : 'bg-white/30'
                  }`}></div>
                </div>
                
                <div className="flex items-center gap-6 mb-4">
                  <div className="flex items-center gap-2 text-gray-300">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-time-line text-orange-400"></i>
                    </div>
                    <span>{experience.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-calendar-line text-orange-400"></i>
                    </div>
                    <span>{experience.season}</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {experience.highlights.slice(0, 2).map((highlight, index) => (
                    <span key={index} className="px-3 py-1 bg-orange-600/30 text-orange-300 rounded-full text-sm">
                      {highlight}
                    </span>
                  ))}
                  {experience.highlights.length > 2 && (
                    <span className="px-3 py-1 bg-white/10 text-gray-300 rounded-full text-sm">
                      +{experience.highlights.length - 2} altro
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Experience Details */}
          {currentExperience && (
            <div className="bg-white/5 backdrop-blur-md rounded-3xl overflow-hidden border border-white/10">
              <div className="aspect-video relative">
                <img 
                  src={currentExperience.image}
                  alt={currentExperience.title}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
              
              <div className="p-8">
                <h3 className="text-3xl font-bold text-white mb-4 font-serif">
                  {currentExperience.title}
                </h3>
                
                <div className="flex items-center gap-6 mb-6">
                  <div className="flex items-center gap-2 text-gray-300">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-time-line text-orange-400"></i>
                    </div>
                    <span className="font-medium">{currentExperience.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-300">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-calendar-line text-orange-400"></i>
                    </div>
                    <span className="font-medium">{currentExperience.season}</span>
                  </div>
                </div>
                
                <h4 className="text-xl font-semibold text-white mb-4">Punti Salienti dell'Esperienza</h4>
                <div className="space-y-3">
                  {currentExperience.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-orange-400 rounded-full flex-shrink-0"></div>
                      <span className="text-gray-300">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
