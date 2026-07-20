import React, { useState } from 'react';
import { Heart, Users } from 'lucide-react';
import Navigation from './components/Navigation';
import VisitorCounter from './components/VisitorCounter';
import AboutUs from './components/pages/AboutUs';
import MissionVision from './components/pages/MissionVision';
import Activities from './components/pages/Activities';
import VolunteerForm from './components/forms/VolunteerForm';
import ImmigrationAdvice from './components/pages/ImmigrationAdvice';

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
          <div className="w-full max-w-md animate-fade-in rounded-2xl bg-white p-6 text-center shadow-2xl sm:p-8">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-orange-100">
              <Heart className="h-8 w-8 text-orange-500" aria-hidden="true" />
            </div>

            <h2
              id="volunteer-question-title"
              className="mb-3 text-3xl font-bold text-gray-900"
            >
              ¿Quieres ser voluntario?
            </h2>
            <p
              id="volunteer-question-description"
              className="mb-7 text-lg text-gray-600"
            >
              Tu tiempo y experiencia pueden hacer una gran diferencia en nuestra comunidad.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setShowVolunteerQuestion(false)}
                className="order-2 flex-1 rounded-lg border border-gray-300 px-5 py-3 font-medium text-gray-700 transition-colors hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 sm:order-1"
              >
                No, continuar
              </button>
              <button
                type="button"
                onClick={goToVolunteerForm}
                autoFocus
                className="order-1 flex flex-1 items-center justify-center rounded-lg bg-gradient-to-r from-orange-500 to-red-500 px-5 py-3 font-medium text-white shadow-md transition-all hover:from-orange-600 hover:to-red-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 sm:order-2"
              >
                <Users className="mr-2 h-5 w-5" aria-hidden="true" />
                Sí, quiero
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
