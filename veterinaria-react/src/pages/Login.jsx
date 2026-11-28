import { useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import PasswordInput from '../components/PasswordInput.jsx';
import { RUTA_POR_ROL, useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { usuario, login, sesionCerrada } = useAuth();
  const [params] = useSearchParams();
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Si ya hay sesión, lleva directo al panel del rol
  if (usuario) return <Navigate to={RUTA_POR_ROL[usuario.rol]} replace />;

  const enviar = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(correo, password); // al guardar el usuario, esta página redirige sola a su panel
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="auth">
      <section className="auth-marca">
        <span className="etiqueta">CUIDADO ANIMAL</span>
        <h1>VetCare</h1>
        <p>La salud de tus mascotas, nuestra prioridad.</p>
        <div className="trio">
          <img src="/img/perro.svg" alt="Perro" />
          <img src="/img/gato.svg" alt="Gato" />
          <img src="/img/conejo.svg" alt="Conejo" />
        </div>
      </section>

      <section className="auth-form">
        <div className="auth-caja">
          <span className="etiqueta" style={{ color: 'var(--blue-600)' }}>BIENVENIDO</span>
          <h2>Inicia sesión</h2>
          <p className="sub">Ingresa tus credenciales para continuar.</p>

          {sesionCerrada && <div className="alerta alerta-ok">Has cerrado sesión correctamente.</div>}
          {params.has('registrado') && <div className="alerta alerta-ok">¡Cuenta creada! Ya puedes iniciar sesión.</div>}
          {error && <div className="alerta alerta-error">{error}</div>}

          <form onSubmit={enviar}>
            <label htmlFor="correo">Correo electrónico</label>
            <input
              type="email" id="correo" placeholder="tucorreo@ejemplo.com" autoComplete="username"
              value={correo} onChange={(e) => setCorreo(e.target.value)} required
            />

            <label htmlFor="password">Contraseña</label>
            <PasswordInput
              id="password" placeholder="Tu contraseña" autoComplete="current-password"
              value={password} onChange={(e) => setPassword(e.target.value)} required
            />

            <button className="btn btn-block" type="submit">Ingresar →</button>
          </form>

          <p className="auth-pie">¿Eres propietario y no tienes cuenta? <Link to="/registro">Regístrate</Link></p>
        </div>
      </section>
    </main>
  );
}
