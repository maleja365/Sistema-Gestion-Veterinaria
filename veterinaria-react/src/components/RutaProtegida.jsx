import { Navigate } from 'react-router-dom';
import { RUTA_POR_ROL, useAuth } from '../context/AuthContext.jsx';

/** Solo entra quien tenga sesión y el rol correcto; si no, lo manda a su lugar. */
export default function RutaProtegida({ rol, children }) {
  const { usuario, cargando } = useAuth();

  if (cargando) return <p className="vacio">Cargando…</p>;
  if (!usuario) return <Navigate to="/" replace />;
  if (usuario.rol !== rol) return <Navigate to={RUTA_POR_ROL[usuario.rol]} replace />;
  return children;
}
