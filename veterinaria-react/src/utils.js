export const ESPECIES = ['Perro', 'Gato', 'Conejo', 'Loro', 'Hámster', 'Pez', 'Iguana'];

const IMAGEN_ESPECIE = {
  perro: 'perro', gato: 'gato', conejo: 'conejo',
  loro: 'loro', hamster: 'hamster', pez: 'pez', iguana: 'iguana'
};

/** Imagen según la especie (las SVG están en public/img). */
export function imgMascota(especie) {
  const limpia = (especie || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  return `/img/${IMAGEN_ESPECIE[limpia] || 'otro'}.svg`;
}

export function edad(fecha) {
  if (!fecha) return 'Edad no registrada';
  const n = new Date(fecha + 'T00:00:00');
  const h = new Date();
  let meses = (h.getFullYear() - n.getFullYear()) * 12 + h.getMonth() - n.getMonth();
  if (h.getDate() < n.getDate()) meses--;
  if (meses < 1) return 'Recién nacido';
  if (meses < 12) return `${meses} ${meses === 1 ? 'mes' : 'meses'}`;
  const a = Math.floor(meses / 12);
  return `${a} ${a === 1 ? 'año' : 'años'}`;
}

export const fmtFechaHora = (iso) =>
  new Date(iso).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' });

export const fmtFecha = (iso) =>
  iso ? new Date(iso + (iso.length === 10 ? 'T00:00:00' : '')).toLocaleDateString('es-CO', { dateStyle: 'medium' }) : '—';

/** Fecha de hoy (AAAA-MM-DD) en hora local, no en UTC. */
export const hoy = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};
