import React from 'react';
import UploadForm from '../components/UploadForm';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">
            📄 Crear Documentación
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Genera documentación técnica completa + diagramas de arquitectura a partir de un ZIP o URL de proyecto.
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <UploadForm />
      </main>

      <footer className="mt-12 border-t border-gray-200 py-4 text-center text-sm text-gray-500">
        <p>© {new Date().getFullYear()} Crear Documentación — App con IA</p>
      </footer>
    </div>
  );
};

export default Home;