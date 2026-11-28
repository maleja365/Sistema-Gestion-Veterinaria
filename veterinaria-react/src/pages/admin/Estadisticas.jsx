import { useEffect, useState } from 'react';
import { api } from '../../api.js';

function Barras({ datos }) {
  const entradas = Object.entries(datos);
  const max = Math.max(1, ...entradas.map(([, n]) => n));
  if (!entradas.length) return <p className="sub">Sin datos todavía.</p>;
  return entradas.map(([clave, n]) => (
    <div className="barra" key={clave}>
      <span>{clave}</span>
      <div className="pista"><i style={{ width: `${(n / max) * 100}%` }} /></div>
      <em>{n}</em>
    </div>
  ));
}

export default function Estadisticas() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/api/admin/estadisticas').then(setStats).catch((e) => setError(e.message));
  }, []);

  return (
    <section>
      <div className="cabecera">
        <div><span className="etiqueta">RESUMEN</span><h1>Estadísticas</h1></div>
      </div>

      {error && <div className="alerta alerta-error">{error}</div>}
      {!stats && !error && <p className="vacio">Cargando…</p>}

      {stats && (
        <>
          <div className="kpis">
            {[
              ['Propietarios', stats.propietarios], ['Veterinarios', stats.veterinarios],
              ['Mascotas', stats.mascotas], ['Citas', stats.citas]
            ].map(([titulo, n]) => (
              <div className="kpi" key={titulo}><b>{n}</b><span>{titulo}</span></div>
            ))}
          </div>
          <div className="fila">
            <div className="tarjeta"><h3>Citas por estado</h3><Barras datos={stats.citasPorEstado} /></div>
            <div className="tarjeta"><h3>Mascotas por especie</h3><Barras datos={stats.mascotasPorEspecie} /></div>
          </div>
        </>
      )}
    </section>
  );
}
