import { Outlet } from 'react-router-dom'
import useClaseBody from '../hooks/useClaseBody.js'
import MensajeConfirmacion from './MensajeConfirmacion.jsx'

// Estructura comun de las paginas de autenticacion (sin barra lateral).
// Las 6 paginas originales tienen <body class="mod-auth"> y envuelven su
// contenido en este mismo <main>, asi que ambas cosas viven aqui.
// Con el rediseño de Figma cada pagina pone dentro su panel de marca
// (izquierda) y su formulario (derecha, en .auth-columna-formulario).
export default function LayoutPublico() {
  useClaseBody('mod-auth')
  return (
    <>
      <main className="contenedor-autenticacion">
        <Outlet />
      </main>
      {/* "¡Cuenta creada!" y "Contraseña actualizada" (HU02.1 y HU01.3). */}
      <MensajeConfirmacion />
    </>
  )
}
