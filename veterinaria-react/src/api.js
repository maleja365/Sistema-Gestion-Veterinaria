/* ==========================================================
   Conexión con el backend Spring Boot
   - Usa el mismo "host" desde el que abriste el frontend
     (localhost o 127.0.0.1) para que la cookie de sesión funcione.
   - Si cambias el puerto del backend, cámbialo aquí.
   ========================================================== */
export const API = `http://${window.location.hostname}:8080`;

export async function api(ruta, { metodo = 'GET', cuerpo } = {}) {
  let res;
  try {
    res = await fetch(API + ruta, {
      method: metodo,
      credentials: 'include', // envía la cookie JSESSIONID
      headers: cuerpo ? { 'Content-Type': 'application/json' } : {},
      body: cuerpo ? JSON.stringify(cuerpo) : undefined
    });
  } catch (e) {
    throw new Error('No se pudo conectar con el servidor. ¿Está encendido Spring Boot en el puerto 8080?');
  }
  if (res.status === 204) return null;

  let datos = null;
  try {
    datos = await res.json();
  } catch (e) {
    /* respuesta sin cuerpo */
  }

  if (!res.ok) {
    throw new Error((datos && datos.mensaje) || 'Ocurrió un error inesperado.');
  }
  return datos;
}
