import React from 'react';
import { ArrowRight, Star, ShoppingBag } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <span className="text-sm opacity-90">+10,000 clientes satisfechos</span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              La mejor
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
                experiencia
              </span>
              de compra online
            </h1>
            
            <p className="text-xl opacity-90 mb-8 leading-relaxed">
              Descubre miles de productos de calidad, ofertas exclusivas y envío gratuito. 
              Tu tienda online de confianza con la mejor atención al cliente.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 flex items-center justify-center space-x-2 group">
                <ShoppingBag className="w-5 h-5" />
                <span>Explorar Productos</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-all duration-200">
                Ver Ofertas
              </button>
            </div>
            
            <div className="flex items-center space-x-8 mt-12">
              <div className="text-center">
                <div className="text-2xl font-bold">50K+</div>
                <div className="text-sm opacity-75">Productos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">24/7</div>
                <div className="text-sm opacity-75">Soporte</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">99%</div>
                <div className="text-sm opacity-75">Satisfacción</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Shopping Experience"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="absolute top-4 right-4 bg-white text-gray-900 p-4 rounded-xl shadow-lg">
              <div className="text-sm font-medium">Envío Gratis</div>
              <div className="text-xs text-gray-600">En compras +$50</div>
            </div>
            <div className="absolute bottom-4 left-4 bg-white text-gray-900 p-4 rounded-xl shadow-lg">
              <div className="text-sm font-medium">Devolución</div>
              <div className="text-xs text-gray-600">30 días gratis</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;