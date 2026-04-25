import React from 'react';
import ReactMarkdown from 'react-markdown';

const ReportViewer = ({ report }) => {
  const downloadReport = () => {
    const blob = new Blob([report], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reporte-${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="cyber-card">
      <div className="card-header flex justify-between items-center">
        <h3 className="text-lg font-bold text-green-400 font-mono">📄 INFORME TÉCNICO</h3>
        <button onClick={downloadReport} className="px-3 py-1 bg-cyan-500/20 hover:bg-cyan-500/30 rounded text-cyan-400 text-sm">⬇️ DESCARGAR</button>
      </div>
      <div className="card-body p-4 max-h-[500px] overflow-y-auto">
        <div className="prose prose-invert prose-sm max-w-none">
          <ReactMarkdown>{report}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
};

export default ReportViewer;