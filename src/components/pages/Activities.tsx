import React from 'react';
import { BookOpen, Users, Heart, Briefcase, Home, Scale } from 'lucide-react';

const Activities: React.FC = () => {
  const activities = [
    {
      icon: Scale,
      title: 'Asesoría Legal',
      description: 'Consultas jurídicas especializadas en temas migratorios, revisión de documentos y representación legal.',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: BookOpen,
      title: 'Talleres Educativos',
      description: 'Capacitaciones sobre derechos, procesos migratorios, integración cultural y desarrollo personal.',
      color: 'from-red-500 to-orange-500'
    },
    {
      icon: Users,
      title: 'Apoyo Psicosocial',
      description: 'Acompañamiento emocional, terapia grupal y apoyo en procesos de adaptación cultural.',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Briefcase,
      title: 'Orientación Laboral',
      description: 'Búsqueda de empleo, preparación para entrevistas, certificación de competencias laborales.',
      color: 'from-orange-500 to-yellow-500'
    },
    {
      icon: Home,
      title: 'Apoyo Habitacional',
      description: 'Asistencia en búsqueda de vivienda, mediación con propietarios y apoyo en contratos de arrendamiento.',
      color: 'from-red-500 to-pink-500'
    },
    {
      icon: Heart,
      title: 'Programas Familiares',
      description: 'Reunificación familiar, apoyo a menores no acompañados y fortalecimiento de vínculos familiares.',
      color: 'from-pink-500 to-red-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Nuestras Actividades
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Desarrollamos programas integrales para apoyar a las personas migrantes 
            en su proceso de integración y desarrollo
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {activities.map((activity, index) => {
            const Icon = activity.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-8 transform hover:scale-105 transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${activity.color} flex items-center justify-center mb-6`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{activity.title}</h3>
                <p className="text-gray-600 leading-relaxed">{activity.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12 animate-fade-in">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            Programas Especiales
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="transform hover:scale-105 transition-all duration-300">
              <h3 className="text-2xl font-bold text-orange-500 mb-4">Programa de Mentorías</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Conectamos a personas recién llegadas con mentores experimentados que los guían 
                en su proceso de adaptación, ofreciendo apoyo personalizado y networking profesional.
              </p>
              <ul className="text-gray-600 space-y-2">
                <li>• Sesiones individuales de mentoría</li>
                <li>• Networking profesional</li>
                <li>• Seguimiento personalizado</li>
                <li>• Talleres de desarrollo personal</li>
              </ul>
            </div>

            <div className="transform hover:scale-105 transition-all duration-300">
              <h3 className="text-2xl font-bold text-red-500 mb-4">Programa Juvenil</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Actividades especializadas para jóvenes migrantes, enfocadas en educación, 
                desarrollo de habilidades y construcción de redes de apoyo entre pares.
              </p>
              <ul className="text-gray-600 space-y-2">
                <li>• Apoyo escolar y académico</li>
                <li>• Talleres de liderazgo juvenil</li>
                <li>• Actividades recreativas y culturales</li>
                <li>• Orientación vocacional</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 text-center text-white animate-fade-in">
          <h2 className="text-3xl font-bold mb-4">¡Participa en Nuestras Actividades!</h2>
          <p className="text-xl mb-6">
            Todas nuestras actividades son gratuitas y están abiertas a la comunidad
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-orange-500 px-8 py-3 rounded-lg font-medium hover:bg-orange-50 transition-colors duration-200">
              Ver Calendario
            </button>
            <button className="bg-orange-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-orange-700 transition-colors duration-200">
              Inscribirse
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Activities;