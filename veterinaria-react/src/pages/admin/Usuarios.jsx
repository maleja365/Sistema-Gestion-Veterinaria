import { useCallback, useEffect, useState } from 'react';
import Vacio from '../../components/Vacio.jsx';
import UsuarioForm from './UsuarioForm.jsx';
import { api } from '../../api.js';
import { useToast } from '../../context/ToastContext.jsx';

const PESTANAS = {
  veterinarios: {
    texto: '🩺 Veterinarios', singular: 'Veterinario', base: '/api/admin/veterinarios',
    vacio: 'Aún no hay veterinarios registrados.',
    aviso: ''
  },
  propietarios: {
    texto: '🐾 Propietarios', singular: 'Propietario', base: '/api/admin/propietarios',
    vacio: 'Aún no hay propietarios registrados.',
    aviso: 'Los propietarios se registran solos. Aquí puedes corregir sus datos o eliminarlos (se borran también sus mascotas, citas, historial y vacunas).'
  }
};

/** Gestión de usuarios (RF10 y RF11): veterinarios (CRUD completo) y propietarios (consultar, editar, eliminar). */
export default function Usuarios() {
  const aviso = useToast();
  const [pestana, setPestana] = useState('veterinarios');
  const [lista, setLista] = useState(null);
  const [error, setError] = useState('');
  const [formulario, setFormulario] = useState(null); // { usuario: null | objeto }
  const cfg = PESTANAS[pestana];

  const cargar = useCallback(async () => {
    setLista(null);
    try {
      setLista(await api(PESTANAS[pestana].base)); // READ
      setError('');
    } catch (e) {
      setError(e.message);
      setLista([]);
    }
  }, [pestana]);

  useEffect(() => { cargar(); }, [cargar]);

  const eliminar = async (u) => {
    const extra = pestana === 'propietarios' ? ' También se borrarán sus mascotas, citas, historial y vacunas.' : '';
    if (!confirm(`¿Eliminar a ${u.nombre}?${extra}`)) return;
    try {
      await api(`${cfg.base}/${u.id}`, { metodo: 'DELETE' }); // DELETE
      aviso(`${cfg.singular} eliminado.`);
      cargar();
    } catch (e) {
      aviso(e.message, true);
    }
  };

  const guardado = (mensaje) => {
    setFormulario(null);
    aviso(mensaje);
    cargar();
  };

  return (
    <section>
      <div className="cabecera">
        <div><span className="etiqueta">USUARIOS</span><h1>Gestionar usuarios</h1></div>
        {pestana === 'veterinarios' && (
          <button className="btn" onClick={() => setFormulario({ usuario: null })}>+ Registrar veterinario</button>
        )}
      </div>

      <div className="pestanas">
        {Object.entries(PESTANAS).map(([clave, p]) => (
          <button key={clave} className={pestana === clave ? 'activa' : ''} onClick={() => setPestana(clave)}>
            {p.texto}
          </button>
        ))}
      </div>

      <div className="tarjeta">
        {error && <div className="alerta alerta-error">{error}</div>}
        {lista === null && <p className="vacio">Cargando…</p>}
        {lista && lista.length === 0 && !error && <Vacio texto={cfg.vacio} especie="perro" />}

        {lista && lista.length > 0 && (
          <div className="tabla-wrap">
            <table>
              <thead><tr><th>Nombre</th><th>Correo</th><th>Acciones</th></tr></thead>
              <tbody>
                {lista.map((u) => (
                  <tr key={u.id}>
                    <td>{pestana === 'veterinarios' ? '🩺' : '🐾'} {u.nombre}</td>
                    <td>{u.correo}</td>
                    <td>
                      <div className="acciones-fila">
                        <button className="btn btn-sm btn-suave" onClick={() => setFormulario({ usuario: u })}>Editar</button>
                        <button className="btn btn-sm btn-peligro" onClick={() => eliminar(u)}>Eliminar</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {cfg.aviso && <p className="nota">{cfg.aviso}</p>}
      </div>

      {formulario && (
        <UsuarioForm
          key={pestana}
          usuario={formulario.usuario}
          base={cfg.base}
          singular={cfg.singular}
          onClose={() => setFormulario(null)}
          onGuardado={guardado}
        />
      )}
    </section>
  );
}
