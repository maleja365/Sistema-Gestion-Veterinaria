import { useEffect, useState } from 'react';
import ClinicoModal from '../../components/ClinicoModal.jsx';
import Vacio from '../../components/Vacio.jsx';
import { api } from '../../api.js';
import { edad, imgMascota } from '../../utils.js';

/** El veterinario consulta las mascotas y gestiona (CRUD) diagnósticos y vacunas. */
export default function MascotasVet() {
  const [mascotas, setMascotas] = useState(null);
  const [error, setError] = useState('');
  const [clinico, setClinico] = useState(null); // { mascota, tipo }

  useEffect(() => {
    api('/api/mascotas')
      .then(setMascotas)
      .catch((e) => { setError(e.message); setMascotas([]); });
  }, []);

  return (
    <section>
      <div className="cabecera">
        <div><span className="etiqueta">PACIENTES</span><h1>Mascotas</h1></div>
      </div>

      {error && <div className="alerta alerta-error">{error}</div>}
      {mascotas === null && <p className="vacio">Cargando…</p>}
      {mascotas && mascotas.length === 0 && !error && (
        <Vacio texto="Todavía no hay mascotas registradas." especie="conejo" />
      )}

      <div className="mascotas">
        {mascotas?.map((m) => (
          <article className="mascota" key={m.id}>
            <img src={imgMascota(m.especie)} alt={m.especie} />
            <h4>{m.nombre}</h4>
            <div className="dato">{m.especie}{m.raza ? ' · ' + m.raza : ''}</div>
            <div className="dato">{edad(m.fechaNacimiento)} · Dueño: {m.propietarioNombre}</div>
            <div className="acciones">
              <button className="btn btn-sm btn-suave" onClick={() => setClinico({ mascota: m, tipo: 'historial' })}>Historial</button>
              <button className="btn btn-sm btn-suave" onClick={() => setClinico({ mascota: m, tipo: 'vacunas' })}>Vacunas</button>
            </div>
          </article>
        ))}
      </div>

      {clinico && (
        <ClinicoModal mascota={clinico.mascota} tipo={clinico.tipo} editable onClose={() => setClinico(null)} />
      )}
    </section>
  );
}
