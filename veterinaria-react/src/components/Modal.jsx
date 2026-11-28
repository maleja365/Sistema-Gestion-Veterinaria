import { useEffect, useRef } from 'react';

/** Ventana emergente basada en <dialog>. Se muestra al montarse y avisa con onClose (Esc o botón). */
export default function Modal({ children, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dlg = ref.current;
    if (dlg && !dlg.open) dlg.showModal();
  }, []);

  return (
    <dialog ref={ref} onClose={onClose}>
      {children}
    </dialog>
  );
}
