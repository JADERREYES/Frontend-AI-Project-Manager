import React, { useState, useEffect } from 'react';
import { planificarProyecto, mejorarProyecto } from '../services/api';
import axios from 'axios';

const ProjectPlanner = () => {
  const [nombreProyecto, setNombreProyecto] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [loading, setLoading] = useState(false);
  const [editandoEquipo, setEditandoEquipo] = useState(false);
  const [equipo, setEquipo] = useState([]);
  const [mostrarConfig, setMostrarConfig] = useState(false);
  const [configuracion, setConfiguracion] = useState({
    costoHora: 50000,
    horasPorDia: 8,
    diasPorSemana: 5,
    margenGanancia: 20
  });
  const [nuevoMiembro, setNuevoMiembro] = useState({ nombre: '', rol: '', especialidad: '' });

  // Cargar configuración guardada
  useEffect(() => {
    const configGuardada = localStorage.getItem('configuracionProyecto');
    if (configGuardada) {
      setConfiguracion(JSON.parse(configGuardada));
    }
    const equipoGuardado = localStorage.getItem('equipoDesarrollo');
    if (equipoGuardado) {
      setEquipo(JSON.parse(equipoGuardado));
    } else {
      setEquipo([
        { id: 1, nombre: 'Ana García', rol: 'Frontend Developer', especialidad: 'React, Vue, Tailwind' },
        { id: 2, nombre: 'Carlos López', rol: 'Backend Developer', especialidad: 'Node.js, Python, MongoDB' },
        { id: 3, nombre: 'María Rodríguez', rol: 'FullStack Developer', especialidad: 'MERN, PostgreSQL' },
        { id: 4, nombre: 'Juan Pérez', rol: 'DevOps Engineer', especialidad: 'Docker, AWS, CI/CD' },
        { id: 5, nombre: 'Laura Martínez', rol: 'QA Engineer', especialidad: 'Pruebas, Cypress, Jest' }
      ]);
    }
  }, []);

  const guardarConfiguracion = () => {
    localStorage.setItem('configuracionProyecto', JSON.stringify(configuracion));
    alert('✅ Configuración guardada');
    setMostrarConfig(false);
  };

  const guardarEquipo = () => {
    localStorage.setItem('equipoDesarrollo', JSON.stringify(equipo));
    setEditandoEquipo(false);
    alert('✅ Equipo actualizado');
  };

  const agregarMiembro = () => {
    if (nuevoMiembro.nombre && nuevoMiembro.rol) {
      const nuevoId = Math.max(...equipo.map(m => m.id), 0) + 1;
      setEquipo([...equipo, { ...nuevoMiembro, id: nuevoId }]);
      setNuevoMiembro({ nombre: '', rol: '', especialidad: '' });
    }
  };

  const eliminarMiembro = (id) => {
    if (confirm('¿Eliminar este miembro?')) {
      setEquipo(equipo.filter(m => m.id !== id));
    }
  };

  const actualizarMiembro = (id, campo, valor) => {
    setEquipo(equipo.map(m => m.id === id ? { ...m, [campo]: valor } : m));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nombreProyecto.trim() || !descripcion.trim()) {
      alert('Completa todos los campos');
      return;
    }
    setLoading(true);
    try {
      const result = await planificarProyecto({
        nombreProyecto: nombreProyecto,
        descripcionProyecto: descripcion,
        configuracion: configuracion,
        equipo: equipo
      });
      if (result.success && result.planificacion) {
        const newWindow = window.open();
        newWindow.document.write(result.planificacion);
        newWindow.document.close();
      }
    } catch (error) {
      alert('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleMejorar = async () => {
    if (!nombreProyecto.trim() || !descripcion.trim()) {
      alert('Primero completa los datos del proyecto');
      return;
    }
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/mejorar', {
        nombreProyecto: nombreProyecto,
        descripcionProyecto: descripcion
      });
      if (response.data.success && response.data.mejora) {
        const newWindow = window.open();
        newWindow.document.write(response.data.mejora);
        newWindow.document.close();
      }
    } catch (error) {
      alert('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const imprimirTodo = () => {
    const contenido = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>Documentación Completa - ${nombreProyecto}</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: 'Segoe UI', Arial, sans-serif; padding: 40px; background: white; color: #333; }
          .header { text-align: center; margin-bottom: 40px; border-bottom: 2px solid #333; padding-bottom: 20px; }
          h1 { color: #667eea; }
          h2 { color: #764ba2; margin-top: 30px; margin-bottom: 15px; border-left: 4px solid #667eea; padding-left: 15px; }
          table { width: 100%; border-collapse: collapse; margin: 20px 0; }
          th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
          th { background: #f5f5f5; }
          .section { margin-bottom: 30px; }
          .badge { display: inline-block; padding: 4px 12px; border-radius: 20px; font-size: 0.8em; }
          @media print {
            body { margin: 0; padding: 20px; }
            button { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>📋 DOCUMENTACIÓN COMPLETA DEL PROYECTO</h1>
          <h2>${nombreProyecto}</h2>
          <p>Fecha: ${new Date().toLocaleString()}</p>
        </div>
        
        <div class="section">
          <h2>📝 DESCRIPCIÓN DEL PROYECTO</h2>
          <p>${descripcion.replace(/\n/g, '<br>')}</p>
        </div>
        
        <div class="section">
          <h2>⚙️ CONFIGURACIÓN DEL PROYECTO</h2>
          <table>
            <tr><th>Parámetro</th><th>Valor</th></tr>
            <tr><td>Costo por hora</td><td>$${configuracion.costoHora.toLocaleString()}</td></tr>
            <tr><td>Horas por día</td><td>${configuracion.horasPorDia}</td></tr>
            <tr><td>Días por semana</td><td>${configuracion.diasPorSemana}</td></tr>
            <tr><td>Margen de ganancia</td><td>${configuracion.margenGanancia}%</td></tr>
          </table>
        </div>
        
        <div class="section">
          <h2>👥 EQUIPO DE DESARROLLO</h2>
          <table>
            <tr><th>Nombre</th><th>Rol</th><th>Especialidad</th></tr>
            ${equipo.map(m => `<tr><td>${m.nombre}</td><td>${m.rol}</td><td>${m.especialidad}</td></tr>`).join('')}
          </table>
        </div>
        
        <div class="section">
          <h2>📊 RECOMENDACIONES PARA EL ÉXITO</h2>
          <ul>
            <li>✅ Revisar la planificación semanalmente</li>
            <li>✅ Asignar tareas según especialidad</li>
            <li>✅ Realizar seguimiento diario del progreso</li>
            <li>✅ Ajustar presupuesto según necesidad</li>
            <li>✅ Documentar cambios en el proyecto</li>
          </ul>
        </div>
        
        <div class="section">
          <h2>📈 KPIs DE SEGUIMIENTO</h2>
          <table>
            <tr><th>Indicador</th><th>Meta</th><th>Estado</th></tr>
            <tr><td>Avance del proyecto</td><td>100%</td><td>En progreso</td></tr>
            <tr><td>Cumplimiento de tareas</td><td>>90%</td><td>Monitoreando</td></tr>
            <tr><td>Satisfacción del equipo</td><td>>85%</td><td>Bueno</td></tr>
            <tr><td>Calidad del código</td><td>>80%</td><td>En mejora</td></tr>
          </table>
        </div>
        
        <div class="section">
          <h2>📝 NOTAS Y OBSERVACIONES</h2>
          <p>_________________________________________________________________</p>
          <p>_________________________________________________________________</p>
          <p>_________________________________________________________________</p>
        </div>
        
        <div style="margin-top: 50px; text-align: center; font-size: 12px; color: #999;">
          Documentación generada por AI Project Manager - ${new Date().toLocaleString()}
        </div>
        
        <div style="text-align: center; margin-top: 30px;">
          <button onclick="window.print()" style="background: #667eea; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer;">🖨️ Imprimir Documentación</button>
        </div>
      </body>
      </html>
    `;
    
    const printWindow = window.open();
    printWindow.document.write(contenido);
    printWindow.document.close();
  };

  return (
    <div className="space-y-6">
      {/* Configuración */}
      <div className="cyber-card">
        <div className="card-header flex justify-between items-center">
          <h2 className="text-xl font-bold text-cyan-400">⚙️ CONFIGURACIÓN DEL PROYECTO</h2>
          <button onClick={() => setMostrarConfig(!mostrarConfig)} className="px-3 py-1 bg-cyan-500/20 rounded text-cyan-400 text-sm">
            {mostrarConfig ? 'Ocultar' : 'Mostrar'} Configuración
          </button>
        </div>
        {mostrarConfig && (
          <div className="card-body">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-400 text-sm mb-1">Costo por hora (COP)</label>
                <input type="number" value={configuracion.costoHora} onChange={(e) => setConfiguracion({...configuracion, costoHora: parseInt(e.target.value)})} className="cyber-input w-full" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Horas por día</label>
                <input type="number" value={configuracion.horasPorDia} onChange={(e) => setConfiguracion({...configuracion, horasPorDia: parseInt(e.target.value)})} className="cyber-input w-full" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Días por semana</label>
                <input type="number" value={configuracion.diasPorSemana} onChange={(e) => setConfiguracion({...configuracion, diasPorSemana: parseInt(e.target.value)})} className="cyber-input w-full" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Margen de ganancia (%)</label>
                <input type="number" value={configuracion.margenGanancia} onChange={(e) => setConfiguracion({...configuracion, margenGanancia: parseInt(e.target.value)})} className="cyber-input w-full" />
              </div>
            </div>
            <button onClick={guardarConfiguracion} className="mt-4 px-4 py-2 bg-green-500 rounded">💾 Guardar Configuración</button>
          </div>
        )}
      </div>

      {/* Planificador */}
      <div className="cyber-card">
        <div className="card-header">
          <h2 className="text-xl font-bold text-cyan-400">📋 PLANIFICAR PROYECTO</h2>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-cyan-400 text-sm mb-2">NOMBRE DEL PROYECTO</label>
              <input type="text" value={nombreProyecto} onChange={(e) => setNombreProyecto(e.target.value)} placeholder="Ej: Sistema Hospitalario" className="cyber-input w-full" required />
            </div>
            <div className="mb-6">
              <label className="block text-cyan-400 text-sm mb-2">DESCRIPCIÓN DEL PROYECTO</label>
              <textarea value={descripcion} onChange={(e) => setDescripcion(e.target.value)} placeholder="Describe detalladamente el proyecto..." rows={6} className="cyber-input w-full resize-y" required />
            </div>
            <div className="flex gap-4 flex-wrap">
              <button type="submit" disabled={loading} className="cyber-button flex-1">{loading ? 'GENERANDO...' : '🚀 GENERAR PLANIFICACIÓN'}</button>
              <button type="button" onClick={handleMejorar} disabled={loading} className="cyber-button flex-1" style={{ background: 'linear-gradient(135deg, #e74c3c, #c0392b)' }}>🔧 ANALIZAR MEJORAS</button>
              <button type="button" onClick={imprimirTodo} className="cyber-button flex-1" style={{ background: 'linear-gradient(135deg, #27ae60, #1e8449)' }}>🖨️ IMPRIMIR TODO</button>
            </div>
          </form>
        </div>
      </div>

      {/* Equipo EDITABLE */}
      <div className="cyber-card">
        <div className="card-header flex justify-between items-center">
          <h2 className="text-xl font-bold text-cyan-400">👥 EQUIPO DE DESARROLLO</h2>
          <button onClick={() => setEditandoEquipo(!editandoEquipo)} className="px-3 py-1 bg-cyan-500/20 rounded text-cyan-400 text-sm">
            {editandoEquipo ? '👁️ Ver equipo' : '✏️ Editar equipo'}
          </button>
        </div>
        <div className="card-body">
          {!editandoEquipo ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {equipo.map(m => (
                <div key={m.id} className="bg-gray-800/50 p-3 rounded-lg border border-cyan-500/20">
                  <h3 className="text-cyan-400 font-bold">👤 {m.nombre}</h3>
                  <p className="text-green-400 text-sm">{m.rol}</p>
                  <p className="text-gray-400 text-xs">{m.especialidad}</p>
                </div>
              ))}
            </div>
          ) : (
            <div>
              {equipo.map(m => (
                <div key={m.id} className="bg-gray-800/50 p-3 rounded-lg mb-2 flex gap-2 flex-wrap">
                  <input value={m.nombre} onChange={(e) => actualizarMiembro(m.id, 'nombre', e.target.value)} className="cyber-input flex-1 min-w-[120px]" />
                  <input value={m.rol} onChange={(e) => actualizarMiembro(m.id, 'rol', e.target.value)} className="cyber-input flex-1 min-w-[150px]" />
                  <input value={m.especialidad} onChange={(e) => actualizarMiembro(m.id, 'especialidad', e.target.value)} className="cyber-input flex-2 min-w-[200px]" />
                  <button onClick={() => eliminarMiembro(m.id)} className="px-2 py-1 bg-red-500/50 rounded">🗑️</button>
                </div>
              ))}
              <div className="border-t border-gray-700 pt-3 mt-3">
                <h4 className="text-cyan-400 text-sm mb-2">➕ Agregar miembro</h4>
                <div className="flex gap-2 flex-wrap">
                  <input placeholder="Nombre" value={nuevoMiembro.nombre} onChange={(e) => setNuevoMiembro({...nuevoMiembro, nombre: e.target.value})} className="cyber-input flex-1" />
                  <input placeholder="Rol" value={nuevoMiembro.rol} onChange={(e) => setNuevoMiembro({...nuevoMiembro, rol: e.target.value})} className="cyber-input flex-1" />
                  <input placeholder="Especialidad" value={nuevoMiembro.especialidad} onChange={(e) => setNuevoMiembro({...nuevoMiembro, especialidad: e.target.value})} className="cyber-input flex-2" />
                  <button onClick={agregarMiembro} className="px-3 py-1 bg-green-500/50 rounded">➕</button>
                </div>
              </div>
              <div className="flex gap-3 mt-4">
                <button onClick={guardarEquipo} className="px-4 py-2 bg-green-500 rounded">💾 Guardar</button>
                <button onClick={() => setEditandoEquipo(false)} className="px-4 py-2 bg-gray-600 rounded">❌ Cancelar</button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Ejemplo */}
      <div className="cyber-card">
        <div className="card-header">
          <h2 className="text-xl font-bold text-cyan-400">📌 EJEMPLO: SISTEMA HOSPITALARIO</h2>
        </div>
        <div className="card-body">
          <button type="button" onClick={() => {
            setNombreProyecto("Sistema Hospitalario - Gestión Integral");
            setDescripcion(`Un hospital necesita implementar un sistema para:
• Gestión de pacientes 
• Historia clínica digital
• Facturación electrónica 
• Control de citas
• Reportes y estadísticas

Problemas actuales:
• Procesos manuales → Errores
• Información dispersa → Mala atención
• Retrasos en facturación → Pérdidas económicas`);
          }} className="text-cyan-400 text-sm hover:text-cyan-300">📋 Usar este ejemplo</button>
        </div>
      </div>
    </div>
  );
};

export default ProjectPlanner;