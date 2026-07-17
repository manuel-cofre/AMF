import React from 'react';
import { Target, Eye, Heart, Users, Globe, Shield } from 'lucide-react';

const MissionVision: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Misión y Visión
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conoce nuestro propósito y hacia dónde nos dirigimos como organización
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-2xl shadow-lg p-8 transform hover:scale-105 transition-all duration-300 animate-slide-left">
            <div className="flex items-center mb-6">
              <Target className="w-12 h-12 text-orange-500 mr-4" />
              <h2 className="text-3xl font-bold text-gray-800">Misión</h2>
            </div>
            <p className="text-gray-600 leading-relaxed text-lg">
              Brindar apoyo integral, asesoría legal y acompañamiento a personas migrantes 
              y sus familias, promoviendo su integración exitosa en la sociedad mediante 
              servicios de calidad, defensa de sus derechos humanos y fortalecimiento de 
              sus capacidades para construir un futuro próspero y digno.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 transform hover:scale-105 transition-all duration-300 animate-slide-right">
            <div className="flex items-center mb-6">
              <Eye className="w-12 h-12 text-red-500 mr-4" />
              <h2 className="text-3xl font-bold text-gray-800">Visión</h2>
            </div>
            <p className="text-gray-600 leading-relaxed text-lg">
              Ser la organización líder en apoyo migratorio, reconocida por nuestra 
              excelencia en el servicio, impacto social positivo y contribución a la 
              construcción de una sociedad más justa, inclusiva y solidaria donde todas 
              las personas puedan desarrollar su potencial sin importar su origen.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12 animate-fade-in">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            Nuestros Valores
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center transform hover:scale-105 transition-all duration-300">
              <Heart className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">Solidaridad</h3>
              <p className="text-gray-600">
                Trabajamos unidos para apoyar a quienes más lo necesitan
              </p>
            </div>

            <div className="text-center transform hover:scale-105 transition-all duration-300">
              <Users className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">Inclusión</h3>
              <p className="text-gray-600">
                Creemos en la diversidad y el respeto por todas las personas
              </p>
            </div>

            <div className="text-center transform hover:scale-105 transition-all duration-300">
              <Shield className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">Integridad</h3>
              <p className="text-gray-600">
                Actuamos con transparencia y honestidad en todo lo que hacemos
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 text-white animate-slide-up">
            <Globe className="w-12 h-12 mb-4" />
            <h2 className="text-2xl font-bold mb-4">Impacto Global</h2>
            <p className="text-lg leading-relaxed">
              Nuestro trabajo trasciende fronteras, creando conexiones y oportunidades 
              que benefician tanto a las comunidades de origen como a las de destino.
            </p>
          </div>

          <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl p-8 text-white animate-slide-up">
            <Target className="w-12 h-12 mb-4" />
            <h2 className="text-2xl font-bold mb-4">Compromiso</h2>
            <p className="text-lg leading-relaxed">
              Estamos comprometidos con la excelencia en nuestros servicios y el 
              mejoramiento continuo de nuestros procesos y resultados.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionVision;