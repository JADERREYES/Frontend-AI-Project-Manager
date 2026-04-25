import React, { useState } from 'react';
import UploadForm from './components/UploadForm';
import ReportViewer from './components/ReportViewer';
import ProjectPlanner from './components/ProjectPlanner';

function App() {
  const [currentReport, setCurrentReport] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('analyzer');

  const handleReportGenerated = (report) => {
    setCurrentReport(report);
    setIsLoading(false);
  };

  const handleLoadingStart = () => {
    setIsLoading(true);
    setCurrentReport(null);
  };

  return (
    <div className="stars-container">
      <div className="stars"></div>
      <div className="stars2"></div>
      <div className="stars3"></div>
      <div className="nebula"></div>
      
      <div className="relative z-10 min-h-screen py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-block mb-4">
              <div className="glow-container">
                <div className="hologram-ring"></div>
                <div className="hologram-core">
                  <svg className="w-12 h-12 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                  </svg>
                </div>
              </div>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent animate-title">
              AI Project Manager
            </h1>
            <p className="text-cyan-300/80 text-sm mt-2">Planificación • Análisis • Documentación • Seguimiento</p>
          </div>

          <div className="flex gap-4 mb-6 justify-center">
            <button
              onClick={() => setActiveTab('analyzer')}
              className={`px-6 py-2 rounded-lg font-mono transition-all ${activeTab === 'analyzer' ? 'bg-cyan-500 text-white shadow-lg' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
            >
              📊 Analizar Código
            </button>
            <button
              onClick={() => setActiveTab('planner')}
              className={`px-6 py-2 rounded-lg font-mono transition-all ${activeTab === 'planner' ? 'bg-cyan-500 text-white shadow-lg' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
            >
              📋 Planificar Proyecto
            </button>
          </div>

          {activeTab === 'analyzer' ? (
            <div className="space-y-6">
              <UploadForm 
                onReportGenerated={handleReportGenerated}
                onLoadingStart={handleLoadingStart}
              />
              
              {isLoading && (
                <div className="cyber-card p-8 text-center">
                  <div className="flex flex-col items-center gap-4">
                    <div className="quantum-loader"></div>
                    <p className="text-cyan-400 font-mono">ANALIZANDO PROYECTO...</p>
                  </div>
                </div>
              )}
              
              {currentReport && <ReportViewer report={currentReport} />}
            </div>
          ) : (
            <ProjectPlanner />
          )}

          <footer className="mt-10 pt-6 text-center border-t border-gray-700">
            <div className="flex justify-center gap-4 text-gray-500 text-xs font-mono">
              <span>🚀 AI Project Manager v2.0</span>
              <span>•</span>
              <span>📊 Planificación Ágil</span>
              <span>•</span>
              <span>🤖 IA</span>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default App;