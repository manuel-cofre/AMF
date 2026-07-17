import React, { useState, useEffect } from 'react';
import { Eye } from 'lucide-react';

const VisitorCounter: React.FC = () => {
  const [visitorCount, setVisitorCount] = useState(0);

  useEffect(() => {
  fetch('http://localhost:3001/api/visitas', {
    method: 'POST',
  })
    .then((res) => res.json())
    .then((data) => setVisitorCount(data.total))
    .catch((err) => console.error('Error al contar visita:', err));
}, []);


  return (
    <div className="fixed bottom-4 right-4 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full shadow-lg flex items-center space-x-2 animate-pulse">
      <Eye className="w-4 h-4" />
      <span className="text-sm font-medium">
        Visitantes: {visitorCount.toLocaleString()}
      </span>
    </div>
  );
};

export default VisitorCounter;