import React, { useState } from 'react';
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
    </div>
  );
}

export default App;