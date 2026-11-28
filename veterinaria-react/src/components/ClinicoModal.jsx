import { useCallback, useEffect, useState } from 'react';
import Modal from './Modal.jsx';
import Vacio from './Vacio.jsx';
import { api } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { fmtFecha, fmtFechaHora, hoy, imgMascota } from '../utils.js';

const formVacio = (tipo) =>
  tipo === 'historial'
    ? { descripcion: '', tratamiento: '' }
    : { nombre: '', fechaAplicacion: hoy(), proximaDosis: '' };

/**
 * Historial médico (tipo="historial") o vacunas (tipo="vacunas") de una mascota.
 * editable=false  → solo consulta (propietario)
 * editable=true   → CRUD completo (veterinario): crear, editar y eliminar sus registros
 */
export default function ClinicoModal({ mascota, tipo, editable = false, onClose }) {
  const { usuario } = useAuth();
  const esHistorial = tipo === 'historial';
  const ruta = esHistorial ? 'diagnosticos' : 'vacunas';

  const [datos, setDatos] = useState(null);
  const [errorLista, setErrorLista] = useState('');
  const [editandoId, setEditandoId] = useState(null);
  const [form, setForm] = useState(formVacio(tipo));
  const [mensaje, setMensaje] = useState(null); // { texto, error }

  const cargar = useCallback(async () => {
    try {
      setDatos(await api(`/api/mascotas/${mascota.id}/${tipo}`)); // READ
      setErrorLista('');
    } catch (e) {
      setErrorLista(e.message);
    }
  }, [mascota.id, tipo]);

  useEffect(() => { cargar(); }, [cargar]);

  const cambiar = (campo) => (e) => setForm({ ...form, [campo]: e.target.value });

  const reiniciar = () => {
    setEditandoId(null);
    setForm(formVacio(tipo));
  };

  const editar = (r) => {
    setEditandoId(r.id);
    setMensaje(null);
    setForm(
      esHistorial
        ? { descripcion: r.descripcion, tratamiento: r.tratamiento || '' }
        : { nombre: r.nombre, fechaAplicacion: r.fechaAplicacion, proximaDosis: r.proximaDosis || '' }
    );
  };

  const guardar = async (e) => {
    e.preventDefault();
    setMensaje(null);
    const cuerpo = esHistorial
      ? { descripcion: form.descripcion, tratamiento: form.tratamiento }
      : {
          nombre: form.nombre,
          fechaAplicacion: form.fechaAplicacion || null,
          proximaDosis: form.proximaDosis || null
        };
    try {
      if (editandoId) {
        await api(`/api/${ruta}/${editandoId}`, { metodo: 'PUT', cuerpo }); // UPDATE
      } else {
        await api(`/api/${ruta}`, { metodo: 'POST', cuerpo: { mascotaId: mascota.id, ...cuerpo } }); // CREATE
      }
      setMensaje({ texto: editandoId ? 'Registro actualizado.' : 'Registro guardado.', error: false });
      reiniciar();
      cargar();
    } catch (ex) {
      setMensaje({ texto: ex.message, error: true });
    }
  };

  const eliminar = async (r) => {
    if (!confirm('¿Eliminar este registro?')) return;
    try {
      await api(`/api/${ruta}/${r.id}`, { metodo: 'DELETE' }); // DELETE
      setMensaje({ texto: 'Registro eliminado.', error: false });
      if (editandoId === r.id) reiniciar();
      cargar();
    } catch (ex) {
      setMensaje({ texto: ex.message, error: true });
    }
  };

  const esMio = (r) => editable && r.veterinarioId === usuario.id;

  const acciones = (r) =>
    esMio(r) && (
      <div className="acciones-fila">
        <button className="btn btn-sm btn-suave" onClick={() => editar(r)}>Editar</button>
        <button className="btn btn-sm btn-peligro" onClick={() => eliminar(r)}>Eliminar</button>
      </div>
    );

  return (
    <Modal onClose={onClose}>
      <div className="cab-dialogo">
        <img src={imgMascota(mascota.especie)} alt="" />
        <h3>{esHistorial ? 'Historial médico' : 'Vacunas'} de {mascota.nombre}</h3>
      </div>

      {errorLista && <div className="alerta alerta-error">{errorLista}</div>}
      {mensaje && <div className={`alerta ${mensaje.error ? 'alerta-error' : 'alerta-ok'}`}>{mensaje.texto}</div>}

      {datos === null && !errorLista && <p className="vacio">Cargando…</p>}
      {datos && datos.length === 0 && (
        <Vacio texto={esHistorial ? 'Todavía no hay diagnósticos.' : 'Todavía no hay vacunas registradas.'} especie="gato" />
      )}

      {datos && esHistorial && datos.map((d) => (
        <div className="registro" key={d.id}>
          <strong>{d.descripcion}</strong><br />
          {d.tratamiento && <>Tratamiento: {d.tratamiento}<br /></>}
          <small>{fmtFechaHora(d.fecha)} · Dr(a). {d.veterinarioNombre}</small>
          {acciones(d)}
        </div>
      ))}

      {datos && !esHistorial && datos.map((v) => (
        <div className="registro vac" key={v.id}>
          <strong>{v.nombre}</strong><br />
          Aplicada: {fmtFecha(v.fechaAplicacion)}
          {v.proximaDosis && <> · Próxima dosis: {fmtFecha(v.proximaDosis)}</>}<br />
          <small>Dr(a). {v.veterinarioNombre}</small>
          {acciones(v)}
        </div>
      ))}

      {editable && (
        <form onSubmit={guardar} style={{ marginTop: 14 }}>
          <h3 style={{ fontSize: '1.1rem' }}>
            {editandoId ? 'Editar registro' : esHistorial ? 'Registrar diagnóstico' : 'Registrar vacuna'}
          </h3>

          {esHistorial ? (
            <>
              <label>Diagnóstico</label>
              <textarea value={form.descripcion} onChange={cambiar('descripcion')} maxLength={500} required />
              <label>Tratamiento (opcional)</label>
              <textarea value={form.tratamiento} onChange={cambiar('tratamiento')} maxLength={500} />
            </>
          ) : (
            <>
              <label>Nombre de la vacuna</label>
              <input value={form.nombre} onChange={cambiar('nombre')} maxLength={100} required />
              <div className="fila">
                <div>
                  <label>Fecha de aplicación</label>
                  <input type="date" value={form.fechaAplicacion} onChange={cambiar('fechaAplicacion')} required />
                </div>
                <div>
                  <label>Próxima dosis (opcional)</label>
                  <input type="date" value={form.proximaDosis} onChange={cambiar('proximaDosis')} />
                </div>
              </div>
            </>
          )}

          <div className="cerrar-fila">
            {editandoId && (
              <button type="button" className="btn btn-suave" onClick={reiniciar}>Cancelar edición</button>
            )}
            <button className="btn btn-ok" type="submit">{editandoId ? 'Guardar cambios' : 'Registrar'}</button>
          </div>
        </form>
      )}

      <div className="cerrar-fila">
        <button className="btn btn-suave" onClick={onClose}>Cerrar</button>
      </div>
    </Modal>
  );
}
