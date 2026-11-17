import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

// Cuanto dura el mensaje en pantalla si nadie lo cierra. Figma no lo dice.
const DURACION_MS = 5000

const VARIANTES = {
  exito: { icono: 'ph-check-circle', rol: 'status' },
  error: { icono: 'ph-warning-circle', rol: 'alert' },
}

// Mensaje de confirmacion ("toast") de Figma: "Sistema · Mensaje de
// confirmacion", sobre Mis Metas. El prototipo HTML no lo tenia.
//
// Las paginas no lo dibujan: lo piden al navegar con useMensaje(), que deja
// el mensaje en el "state" de la ubicacion (lo mismo que ya hacia Pagos con
// su aviso). Este componente vive en LayoutApp y lee ese state.
//
// Cada navegacion tiene su propia "key". Al cerrar el mensaje se guarda esa
// key, asi el mensaje de esta navegacion no vuelve a salir; el de la
// siguiente navegacion trae otra key y si se muestra.
export default function MensajeConfirmacion() {
  const location = useLocation()
  const [cerradoEn, setCerradoEn] = useState(null)
  const mensaje = location.state?.mensaje
  const visible = Boolean(mensaje) && cerradoEn !== location.key

  // Se cierra solo despues de unos segundos. La funcion que devuelve el
  // efecto cancela el temporizador si el mensaje cambia o se cierra antes.
  useEffect(() => {
    if (!visible) return
    const temporizador = setTimeout(() => setCerradoEn(location.key), DURACION_MS)
    return () => clearTimeout(temporizador)
  }, [visible, location.key])

  if (!visible) return null
  const variante = VARIANTES[mensaje.tipo] ?? VARIANTES.exito

  return (
    <div className={`mensaje-confirmacion mensaje-${mensaje.tipo ?? 'exito'}`} role={variante.rol}>
      <span className="mensaje-icono"><i className={`ph ${variante.icono}`}></i></span>
      <div className="mensaje-textos">
        <strong>{mensaje.titulo}</strong>
        {mensaje.texto && <p>{mensaje.texto}</p>}
      </div>
      <button type="button" className="mensaje-cerrar" aria-label="Cerrar mensaje" onClick={() => setCerradoEn(location.key)}>
        <i className="ph ph-x"></i>
      </button>
    </div>
  )
}
