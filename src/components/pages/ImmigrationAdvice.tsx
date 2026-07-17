import React, { useState } from 'react';
import { Users, Baby, Briefcase, Globe, Shield, MessageCircle, ArrowRight } from 'lucide-react';
import ConsultationForm from '../forms/ConsultationForm';

const ImmigrationAdvice: React.FC = () => {
  const [showConsultationForm, setShowConsultationForm] = useState(false);

  const services = [
    {
      icon: Users,
      title: 'Reunificación Familiar',
      description: 'Apoyo en procesos de reunificación familiar, tramitación de visas para familiares y asesoría sobre requisitos legales.',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Baby,
      title: 'Niños, Niñas y Adolescentes (NNA)',
      description: 'Protección especial para menores migrantes, apoyo en procesos de custodia y representación legal especializada.',
      color: 'from-red-500 to-pink-500'
    },
    {
      icon: Briefcase,
      title: 'Visa de Trabajo',
      description: 'Orientación sobre visas laborales, permisos de trabajo y requisitos para empleadores que contratan migrantes.',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Globe,
      title: 'Recursos Globales',
      description: 'Información sobre programas internacionales, becas, oportunidades de estudio y trabajo en otros países.',
      color: 'from-green-500 to-blue-500'
    },
    {
      icon: Shield,
      title: 'Refugio y Protección Complementaria',
      description: 'Asistencia en solicitudes de asilo, protección internacional y apoyo legal para personas en situación de vulnerabilidad.',
      color: 'from-blue-500 to-purple-500'
    },
    {
      icon: MessageCircle,
      title: 'Consulta Personalizada',
      description: 'Sesiones individuales con nuestros especialistas para casos específicos y orientación personalizada.',
      color: 'from-purple-500 to-pink-500',
      isConsultation: true
    }
  ];

  if (showConsultationForm) {
    return <ConsultationForm onBack={() => setShowConsultationForm(false)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Asesoría Migratoria
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ofrecemos servicios especializados de asesoría migratoria para ayudarte 
            en tu proceso legal y administrativo
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-8 transform hover:scale-105 transition-all duration-300 animate-slide-up cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => service.isConsultation && setShowConsultationForm(true)}
              >
                <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${service.color} flex items-center justify-center mb-6`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{service.description}</p>
                {service.isConsultation && (
                  <div className="flex items-center text-orange-500 font-medium">
                    <span>Solicitar consulta</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12 animate-fade-in">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            Proceso de Asesoría
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-orange-500 font-bold text-lg">1</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Consulta Inicial</h3>
              <p className="text-gray-600 text-sm">Evaluación de tu caso y necesidades específicas</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-red-500 font-bold text-lg">2</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Análisis Legal</h3>
              <p className="text-gray-600 text-sm">Revisión detallada de documentos y opciones legales</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-yellow-500 font-bold text-lg">3</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Plan de Acción</h3>
              <p className="text-gray-600 text-sm">Desarrollo de estrategia personalizada</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-green-500 font-bold text-lg">4</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Acompañamiento</h3>
              <p className="text-gray-600 text-sm">Seguimiento continuo hasta completar el proceso</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 text-center text-white animate-fade-in">
          <h2 className="text-3xl font-bold mb-4">¿Necesitas Ayuda Legal?</h2>
          <p className="text-xl mb-6">
            Nuestros especialistas están listos para ayudarte con tu caso
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setShowConsultationForm(true)}
              className="bg-white text-orange-500 px-8 py-3 rounded-lg font-medium hover:bg-orange-50 transition-colors duration-200"
            >
              Agendar Consulta
            </button>
            <button className="bg-orange-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors duration-200">
              Llamar Ahora
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImmigrationAdvice;