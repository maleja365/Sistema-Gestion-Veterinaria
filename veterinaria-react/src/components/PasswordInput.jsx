import { useState } from 'react';

/** Campo de contraseña con botón para mostrar / ocultar. */
export default function PasswordInput(props) {
  const [ver, setVer] = useState(false);
  const titulo = ver ? 'Ocultar contraseña' : 'Mostrar contraseña';

  return (
    <div className="campo-pass">
      <input {...props} type={ver ? 'text' : 'password'} />
      <button type="button" className="ver-pass" title={titulo} aria-label={titulo} onClick={() => setVer(!ver)}>
        {ver ? '🙈' : '👁'}
      </button>
    </div>
  );
}
