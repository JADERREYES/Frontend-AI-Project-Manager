import React, { useState } from 'react';
import { analyzeProject } from '../services/api';

const UploadForm = ({ onReportGenerated, onLoadingStart }) => {
  const [uploadType, setUploadType] = useState('zip');
  const [file, setFile] = useState(null);
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && !selectedFile.name.endsWith('.zip')) {
      alert('Solo archivos ZIP');
      setFile(null);
    } else {
      setFile(selectedFile);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (uploadType === 'zip' && !file) {
      alert('Selecciona un archivo ZIP');
      return;
    }
    
    if (uploadType === 'url' && !url.trim()) {
      alert('Ingresa una URL válida');
      return;
    }
    
    setLoading(true);
    onLoadingStart();
    
    const formData = new FormData();
    formData.append('uploadType', uploadType);
    
    if (uploadType === 'zip') {
      formData.append('zipFile', file);
    } else {
      formData.append('repoUrl', url.trim());
    }
    
    try {
      const result = await analyzeProject(formData);
      if (result.success && result.report) {
        onReportGenerated(result.report);
      }
    } catch (error) {
      alert('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cyber-card">
      <div className="card-header">
        <h2 className="text-xl font-bold text-cyan-400">📊 ANALIZAR CÓDIGO</h2>
      </div>
      
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="flex gap-6 mb-6">
            <label className={`cyber-radio ${uploadType === 'zip' ? 'active' : ''}`}>
              <input type="radio" name="uploadType" value="zip" checked={uploadType === 'zip'} onChange={(e) => setUploadType(e.target.value)} />
              <span>📁 SUBIR ZIP</span>
            </label>
            <label className={`cyber-radio ${uploadType === 'url' ? 'active' : ''}`}>
              <input type="radio" name="uploadType" value="url" checked={uploadType === 'url'} onChange={(e) => setUploadType(e.target.value)} />
              <span>🔗 URL REPOSITORIO</span>
            </label>
          </div>
          
          {uploadType === 'zip' ? (
            <div className="mb-6">
              <div className="cyber-upload">
                <input type="file" accept=".zip" onChange={handleFileChange} className="hidden" id="zipFile" />
                <label htmlFor="zipFile" className="cursor-pointer block">
                  <div className="text-5xl mb-3">📦</div>
                  <p className="text-cyan-400 font-mono text-sm">{file ? file.name : 'SELECCIONAR ARCHIVO ZIP'}</p>
                  <p className="text-gray-500 text-xs mt-2">ZIP hasta 50MB</p>
                </label>
              </div>
            </div>
          ) : (
            <div className="mb-6">
              <input type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://github.com/usuario/proyecto" className="cyber-input w-full" />
            </div>
          )}
          
          <button type="submit" disabled={loading} className="cyber-button w-full">
            {loading ? 'ANALIZANDO...' : '🚀 GENERAR INFORME'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UploadForm;