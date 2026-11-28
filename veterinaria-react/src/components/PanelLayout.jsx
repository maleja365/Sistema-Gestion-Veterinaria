import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

/** Marco común de los tres paneles: menú lateral, usuario, banner y la página activa (Outlet). */
export default function PanelLayout({ etiqueta, rolTexto, links, bannerTitulo, bannerTexto }) {
  const { usuario, logout } = useAuth();

  return (
    <div className="panel">
      <aside className="lateral">
        <div className="logo">
          <img src="/img/logo.svg" alt="" />
          <span>VetCare<small>{etiqueta}</small></span>
        </div>
        <p className="menu-etiqueta">MENÚ</p>

        {links.map((l) => (
          <NavLink key={l.to} to={l.to} className={({ isActive }) => 'menu' + (isActive ? ' activo' : '')}>
            {l.texto}
          </NavLink>
        ))}

        <div className="usuario-box">
          <div className="avatar">{usuario.nombre.charAt(0).toUpperCase()}</div>
          <div>
            <strong>{usuario.nombre}</strong>
            <small>{rolTexto}</small>
          </div>
          <button className="salir" onClick={logout} title="Cerrar sesión">⏻</button>
        </div>
      </aside>

      <main className="principal">
        <div className="banner">
          <div>
            <h2>{bannerTitulo}</h2>
            <p>{bannerTexto}</p>
          </div>
          <div className="trio">
            <img src="/img/perro.svg" alt="" />
            <img src="/img/gato.svg" alt="" />
            <img src="/img/conejo.svg" alt="" />
          </div>
        </div>
        <Outlet />
      </main>
    </div>
  );
}
