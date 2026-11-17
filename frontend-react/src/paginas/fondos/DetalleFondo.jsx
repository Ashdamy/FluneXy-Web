import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import EncabezadoPagina from '../../componentes/EncabezadoPagina.jsx'
import { desactivarFondo, obtenerFondo, reactivarFondo, TIPOS_FONDO } from '../../datos/fondos.js'
import { movimientosDeFondo, tituloMovimiento } from '../../datos/movimientos.js'
import useClaseBody from '../../hooks/useClaseBody.js'
import useMensaje from '../../hooks/useMensaje.js'
import useTituloPagina from '../../hooks/useTituloPagina.js'
import { MENSAJES } from '../../utilidades/mensajes.js'
import { formatoPesos } from '../../utilidades/moneda.js'
import ModalDesactivarFondo from './ModalDesactivarFondo.jsx'
import ModalReactivarFondo from './ModalReactivarFondo.jsx'

export default function DetalleFondo() {
  useClaseBody('mod-fondos')
  useTituloPagina('Detalle del Fondo')
  const navigate = useNavigate()
  const mostrarMensaje = useMensaje()
  // useParams lee la parte variable de la URL: en /fondos/2 da { id: '2' }.
  const { id } = useParams()
  const [confirmando, setConfirmando] = useState(false)

  const fondo = obtenerFondo(id)
  if (!fondo) return <Navigate to="/fondos" replace />
  const tipo = TIPOS_FONDO[fondo.tipo]
  // Salen de Movimientos: lo que se registra alli se ve aqui. El prototipo muestra los 3 ultimos.
  const movimientos = movimientosDeFondo(fondo.id)

  function confirmarDesactivar() {
    desactivarFondo(fondo.id)
    mostrarMensaje(MENSAJES.fondoDesactivado, '/fondos')
  }

  // Al reactivar se queda en el detalle, que ya muestra Editar y Desactivar.
  function confirmarReactivar() {
    reactivarFondo(fondo.id)
    setConfirmando(false)
    mostrarMensaje(MENSAJES.fondoReactivado)
  }

  return (
    <>
      <EncabezadoPagina titulo={fondo.nombre} subtitulo={`Detalle del fondo · ${tipo.etiqueta.toUpperCase()}`} />
      <section className="hero-card">
        <div className="bloque-izquierdo-hero">
          <div className="icono-hero"><i className={`ph ${tipo.icono}`}></i></div>
          <div className="info-nombre-hero">
            <h2 className="nombre-hero">{fondo.nombre}</h2>
            <span className="badge-tipo">{tipo.etiqueta}</span>
          </div>
        </div>
        <div className="contenedor-monto-hero">
          <span className="label-hero">Saldo Actual</span>
          <strong className="monto-hero">{formatoPesos(fondo.saldo)}</strong>
        </div>
        <span className={fondo.activo ? 'chip-estado' : 'chip-estado inactivo'}>
          <span className="punto"></span>
          {fondo.activo ? 'Activo' : 'Inactivo'}
        </span>
      </section>
      <section className="informacion-activo">
        <div className="grid-info">
          <div className="tile-info">
            <div className="fila-tile">
              <i className="ph ph-calendar"></i>
              <span className="tile-label">CREADO</span>
            </div>
            <strong>{fondo.creado}</strong>
          </div>
          <div className="tile-info">
            <div className="fila-tile">
              <i className="ph ph-arrows-clockwise"></i>
              <span className="tile-label">ACTUALIZACIÓN</span>
            </div>
            <strong>{fondo.actualizacion}</strong>
          </div>
          <div className="tile-info">
            <div className="fila-tile">
              <i className="ph ph-chart-bar"></i>
              <span className="tile-label">TRANSACCIONES</span>
            </div>
            <strong>{movimientos.length}</strong>
          </div>
          <div className="tile-info">
            <div className="fila-tile">
              <i className="ph ph-tag"></i>
              <span className="tile-label">CATEGORÍA</span>
            </div>
            <strong>{tipo.etiqueta}</strong>
          </div>
        </div>
      </section>
      <section className="actividad-reciente">
        <span className="seccion-label">ACTIVIDAD RECIENTE</span>
        <div className="lista-transacciones">
          {movimientos.slice(0, 3).map((movimiento) => (
            <div key={movimiento.id} className={`item-transaccion ${movimiento.tipo}`}>
              <span className="punto"></span>
              <p>{tituloMovimiento(movimiento)}</p>
              <strong>{movimiento.tipo === 'ingreso' ? '+' : '-'}{formatoPesos(movimiento.monto)}</strong>
            </div>
          ))}
        </div>
      </section>
      {/* Conflicto 19: un fondo inactivo no se edita ni se vuelve a desactivar (RN04.4.2),
          igual que los registros inactivos de los demas modulos. Solo se reactiva. */}
      {!fondo.activo && (
        <div className="acciones-detalle">
          <button type="button" className="btn-secundario boton-reactivar" onClick={() => setConfirmando(true)}>
            <i className="ph ph-arrows-clockwise"></i> Reactivar Fondo
          </button>
        </div>
      )}
      {fondo.activo && (
        <div className="acciones-detalle">
          <button type="button" className="btn-secundario" onClick={() => navigate(`/fondos/${fondo.id}/editar`)}>
            <i className="ph ph-pencil-simple"></i> Editar Fondo
          </button>
          <button type="button" className="btn-peligro" onClick={() => setConfirmando(true)}>
            <i className="ph ph-warning"></i> Desactivar Fondo
          </button>
        </div>
      )}
      {/* El mismo estado "confirmando" abre un modal u otro segun el estado del fondo. */}
      {confirmando && fondo.activo && (
        <ModalDesactivarFondo fondo={fondo} onCancelar={() => setConfirmando(false)} onConfirmar={confirmarDesactivar} />
      )}
      {confirmando && !fondo.activo && (
        <ModalReactivarFondo fondo={fondo} onCancelar={() => setConfirmando(false)} onConfirmar={confirmarReactivar} />
      )}
    </>
  )
}
