import { useCallback, useEffect, useState } from 'react';
import Vacio from '../../components/Vacio.jsx';
import { api } from '../../api.js';
import { useToast } from '../../context/ToastContext.jsx';
import { fmtFechaHora, imgMascota } from '../../utils.js';

/** El veterinario consulta sus citas y las confirma, atiende o cancela. */
export default function CitasVet() {
  const aviso = useToast();
  const [citas, setCitas] = useState(null);
  const [error, setError] = useState('');

  const cargar = useCallback(async () => {
    try {
      setCitas(await api('/api/citas'));
      setError('');
    } catch (e) {
      setError(e.message);
      setCitas([]);
    }
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  const cambiarEstado = async (id, nuevo) => {
    try {
      await api(`/api/citas/${id}/estado`, { metodo: 'PATCH', cuerpo: { estado: nuevo } }); // UPDATE
      aviso(`Cita ${nuevo.toLowerCase()}.`);
      cargar();
    } catch (e) {
      aviso(e.message, true);
    }
  };

  return (
    <section>
      <div className="cabecera">
        <div><span className="etiqueta">AGENDA</span><h1>Citas asignadas</h1></div>
      </div>

      <div className="tarjeta">
        {error && <div className="alerta alerta-error">{error}</div>}
        {citas === null && <p className="vacio">Cargando…</p>}
        {citas && citas.length === 0 && !error && <Vacio texto="No tienes citas asignadas." especie="gato" />}

        {citas && citas.length > 0 && (
          <div className="tabla-wrap">
            <table>
              <thead>
                <tr><th>Mascota</th><th>Propietario</th><th>Fecha</th><th>Motivo</th><th>Estado</th><th>Acciones</th></tr>
              </thead>
              <tbody>
                {citas.map((c) => {
                  const cerrada = c.estado === 'Atendida' || c.estado === 'Cancelada';
                  return (
                    <tr key={c.id}>
                      <td><img className="mini" src={imgMascota(c.mascotaEspecie)} alt="" />{c.mascotaNombre}</td>
                      <td>{c.propietarioNombre}</td>
                      <td>{fmtFechaHora(c.fechaHora)}</td>
                      <td>{c.motivo}</td>
                      <td><span className={`estado estado-${c.estado}`}>{c.estado}</span></td>
                      <td>
                        {cerrada ? '—' : (
                          <div className="acciones-fila">
                            {c.estado === 'Pendiente' && (
                              <button className="btn btn-sm btn-suave" onClick={() => cambiarEstado(c.id, 'Confirmada')}>Confirmar</button>
                            )}
                            <button className="btn btn-sm btn-ok" onClick={() => cambiarEstado(c.id, 'Atendida')}>Atendida</button>
                            <button className="btn btn-sm btn-peligro" onClick={() => cambiarEstado(c.id, 'Cancelada')}>Cancelar</button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
