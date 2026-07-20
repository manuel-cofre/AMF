import React from 'react';
import { Heart, Users, Globe, Shield } from 'lucide-react';

const AboutUs: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Sobre Nosotros
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Somos una organización dedicada a brindar apoyo y asesoría a personas migrantes, 
            trabajando por una comunidad más inclusiva y solidaria.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-2xl shadow-lg p-8 transform hover:scale-105 transition-all duration-300 animate-slide-left">
            <Heart className="w-12 h-12 text-orange-500 mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Misión</h2>
            <p className="text-gray-600 leading-relaxed">
              Fortalecer la integración de las personas migrantes mediante la articulación de redes de colaboración, el acompañamiento,
               la orientación y la generación de espacios de encuentro entre la comunidad migrante, las instituciones públicas, privadas, 
               la academia y la sociedad civil, promoviendo una convivencia intercultural basada en el respeto, la participación y el reconocimiento 
               del aporte que la migración realiza al desarrollo de Chile.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 transform hover:scale-105 transition-all duration-300 animate-slide-right">
            <Users className="w-12 h-12 text-red-500 mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Visión</h2>
            <p className="text-gray-600 leading-relaxed">
              Ser una organización referente en Chile por su capacidad de construir puentes de colaboración entre las personas migrantes, las instituciones
               y la sociedad, impulsando comunidades donde la diversidad cultural fortalezca la convivencia, la participación ciudadana y el desarrollo territorial.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center transform hover:scale-105 transition-all duration-300 animate-slide-up">
            <Globe className="w-10 h-10 text-orange-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">500+</h3>
            <p className="text-gray-600">Familias Atendidas</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center transform hover:scale-105 transition-all duration-300 animate-slide-up">
            <Shield className="w-10 h-10 text-red-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">100+</h3>
            <p className="text-gray-600">Casos Exitosos</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 text-center transform hover:scale-105 transition-all duration-300 animate-slide-up">
            <Heart className="w-10 h-10 text-yellow-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">50+</h3>
            <p className="text-gray-600">Voluntarios Activos</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 text-center text-white animate-fade-in">
          <h2 className="text-3xl font-bold mb-4">¡Únete a Nuestra Causa!</h2>
          <p className="text-xl mb-6">
            Juntos podemos construir un futuro mejor para todas las personas migrantes
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-orange-500 px-8 py-3 rounded-lg font-medium hover:bg-orange-50 transition-colors duration-200">
              Ser Voluntario
            </button>
            <button className="bg-orange-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors duration-200">
              Hacer Donación
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;