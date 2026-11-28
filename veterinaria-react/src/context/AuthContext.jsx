import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../api.js';

const AuthContext = createContext(null);

export const RUTA_POR_ROL = {
  PROPIETARIO: '/propietario',
  VETERINARIO: '/veterinario',
  ADMIN: '/admin'
};

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [sesionCerrada, setSesionCerrada] = useState(false);

  // Al abrir la app, pregunta al backend si ya hay una sesión activa
  useEffect(() => {
    api('/api/auth/me')
      .then(setUsuario)
      .catch(() => setUsuario(null))
      .finally(() => setCargando(false));
  }, []);

  const login = async (correo, password) => {
    const u = await api('/api/auth/login', { metodo: 'POST', cuerpo: { correo, password } });
    setSesionCerrada(false);
    setUsuario(u);
    return u;
  };

  const logout = async () => {
    try {
      await api('/api/auth/logout', { metodo: 'POST' });
    } catch (e) {
      /* si falla igual se cierra en el frontend */
    }
    setSesionCerrada(true);
    setUsuario(null);
  };

  return (
    <AuthContext.Provider value={{ usuario, cargando, login, logout, sesionCerrada }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
