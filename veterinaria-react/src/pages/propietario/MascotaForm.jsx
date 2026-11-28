import { useState } from 'react';
import Modal from '../../components/Modal.jsx';
import { api } from '../../api.js';
import { ESPECIES } from '../../utils.js';

/** Formulario para registrar (mascota=null) o actualizar una mascota. */
export default function MascotaForm({ mascota, onClose, onGuardado }) {
  const editando = Boolean(mascota);
  const esLista = editando && ESPECIES.includes(mascota.especie);

  const [form, setForm] = useState({
    nombre: mascota?.nombre ?? '',
    especie: editando ? (esLista ? mascota.especie : 'Otro') : 'Perro',
    otra: editando && !esLista ? mascota.especie : '',
    raza: mascota?.raza ?? '',
    sexo: mascota?.sexo ?? '',
    fechaNacimiento: mascota?.fechaNacimiento ?? ''
  });
  const [error, setError] = useState('');

  const cambiar = (campo) => (e) => setForm({ ...form, [campo]: e.target.value });

  const guardar = async (e) => {
    e.preventDefault();
    setError('');
    const cuerpo = {
      nombre: form.nombre,
      especie: form.especie === 'Otro' ? form.otra.trim() : form.especie,
      raza: form.raza,
      sexo: form.sexo,
      fechaNacimiento: form.fechaNacimiento || null
    };
    try {
      await api(editando ? `/api/mascotas/${mascota.id}` : '/api/mascotas', {
        metodo: editando ? 'PUT' : 'POST',
        cuerpo
      });
      onGuardado(editando ? 'Mascota actualizada.' : 'Mascota registrada.');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Modal onClose={onClose}>
      <h3>{editando ? 'Actualizar mascota' : 'Registrar mascota'}</h3>
      {error && <div className="alerta alerta-error">{error}</div>}

      <form onSubmit={guardar}>
        <div className="fila">
          <div>
            <label>Nombre</label>
            <input value={form.nombre} onChange={cambiar('nombre')} maxLength={100} required />
          </div>
          <div>
            <label>Especie</label>
            <select value={form.especie} onChange={cambiar('especie')} required>
              <option value="Perro">🐶 Perro</option>
              <option value="Gato">🐱 Gato</option>
              <option value="Conejo">🐰 Conejo</option>
              <option value="Loro">🦜 Loro</option>
              <option value="Hámster">🐹 Hámster</option>
              <option value="Pez">🐠 Pez</option>
              <option value="Iguana">🦎 Iguana</option>
              <option value="Otro">🐾 Otro</option>
            </select>
          </div>
        </div>

        {form.especie === 'Otro' && (
          <div>
            <label>¿Qué animal es?</label>
            <input
              value={form.otra} onChange={cambiar('otra')} maxLength={50}
              placeholder="Ej: Tortuga, Cuy, Hurón..." required
            />
          </div>
        )}

        <div className="fila">
          <div>
            <label>Raza (opcional)</label>
            <input value={form.raza} onChange={cambiar('raza')} maxLength={80} />
          </div>
          <div>
            <label>Sexo</label>
            <select value={form.sexo} onChange={cambiar('sexo')}>
              <option value="">Sin especificar</option>
              <option>Macho</option>
              <option>Hembra</option>
            </select>
          </div>
        </div>

        <label>Fecha de nacimiento (opcional)</label>
        <input type="date" value={form.fechaNacimiento} onChange={cambiar('fechaNacimiento')} />

        <div className="cerrar-fila">
          <button type="button" className="btn btn-suave" onClick={onClose}>Cancelar</button>
          <button className="btn" type="submit">Guardar</button>
        </div>
      </form>
    </Modal>
  );
}
