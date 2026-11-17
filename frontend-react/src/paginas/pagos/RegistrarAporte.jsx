import { useState } from 'react'
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import EncabezadoPagina from '../../componentes/EncabezadoPagina.jsx'
import { obtenerFondo, TIPOS_FONDO } from '../../datos/fondos.js'
import { obtenerMeta, progresoMeta } from '../../datos/metas.js'
import { errorAporte, registrarAporte } from '../../datos/pagos.js'
import useClaseBody from '../../hooks/useClaseBody.js'
import useMensaje from '../../hooks/useMensaje.js'
import useTituloPagina from '../../hooks/useTituloPagina.js'
import { MENSAJES } from '../../utilidades/mensajes.js'
import { formatoPesos, leerPesos, pesosValidos } from '../../utilidades/moneda.js'
import { CampoMonto } from './CamposPago.jsx'

export default function RegistrarAporte() {
  useClaseBody('mod-pagos')
  useTituloPagina('Registrar Aporte')
  // La meta llega en la URL: ?meta=1.
  const [parametros] = useSearchParams()
  const meta = obtenerMeta(parametros.get('meta'))

  if (!meta || !meta.activo) return <Navigate to="/metas" replace />

  // key: si la URL cambia a otra meta, React crea un formulario nuevo.
  return <FormularioAporte key={meta.id} meta={meta} />
}

// Conflicto 13: el aporte sale siempre del fondo de la meta (RN09.3.7). Para
// aportar desde otro fondo, se cambia el fondo en Editar Meta (conflicto 16).
// Diseño de Figma: "MOD11 · S3 · Registrar Aporte (Fondo fijo)" y
// "MOD11 · S3b · Registrar Aporte (Fondo inactivo)".
function FondoDeLaMeta({ fondo }) {
  return (
    <div className="fondo-pago-item fondo-fijo-aporte">
      <i className={`ph ${TIPOS_FONDO[fondo.tipo].icono}`}></i>
      <span className="info-fondo-pago">
        <strong>Fondo de la meta: {fondo.nombre} · {formatoPesos(fondo.saldo)}</strong>
        <span>El aporte siempre sale del fondo de la meta</span>
      </span>
      {fondo.activo ? (
        <span className="candado-fondo-fijo" title="No se puede cambiar aquí"><i className="ph ph-lock-simple"></i></span>
      ) : (
        <span className="chip-fondo-inactivo"><span className="punto"></span>Inactivo</span>
      )}
    </div>
  )
}

function FormularioAporte({ meta }) {
  const navigate = useNavigate()
  const mostrarMensaje = useMensaje()
  const [monto, setMonto] = useState('')

  const fondo = obtenerFondo(meta.fondoId)
  const valor = pesosValidos(monto)
  const ahorrado = `${formatoPesos(meta.montoAhorrado)} de ${formatoPesos(meta.montoObjetivo)}`

  function enviar(evento) {
    evento.preventDefault()
    // Con el fondo inactivo el boton esta deshabilitado; esto es por si acaso (RN04.4.4).
    if (!fondo.activo) return
    // noValidate en el form: la validacion se hace solo aqui, al enviar.
    const error = leerPesos(monto) > 0 ? errorAporte({ fondoId: fondo.id, monto: valor }) : 'El monto debe ser mayor a cero'
    evento.target.elements.monto.setCustomValidity(error)
    if (!evento.target.reportValidity()) return
    registrarAporte({ metaId: meta.id, fondoId: fondo.id, monto: valor })

    // Confirmacion con el impacto del aporte (HU11.2 y HU11.6).
    const despues = obtenerMeta(meta.id)
    const detalle = `${meta.nombre}: ${progresoMeta(despues)}% · ${formatoPesos(despues.montoAhorrado)} de ${formatoPesos(despues.montoObjetivo)}. Se descontó de ${fondo.nombre}.`
    mostrarMensaje(MENSAJES.aporteRegistrado(detalle), '/pagos/historial')
  }

  return (
    <>
      <EncabezadoPagina titulo="Registrar Aporte" subtitulo={`${meta.nombre} · Meta Financiera`} />
      <section className="pago-form-layout">
        <form className="pago-form-col" noValidate onSubmit={enviar}>
          <section className="snap-meta">
            <span className="icono-snap-meta"><i className="ph ph-target"></i></span>
            <div className="info-snap-meta">
              <strong>Progreso: {progresoMeta(meta)}%</strong>
              <span>Ahorrado de la meta</span>
            </div>
            <strong className="valor-snap-meta">{ahorrado}</strong>
          </section>
          <section className="form-card">
            <CampoMonto etiqueta="MONTO DEL APORTE" valor={monto} onCambiar={setMonto} placeholder="500.000" />
            <span className="etiqueta-campo">FONDO ASOCIADO</span>
            <FondoDeLaMeta fondo={fondo} />
            {!fondo.activo && (
              <div className="aviso-fondo-inactivo" role="alert">
                <span className="icono-aviso-fondo"><i className="ph ph-warning"></i></span>
                <div>
                  <strong>Fondo inactivo</strong>
                  <p>El fondo de esta meta está inactivo. Cámbialo en Editar Meta para poder aportar.</p>
                </div>
              </div>
            )}
          </section>
          <section className="acciones-formulario">
            <button type="button" className="btn-cancelar" onClick={() => navigate(`/metas/${meta.id}`)}>Cancelar</button>
            <button type="submit" className="btn-guardar" disabled={!fondo.activo}>Registrar Aporte</button>
          </section>
        </form>
        <aside className="panel-resumen-pago">
          <span className="resumen-titulo">RESUMEN DEL APORTE</span>
          <div className="resumen-icono"><i className="ph ph-target"></i></div>
          <h3>{meta.nombre}</h3>
          <p className="resumen-sub">Meta Financiera</p>
          <hr />
          <div className="resumen-fila">
            <span>Progreso actual</span>
            <strong>{progresoMeta(meta)}% · {ahorrado}</strong>
          </div>
          <div className="resumen-fila">
            <span>Progreso después de este aporte</span>
            <strong className="verde">{progresoMeta(meta, valor)}% · {formatoPesos(meta.montoAhorrado + valor)} de {formatoPesos(meta.montoObjetivo)}</strong>
          </div>
          <p className="resumen-nota">
            {fondo.activo
              ? `Al confirmar, se descontará de ${fondo.nombre} y se sumará al progreso de tu meta.`
              : 'No puedes registrar aportes mientras el fondo de la meta esté inactivo.'}
          </p>
        </aside>
      </section>
    </>
  )
}
