'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function PlanningForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    travelers: '',
    duration: '',
    budget: '',
    interests: [],
    startDate: '',
    endDate: '',
    accommodation: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleInterestChange = (interest) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      router.push('/grazie');
    } catch (error) {
      setSubmitStatus('Spiacenti, si è verificato un errore nell\'elaborazione della richiesta. Riprova.');
      setIsSubmitting(false);
    }
  };

  const interestOptions = [
    'Deserto del Sahara', 'Città Imperiali', 'Trekking nell\'Atlante', 'Safari nel Deserto',
    'Patrimonio Culturale', 'Tour Fotografici', 'Avventure Berbere', 'Costa Atlantica',
    'Attività Sportive', 'Esperienze Enogastronomiche', 'Corsi di Cucina', 'Relax e Benessere'
  ];

  return (
    <section id="planning-form-section" className="py-20 bg-gradient-to-b from-slate-900 to-orange-900">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6 font-serif">Progetta il Tuo Viaggio Perfetto</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Raccontaci del tuo sogno marocchino e creeremo un itinerario personalizzato che cattura la magia del deserto, dalle notti stellate del Sahara alle medine millenarie.
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/10">
          <form id="morocco-planning-form" onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Information */}
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label htmlFor="name" className="block text-white font-medium mb-3 text-lg">
                  Nome Completo
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-lg"
                  placeholder="Il tuo nome completo"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-white font-medium mb-3 text-lg">
                  Indirizzo Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-lg"
                  placeholder="tua.email@esempio.com"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label htmlFor="phone" className="block text-white font-medium mb-3 text-lg">
                  Numero di Telefono
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-lg"
                  placeholder="+39 123 456 789"
                />
              </div>

              <div>
                <label htmlFor="travelers" className="block text-white font-medium mb-3 text-lg">
                  Numero di Viaggiatori
                </label>
                <div className="relative">
                  <select
                    id="travelers"
                    name="travelers"
                    value={formData.travelers}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 pr-8 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-lg appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-slate-800">Seleziona numero di viaggiatori</option>
                    <option value="1" className="bg-slate-800">Viaggiatore Singolo</option>
                    <option value="2" className="bg-slate-800">2 Persone</option>
                    <option value="3-4" className="bg-slate-800">3-4 Persone</option>
                    <option value="5-8" className="bg-slate-800">5-8 Persone</option>
                    <option value="9+" className="bg-slate-800">9+ Persone</option>
                  </select>
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <i className="ri-arrow-down-s-line text-white text-xl"></i>
                  </div>
                </div>
              </div>
            </div>

            {/* Trip Details */}
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label htmlFor="duration" className="block text-white font-medium mb-3 text-lg">
                  Durata del Viaggio
                </label>
                <div className="relative">
                  <select
                    id="duration"
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 pr-8 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-lg appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-slate-800">Seleziona durata</option>
                    <option value="3-5 giorni" className="bg-slate-800">3-5 Giorni</option>
                    <option value="1 settimana" className="bg-slate-800">1 Settimana</option>
                    <option value="2 settimane" className="bg-slate-800">2 Settimane</option>
                    <option value="3 settimane" className="bg-slate-800">3 Settimane</option>
                    <option value="1 mese+" className="bg-slate-800">1 Mese+</option>
                  </select>
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <i className="ri-arrow-down-s-line text-white text-xl"></i>
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="budget" className="block text-white font-medium mb-3 text-lg">
                  Budget per Persona
                </label>
                <div className="relative">
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 pr-8 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-lg appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-slate-800">Seleziona fascia di budget</option>
                    <option value="€500-1.200" className="bg-slate-800">€500 - €1.200</option>
                    <option value="€1.200-2.500" className="bg-slate-800">€1.200 - €2.500</option>
                    <option value="€2.500-5.000" className="bg-slate-800">€2.500 - €5.000</option>
                    <option value="€5.000+" className="bg-slate-800">€5.000+</option>
                  </select>
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <i className="ri-arrow-down-s-line text-white text-xl"></i>
                  </div>
                </div>
              </div>
            </div>

            {/* Travel Dates */}
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label htmlFor="startDate" className="block text-white font-medium mb-3 text-lg">
                  Data di Partenza
                </label>
                <input
                  type="date"
                  id="startDate"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleInputChange}
                  required
                  className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-lg"
                />
              </div>

              <div>
                <label htmlFor="endDate" className="block text-white font-medium mb-3 text-lg">
                  Data di Ritorno
                </label>
                <input
                  type="date"
                  id="endDate"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleInputChange}
                  required
                  className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-lg"
                />
              </div>
            </div>

            {/* Interests */}
            <div>
              <label className="block text-white font-medium mb-4 text-lg">
                Cosa ti interessa di più? (Seleziona tutto ciò che si applica)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {interestOptions.map((interest) => (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => handleInterestChange(interest)}
                    className={`px-4 py-3 rounded-xl font-medium transition-all cursor-pointer whitespace-nowrap ${
                      formData.interests.includes(interest)
                        ? 'bg-orange-600 text-white border-orange-600'
                        : 'bg-white/10 text-gray-300 border-white/20 hover:bg-white/20'
                    } border`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="accommodation" className="block text-white font-medium mb-3 text-lg">
                Trattamento Richiesto
              </label>
              <div className="relative">
                <select
                  id="accommodation"
                  name="accommodation"
                  value={formData.accommodation}
                  onChange={handleInputChange}
                  className="w-full px-6 py-4 pr-8 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-lg appearance-none cursor-pointer"
                >
                  <option value="" className="bg-slate-800">Seleziona tipo di trattamento</option>
                  <option value="exclusive" className="bg-slate-800">Exclusive</option>
                  <option value="luxury" className="bg-slate-800">Luxury</option>
                  <option value="tradizionale" className="bg-slate-800">Tradizionale</option>
                  <option value="opzioni-miste" className="bg-slate-800">Opzioni Miste</option>
                  <option value="budget-friendly" className="bg-slate-800">Budget Friendly</option>
                </select>
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <i className="ri-arrow-down-s-line text-white text-xl"></i>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-white font-medium mb-3 text-lg">
                Dettagli Aggiuntivi e Richieste Speciali
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                maxLength={500}
                rows={6}
                className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all resize-none text-lg"
                placeholder="Raccontaci delle esperienze specifiche che sogni, esigenze di accessibilità, requisiti dietetici o occasioni speciali che dovremmo conoscere..."
              />
              <div className="text-right text-gray-400 text-sm mt-2">
                {formData.message.length}/500 caratteri
              </div>
            </div>

            <div className="text-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-orange-600 hover:bg-orange-700 disabled:bg-orange-800 text-white px-12 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 cursor-pointer whitespace-nowrap shadow-lg disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Creando la Tua Avventura...' : 'Crea il Mio Viaggio in Marocco'}
              </button>
            </div>

            {submitStatus && (
              <div className={`text-center p-4 rounded-xl ${
                submitStatus.includes('Grazie') 
                  ? 'bg-green-600/20 text-green-300 border border-green-500/30' 
                  : 'bg-red-600/20 text-red-300 border border-red-500/30'
              }`}>
                {submitStatus}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}