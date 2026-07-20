import React, { useState } from 'react';
import { Heart, Users } from 'lucide-react';
import Navigation from './components/Navigation';
import VisitorCounter from './components/VisitorCounter';
import AboutUs from './components/pages/AboutUs';
import MissionVision from './components/pages/MissionVision';
import Activities from './components/pages/Activities';
import VolunteerForm from './components/forms/VolunteerForm';
import ImmigrationAdvice from './components/pages/ImmigrationAdvice';
import volunteerImage from './assets/volunteers-community.png';

function App() {
  const [currentPage, setCurrentPage] = useState('nosotros');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showVolunteerQuestion, setShowVolunteerQuestion] = useState(true);

  const goToVolunteerForm = () => {
    setCurrentPage('voluntario');
    setShowVolunteerQuestion(false);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'nosotros':
        return <AboutUs />;
      case 'mision-vision':
        return <MissionVision />;
      case 'actividades':
        return <Activities />;
      case 'voluntario':
        return <VolunteerForm />;
      case 'asesoria':
        return <ImmigrationAdvice />;
      default:
        return <AboutUs />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />
      <main className="transition-all duration-300">
        {renderPage()}
      </main>
      <VisitorCounter />

      {showVolunteerQuestion && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-950/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="volunteer-question-title"
          aria-describedby="volunteer-question-description"
        >
          <div className="w-full max-w-3xl animate-fade-in overflow-hidden rounded-3xl bg-white shadow-2xl md:grid md:grid-cols-2">
            <div className="relative min-h-56 overflow-hidden md:min-h-[430px]">
              <img
                src={volunteerImage}
                alt="Grupo de voluntarios preparando cajas de ayuda comunitaria"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/55 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-left text-white">
                <span className="inline-flex items-center rounded-full bg-orange-500/90 px-3 py-1 text-sm font-bold backdrop-blur-sm">
                  <Heart className="mr-2 h-4 w-4 fill-current" aria-hidden="true" />
                  Súmate a nuestra comunidad
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-center p-6 text-left sm:p-8 md:p-10">
              <p className="mb-2 font-bold uppercase tracking-wider text-orange-500">
                Tu ayuda transforma
              </p>
              <h2
                id="volunteer-question-title"
                className="mb-4 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl"
              >
                ¿Quieres ser voluntario?
              </h2>
              <p
                id="volunteer-question-description"
                className="mb-7 text-lg leading-relaxed text-gray-600"
              >
                Comparte tu tiempo y talento. Juntos podemos crear nuevas oportunidades para
                las familias migrantes.
              </p>

              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={goToVolunteerForm}
                  autoFocus
                  className="flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-orange-500 to-red-500 px-5 py-3.5 font-bold text-white shadow-lg shadow-orange-200 transition-all hover:-translate-y-0.5 hover:from-orange-600 hover:to-red-600 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
                >
                  <Users className="mr-2 h-5 w-5" aria-hidden="true" />
                  Sí, quiero ser voluntario
                </button>
                <button
                  type="button"
                  onClick={() => setShowVolunteerQuestion(false)}
                  className="w-full rounded-xl px-5 py-3 font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
                >
                  Ahora no, continuar al sitio
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
