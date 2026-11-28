import { useState } from 'react';
import Modal from '../../components/Modal.jsx';
import PasswordInput from '../../components/PasswordInput.jsx';
import { api } from '../../api.js';

/**
 * Formulario del administrador para crear (usuario=null) o actualizar un usuario.
 * base: '/api/admin/veterinarios' o '/api/admin/propietarios'
 */
export default function UsuarioForm({ usuario, base, singular, onClose, onGuardado }) {
  const editando = Boolean(usuario);
  const [form, setForm] = useState({
    nombre: usuario?.nombre ?? '',
    correo: usuario?.correo ?? '',
    password: ''
  });
  const [error, setError] = useState('');

  const cambiar = (campo) => (e) => setForm({ ...form, [campo]: e.target.value });

  const guardar = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api(editando ? `${base}/${usuario.id}` : base, {
        metodo: editando ? 'PUT' : 'POST',
        cuerpo: form
      });
      onGuardado(editando ? `${singular} actualizado.` : `${singular} registrado.`);
    } catch (ex) {
      setError(ex.message);
    }
  };

  return (
    <Modal onClose={onClose}>
      <h3>{editando ? `Actualizar ${singular.toLowerCase()}` : `Registrar ${singular.toLowerCase()}`}</h3>
      {error && <div className="alerta alerta-error">{error}</div>}

      <form onSubmit={guardar}>
        <label>Nombre completo</label>
        <input value={form.nombre} onChange={cambiar('nombre')} maxLength={100} required />

        <label>Correo electrónico</label>
        <input type="email" value={form.correo} onChange={cambiar('correo')} maxLength={120} required />

        <label>
          {editando ? 'Nueva contraseña (déjala vacía para no cambiarla)' : 'Contraseña (mínimo 8 caracteres)'}
        </label>
        <PasswordInput
          value={form.password} onChange={cambiar('password')}
          autoComplete="new-password" required={!editando}
        />

        <div className="cerrar-fila">
          <button type="button" className="btn btn-suave" onClick={onClose}>Cancelar</button>
          <button className="btn" type="submit">Guardar</button>
        </div>
      </form>
    </Modal>
  );
}
