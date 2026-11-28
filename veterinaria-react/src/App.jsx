import { Navigate, Route, Routes } from 'react-router-dom';
import PanelLayout from './components/PanelLayout.jsx';
import RutaProtegida from './components/RutaProtegida.jsx';
import Login from './pages/Login.jsx';
import Registro from './pages/Registro.jsx';
import Mascotas from './pages/propietario/Mascotas.jsx';
import MisCitas from './pages/propietario/MisCitas.jsx';
import CitasVet from './pages/veterinario/CitasVet.jsx';
import MascotasVet from './pages/veterinario/MascotasVet.jsx';
import Usuarios from './pages/admin/Usuarios.jsx';
import Estadisticas from './pages/admin/Estadisticas.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/registro" element={<Registro />} />

      {/* ---------- PROPIETARIO ---------- */}
      <Route
        path="/propietario"
        element={
          <RutaProtegida rol="PROPIETARIO">
            <PanelLayout
              etiqueta="PROPIETARIO" rolTexto="Propietario"
              links={[
                { to: '/propietario/mascotas', texto: '🐾 Mis mascotas' },
                { to: '/propietario/citas', texto: '📅 Mis citas' }
              ]}
              bannerTitulo="¡Hola! Cuida a tus peluditos 💙"
              bannerTexto="Registra tus mascotas, pide citas y revisa su historial médico y vacunas."
            />
          </RutaProtegida>
        }
      >
        <Route index element={<Navigate to="mascotas" replace />} />
        <Route path="mascotas" element={<Mascotas />} />
        <Route path="citas" element={<MisCitas />} />
      </Route>

      {/* ---------- VETERINARIO ---------- */}
      <Route
        path="/veterinario"
        element={
          <RutaProtegida rol="VETERINARIO">
            <PanelLayout
              etiqueta="VETERINARIO" rolTexto="Veterinario"
              links={[
                { to: '/veterinario/citas', texto: '📅 Gestionar citas' },
                { to: '/veterinario/mascotas', texto: '🐾 Mascotas e historial' }
              ]}
              bannerTitulo="Panel del veterinario 🩺"
              bannerTexto="Gestiona tus citas, registra diagnósticos y vacunas, y consulta a los pacientes."
            />
          </RutaProtegida>
        }
      >
        <Route index element={<Navigate to="citas" replace />} />
        <Route path="citas" element={<CitasVet />} />
        <Route path="mascotas" element={<MascotasVet />} />
      </Route>

      {/* ---------- ADMINISTRADOR ---------- */}
      <Route
        path="/admin"
        element={
          <RutaProtegida rol="ADMIN">
            <PanelLayout
              etiqueta="ADMINISTRADOR" rolTexto="Administrador"
              links={[
                { to: '/admin/usuarios', texto: '👥 Gestionar usuarios' },
                { to: '/admin/estadisticas', texto: '📊 Estadísticas' }
              ]}
              bannerTitulo="Panel de administración ⚙️"
              bannerTexto="Registra a los veterinarios, gestiona los usuarios y consulta las estadísticas del sistema."
            />
          </RutaProtegida>
        }
      >
        <Route index element={<Navigate to="usuarios" replace />} />
        <Route path="usuarios" element={<Usuarios />} />
        <Route path="estadisticas" element={<Estadisticas />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
