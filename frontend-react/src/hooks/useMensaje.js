import { useLocation, useNavigate } from 'react-router-dom'

// Muestra el mensaje de confirmacion (componente MensajeConfirmacion).
//
//   const mostrarMensaje = useMensaje()
//   mostrarMensaje({ titulo: 'Fondo creado correctamente', texto: '...' }, '/fondos')
//
// Con una ruta, navega a ella y alli sale el mensaje. Sin ruta (por ejemplo
// al desactivar desde un listado, donde no se cambia de pagina), se queda
// en la misma pagina: "replace" evita que se sume un paso al boton Atras.
// "tipo" puede ser 'exito' (por defecto) o 'error'.
export default function useMensaje() {
  const navigate = useNavigate()
  const { pathname, search } = useLocation()

  return function mostrarMensaje(mensaje, ruta) {
    const estado = { mensaje: { tipo: 'exito', ...mensaje } }
    if (ruta) navigate(ruta, { state: estado })
    else navigate(pathname + search, { replace: true, state: estado })
  }
}
