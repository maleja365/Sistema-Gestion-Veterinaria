import { useCallback, useEffect, useState } from 'react';
import Vacio from '../../components/Vacio.jsx';
import CitaForm from './CitaForm.jsx';
import { api } from '../../api.js';
import { useToast } from '../../context/ToastContext.jsx';
import { fmtFechaHora, imgMascota } from '../../utils.js';

/** CRUD de citas del propietario: solicitar, ver, editar (si está pendiente) y eliminar. */
export default function MisCitas() {
  const aviso = useToast();
  const [citas, setCitas] = useState(null);
  const [error, setError] = useState('');
  const [formulario, setFormulario] = useState(null); // { cita: null | objeto }

  const cargar = useCallback(async () => {
    try {
      setCitas(await api('/api/citas')); // READ
      setError('');
    } catch (e) {
      setError(e.message);
      setCitas([]);
    }
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  const eliminar = async (c) => {
    if (!confirm(`¿Eliminar la cita de ${c.mascotaNombre}?`)) return;
    try {
      await api(`/api/citas/${c.id}`, { metodo: 'DELETE' }); // DELETE
      aviso('Cita eliminada.');
      cargar();
    } catch (e) {
      aviso(e.message, true);
    }
  };

  const guardado = (mensaje) => {
    setFormulario(null);
    aviso(mensaje);
    cargar();
  };

  return (
    <section>
      <div className="cabecera">
        <div><span className="etiqueta">CITAS</span><h1>Mis citas</h1></div>
        <button className="btn" onClick={() => setFormulario({ cita: null })}>+ Solicitar cita</button>
      </div>

      <div className="tarjeta">
        {error && <div className="alerta alerta-error">{error}</div>}
        {citas === null && <p className="vacio">Cargando…</p>}
        {citas && citas.length === 0 && !error && <Vacio texto="No tienes citas todavía." especie="conejo" />}

        {citas && citas.length > 0 && (
          <div className="tabla-wrap">
            <table>
              <thead>
                <tr><th>Mascota</th><th>Veterinario</th><th>Fecha</th><th>Motivo</th><th>Estado</th><th>Acciones</th></tr>
              </thead>
              <tbody>
                {citas.map((c) => (
                  <tr key={c.id}>
                    <td><img className="mini" src={imgMascota(c.mascotaEspecie)} alt="" />{c.mascotaNombre}</td>
                    <td>Dr(a). {c.veterinarioNombre}</td>
                    <td>{fmtFechaHora(c.fechaHora)}</td>
                    <td>{c.motivo}</td>
                    <td><span className={`estado estado-${c.estado}`}>{c.estado}</span></td>
                    <td>
                      <div className="acciones-fila">
                        {c.estado === 'Pendiente' && (
                          <button className="btn btn-sm btn-suave" onClick={() => setFormulario({ cita: c })}>Editar</button>
                        )}
                        {(c.estado === 'Pendiente' || c.estado === 'Cancelada') && (
                          <button className="btn btn-sm btn-peligro" onClick={() => eliminar(c)}>Eliminar</button>
                        )}
                        {(c.estado === 'Confirmada' || c.estado === 'Atendida') && '—'}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="nota">Puedes editar una cita mientras esté pendiente y eliminar las pendientes o canceladas.</p>
      </div>

      {formulario && (
        <CitaForm cita={formulario.cita} onClose={() => setFormulario(null)} onGuardado={guardado} />
      )}
    </section>
  );
}
