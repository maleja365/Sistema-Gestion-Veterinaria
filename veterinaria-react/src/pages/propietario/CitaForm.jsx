import { useEffect, useState } from 'react';
import Modal from '../../components/Modal.jsx';
import { api } from '../../api.js';

/** Formulario para solicitar (cita=null) o editar una cita pendiente. */
export default function CitaForm({ cita, onClose, onGuardado }) {
  const editando = Boolean(cita);
  const [mascotas, setMascotas] = useState([]);
  const [vets, setVets] = useState([]);
  const [form, setForm] = useState({
    mascotaId: cita ? String(cita.mascotaId) : '',
    veterinarioId: cita ? String(cita.veterinarioId) : '',
    fechaHora: cita ? cita.fechaHora.slice(0, 16) : '',
    motivo: cita?.motivo ?? ''
  });
  const [error, setError] = useState('');

  // Carga las mascotas del propietario y los veterinarios disponibles
  useEffect(() => {
    Promise.all([api('/api/mascotas'), api('/api/veterinarios')])
      .then(([m, v]) => {
        setMascotas(m);
        setVets(v);
        setForm((f) => ({
          ...f,
          mascotaId: f.mascotaId || String(m[0]?.id ?? ''),
          veterinarioId: f.veterinarioId || String(v[0]?.id ?? '')
        }));
      })
      .catch((e) => setError(e.message));
  }, []);

  const cambiar = (campo) => (e) => setForm({ ...form, [campo]: e.target.value });

  const guardar = async (e) => {
    e.preventDefault();
    setError('');
    const cuerpo = {
      mascotaId: Number(form.mascotaId) || null,
      veterinarioId: Number(form.veterinarioId) || null,
      fechaHora: form.fechaHora,
      motivo: form.motivo
    };
    try {
      await api(editando ? `/api/citas/${cita.id}` : '/api/citas', {
        metodo: editando ? 'PUT' : 'POST',
        cuerpo
      });
      onGuardado(editando ? 'Cita actualizada.' : 'Cita solicitada. El veterinario la confirmará.');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Modal onClose={onClose}>
      <h3>{editando ? 'Editar cita' : 'Solicitar cita'}</h3>
      {error && <div className="alerta alerta-error">{error}</div>}

      <form onSubmit={guardar}>
        <div className="fila">
          <div>
            <label>Mascota</label>
            <select value={form.mascotaId} onChange={cambiar('mascotaId')} required>
              {mascotas.length === 0 && <option value="">Primero registra una mascota</option>}
              {mascotas.map((m) => <option key={m.id} value={m.id}>{m.nombre} ({m.especie})</option>)}
            </select>
          </div>
          <div>
            <label>Veterinario</label>
            <select value={form.veterinarioId} onChange={cambiar('veterinarioId')} required>
              {vets.length === 0 && <option value="">No hay veterinarios disponibles</option>}
              {vets.map((v) => <option key={v.id} value={v.id}>Dr(a). {v.nombre}</option>)}
            </select>
          </div>
        </div>

        <label>Fecha y hora</label>
        <input type="datetime-local" value={form.fechaHora} onChange={cambiar('fechaHora')} required />

        <label>Motivo de la consulta</label>
        <textarea value={form.motivo} onChange={cambiar('motivo')} maxLength={250} required />

        <div className="cerrar-fila">
          <button type="button" className="btn btn-suave" onClick={onClose}>Cancelar</button>
          <button className="btn" type="submit">{editando ? 'Guardar cambios' : 'Solicitar cita'}</button>
        </div>
      </form>
    </Modal>
  );
}
