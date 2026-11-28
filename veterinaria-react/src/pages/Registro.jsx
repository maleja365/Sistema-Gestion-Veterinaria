import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PasswordInput from '../components/PasswordInput.jsx';
import { api } from '../api.js';

export default function Registro() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ nombre: '', correo: '', password: '' });
  const [error, setError] = useState('');

  const cambiar = (campo) => (e) => setForm({ ...form, [campo]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api('/api/auth/registro', { metodo: 'POST', cuerpo: form });
      navigate('/?registrado=1');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="auth">
      <section className="auth-marca">
        <span className="etiqueta">ÚNETE A VETCARE</span>
        <h1>Crea tu cuenta</h1>
        <p>Registra a tus mascotas, solicita citas y consulta su historial médico y vacunas.</p>
        <div className="trio">
          <img src="/img/perro.svg" alt="Perro" />
          <img src="/img/gato.svg" alt="Gato" />
          <img src="/img/conejo.svg" alt="Conejo" />
        </div>
      </section>

      <section className="auth-form">
        <div className="auth-caja">
          <span className="etiqueta" style={{ color: 'var(--blue-600)' }}>PROPIETARIOS</span>
          <h2>Registrarse</h2>
          <p className="sub">Solo los propietarios se registran solos. Los veterinarios los crea el administrador.</p>

          {error && <div className="alerta alerta-error">{error}</div>}

          <form onSubmit={enviar}>
            <label htmlFor="nombre">Nombre completo</label>
            <input id="nombre" maxLength={100} value={form.nombre} onChange={cambiar('nombre')} required />

            <label htmlFor="correo">Correo electrónico</label>
            <input type="email" id="correo" maxLength={120} value={form.correo} onChange={cambiar('correo')} required />

            <label htmlFor="password">Contraseña (mínimo 8 caracteres)</label>
            <PasswordInput id="password" minLength={8} value={form.password} onChange={cambiar('password')} required />

            <button className="btn btn-block" type="submit">Crear cuenta</button>
          </form>

          <p className="auth-pie">¿Ya tienes cuenta? <Link to="/">Inicia sesión</Link></p>
        </div>
      </section>
    </main>
  );
}
