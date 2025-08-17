
'use client';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="mb-4">
              <img 
                src="https://static.readdy.ai/image/39571e3e9c9bfcd2d0e69a3afcb5379e/18d6c0e8a7af8f33857ddb3de698f31d.png" 
                alt="The Original Morocco" 
                className="h-16 w-auto"
              />
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Scopri la magia del Marocco autentico. Dal deserto del Sahara alle montagne dell'Atlante, vivi esperienze indimenticabili nella terra dei berberi.
            </p>
            <div className="flex space-x-4">
              <div className="w-8 h-8 flex items-center justify-center bg-orange-500 rounded-full cursor-pointer hover:bg-orange-600 transition-colors">
                <i className="ri-facebook-fill text-white"></i>
              </div>
              <div className="w-8 h-8 flex items-center justify-center bg-orange-500 rounded-full cursor-pointer hover:bg-orange-600 transition-colors">
                <i className="ri-instagram-line text-white"></i>
              </div>
              <div className="w-8 h-8 flex items-center justify-center bg-orange-500 rounded-full cursor-pointer hover:bg-orange-600 transition-colors">
                <i className="ri-twitter-fill text-white"></i>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contatti</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-phone-line text-orange-400"></i>
                </div>
                <span className="text-gray-300">+212 5XX XXX XXX</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-mail-line text-orange-400"></i>
                </div>
                <span className="text-gray-300">info@theoriginalmorocco.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-map-pin-line text-orange-400"></i>
                </div>
                <span className="text-gray-300">Marrakech, Marocco</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025. Tutti i diritti riservati.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-orange-400 text-sm transition-colors cursor-pointer">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-orange-400 text-sm transition-colors cursor-pointer">Termini di Servizio</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
