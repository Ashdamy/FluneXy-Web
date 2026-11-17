import { createPortal } from 'react-dom'
import { iconoCategoria } from '../../datos/movimientos.js'
import { tituloPlantilla } from '../../datos/plantillas.js'
import { formatoPesos } from '../../utilidades/moneda.js'

// Modal propio de Plantillas: su HTML (overlay-modal, sheet-modal,
// preview-card...) no coincide con ModalConfirmar ni con el de Movimientos.
// Su CSS cuelga de body.mod-plantillas, que pone la pagina que lo abre.
//
// Desactivar y Reactivar comparten el mismo HTML; solo cambian los textos,
// el icono y los colores (clase "modal-reactivar" en ajustes-react.css).
function ModalPlantilla({ plantilla, variante, iconoAviso, titulo, descripcion, nota, claseConfirmar, textoConfirmar, onCancelar, onConfirmar }) {
  const esIngreso = plantilla.tipo === 'ingreso'

  return createPortal(
    <div className="overlay-modal" onKeyDown={(evento) => evento.key === 'Escape' && onCancelar()}>
      <div className={variante ? `sheet-modal ${variante}` : 'sheet-modal'} role="alertdialog" aria-modal="true" aria-label={titulo}>
        <div className="preview-card">
          <div className="bloque-izq-preview">
            <div className="icono-preview"><i className={`ph ${iconoCategoria(plantilla.tipo, plantilla.categoria)}`}></i></div>
            <div className="info-preview">
              <h3>{tituloPlantilla(plantilla)}</h3>
              <span>{plantilla.categoria} · {esIngreso ? 'Ingreso' : 'Gasto'}</span>
            </div>
          </div>
          <strong className="monto-preview" style={{ color: esIngreso ? 'var(--green)' : 'var(--red)' }}>
            {esIngreso ? '+' : '-'}{formatoPesos(plantilla.monto)}
          </strong>
        </div>
        <div className="contenido-desactivar">
          <div className="icono-warning"><i className={`ph ${iconoAviso}`}></i></div>
          <h2>{titulo}</h2>
          <p className="descripcion-desactivar">{descripcion}</p>
        </div>
        <div className="caja-advertencia">
          <span className="icono-alerta"><i className="ph ph-warning"></i></span>
          <span className="texto-alerta">{nota}</span>
        </div>
        <div className="acciones-modal">
          <button type="button" className="btn-cancelar" onClick={onCancelar} autoFocus>Cancelar</button>
          <button type="button" className={claseConfirmar} onClick={onConfirmar}>{textoConfirmar}</button>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default function ModalDesactivarPlantilla({ plantilla, onCancelar, onConfirmar }) {
  return (
    <ModalPlantilla
      plantilla={plantilla}
      iconoAviso="ph-warning"
      titulo="¿Desactivar plantilla?"
      descripcion={`La plantilla ${tituloPlantilla(plantilla)} dejará de generar movimientos automáticos, pero conservará su historial de ejecuciones completo.`}
      nota="La próxima ejecución programada será cancelada. Podrás reactivar la plantilla en cualquier momento."
      claseConfirmar="btn-desactivar"
      textoConfirmar="Desactivar"
      onCancelar={onCancelar}
      onConfirmar={onConfirmar}
    />
  )
}

// Figma "MOD06 · S5b · Reactivar Plantilla (Modal)".
export function ModalReactivarPlantilla({ plantilla, onCancelar, onConfirmar }) {
  return (
    <ModalPlantilla
      plantilla={plantilla}
      variante="modal-reactivar"
      iconoAviso="ph-arrows-clockwise"
      titulo="¿Reactivar plantilla?"
      descripcion={`La plantilla ${tituloPlantilla(plantilla)} volverá a generar movimientos automáticos según su recurrencia.`}
      nota="Si la fecha fin ya pasó, tendrás que elegir una nueva fecha fin."
      claseConfirmar="btn-desactivar btn-reactivar"
      textoConfirmar="Reactivar"
      onCancelar={onCancelar}
      onConfirmar={onConfirmar}
    />
  )
}
