import { createContext, useCallback, useContext, useRef, useState } from 'react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [mensaje, setMensaje] = useState(null);
  const temporizador = useRef(null);

  /** aviso('Guardado')  o  aviso('Error...', true) */
  const aviso = useCallback((texto, esError = false) => {
    setMensaje({ texto, esError });
    clearTimeout(temporizador.current);
    temporizador.current = setTimeout(() => setMensaje(null), 4200);
  }, []);

  return (
    <ToastContext.Provider value={aviso}>
      {children}
      {mensaje && (
        <div id="aviso" className={mensaje.esError ? 'error' : ''}>
          {mensaje.texto}
        </div>
      )}
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
