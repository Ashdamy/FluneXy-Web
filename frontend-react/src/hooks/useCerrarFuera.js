import { useEffect } from 'react'

// Cierra un panel desplegable con un clic fuera de él o con Escape. Lo usan
// los selectores de periodo, de rango de fechas y de tipo de reporte.
//   abierto: si el panel está abierto (solo escucha mientras lo está).
//   contenedor: ref del elemento que envuelve el botón y el panel.
//   cerrar: función que lo cierra.
export default function useCerrarFuera(abierto, contenedor, cerrar) {
  useEffect(() => {
    if (!abierto) return
    const alPresionar = (evento) => !contenedor.current.contains(evento.target) && cerrar()
    const alTeclear = (evento) => evento.key === 'Escape' && cerrar()
    document.addEventListener('mousedown', alPresionar)
    document.addEventListener('keydown', alTeclear)
    return () => {
      document.removeEventListener('mousedown', alPresionar)
      document.removeEventListener('keydown', alTeclear)
    }
  }, [abierto, contenedor, cerrar])
}
