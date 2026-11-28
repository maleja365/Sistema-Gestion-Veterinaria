import { useCallback, useEffect, useState } from 'react';
import ClinicoModal from '../../components/ClinicoModal.jsx';
import Vacio from '../../components/Vacio.jsx';
import MascotaForm from './MascotaForm.jsx';
import { api } from '../../api.js';
import { useToast } from '../../context/ToastContext.jsx';
import { edad, imgMascota } from '../../utils.js';

/** CRUD de mascotas del propietario + consulta de historial y vacunas. */
export default function Mascotas() {
  const aviso = useToast();
  const [mascotas, setMascotas] = useState(null);
  const [formulario, setFormulario] = useState(null); // { mascota: null | objeto }
  const [clinico, setClinico] = useState(null);       // { mascota, tipo }

  const cargar = useCallback(async () => {
    try {
      setMascotas(await api('/api/mascotas')); // READ
    } catch (e) {
      aviso(e.message, true);
      setMascotas([]);
    }
  }, [aviso]);

  useEffect(() => { cargar(); }, [cargar]);

  const eliminar = async (m) => {
    if (!confirm(`¿Eliminar a ${m.nombre}? También se borrarán sus citas, historial y vacunas.`)) return;
    try {
      await api(`/api/mascotas/${m.id}`, { metodo: 'DELETE' }); // DELETE
      aviso('Mascota eliminada.');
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
        <div><span className="etiqueta">MIS MASCOTAS</span><h1>Mi familia peluda</h1></div>
        <button className="btn" onClick={() => setFormulario({ mascota: null })}>+ Registrar mascota</button>
      </div>

      {mascotas === null && <p className="vacio">Cargando…</p>}
      {mascotas && mascotas.length === 0 && (
        <Vacio texto="Aún no has registrado mascotas. ¡Registra a la primera!" especie="perro" />
      )}

      <div className="mascotas">
        {mascotas?.map((m) => (
          <article className="mascota" key={m.id}>
            <img src={imgMascota(m.especie)} alt={m.especie} />
            <h4>{m.nombre}</h4>
            <div className="dato">{m.especie}{m.raza ? ' · ' + m.raza : ''}</div>
            <div className="dato">{edad(m.fechaNacimiento)}{m.sexo ? ' · ' + m.sexo : ''}</div>
            <div className="acciones">
              <button className="btn btn-sm btn-suave" onClick={() => setClinico({ mascota: m, tipo: 'historial' })}>Historial</button>
              <button className="btn btn-sm btn-suave" onClick={() => setClinico({ mascota: m, tipo: 'vacunas' })}>Vacunas</button>
              <button className="btn btn-sm btn-suave" onClick={() => setFormulario({ mascota: m })}>Editar</button>
              <button className="btn btn-sm btn-peligro" onClick={() => eliminar(m)}>Eliminar</button>
            </div>
          </article>
        ))}
      </div>

      {formulario && (
        <MascotaForm mascota={formulario.mascota} onClose={() => setFormulario(null)} onGuardado={guardado} />
      )}
      {clinico && (
        <ClinicoModal mascota={clinico.mascota} tipo={clinico.tipo} onClose={() => setClinico(null)} />
      )}
    </section>
  );
}
