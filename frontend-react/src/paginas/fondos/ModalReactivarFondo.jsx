import ModalConfirmar from '../../componentes/ModalConfirmar.jsx'
import { TIPOS_FONDO } from '../../datos/fondos.js'
import { formatoPesos } from '../../utilidades/moneda.js'

// Figma "MOD04 · S5b · Reactivar Fondo (Modal)": el mismo modal de
// desactivar, con el icono de flechas, el boton en indigo y sin nota.
export default function ModalReactivarFondo({ fondo, onCancelar, onConfirmar }) {
  const tipo = TIPOS_FONDO[fondo.tipo]
  return (
    <ModalConfirmar
      sufijo="fondo"
      variante="modal-reactivar"
      icono={tipo.icono}
      iconoAviso="ph-arrows-clockwise"
      nombre={fondo.nombre}
      detalle={tipo.etiqueta}
      monto={formatoPesos(fondo.saldo)}
      titulo="¿Reactivar fondo?"
      descripcion={`El fondo ${fondo.nombre} volverá a estar disponible para movimientos, metas y pagos.`}
      textoConfirmar="Reactivar"
      onCancelar={onCancelar}
      onConfirmar={onConfirmar}
    />
  )
}
