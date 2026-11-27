import { Link, useSearchParams } from 'react-router-dom'
import EncabezadoPagina from '../../componentes/EncabezadoPagina.jsx'
import SelectorRangoFechas from '../../componentes/SelectorRangoFechas.jsx'
import { delMesActual, listarHistorial, obtenerAlerta, tipoDe } from '../../datos/alertas.js'
import useClaseBody from '../../hooks/useClaseBody.js'
import useTituloPagina from '../../hooks/useTituloPagina.js'
import { formatoFecha, formatoHora } from '../../utilidades/fecha.js'

export default function HistorialAlertas() {
  useClaseBody('mod-alertas mod-alertas-historial')
  useTituloPagina('Historial de Alertas')
  // RN15.7.1: de la mas reciente a la mas antigua.
  const historial = listarHistorial()
  // RN15.7.3: filtro por rango de fechas (Figma "MOD15 · S4"). El rango va en
  // la URL (?desde=2026-05-01&hasta=2026-06-15) para conservarlo al recargar.
  const [parametros, setParametros] = useSearchParams()
  const esDia = (valor) => /^\d{4}-\d{2}-\d{2}$/.test(valor ?? '')
  const desde = esDia(parametros.get('desde')) ? parametros.get('desde') : ''
  const hasta = desde && esDia(parametros.get('hasta')) ? parametros.get('hasta') : desde
  const visibles = desde ? historial.filter((item) => item.fecha.slice(0, 10) >= desde && item.fecha.slice(0, 10) <= hasta) : historial
  const cambiarRango = (rango) => setParametros(rango.desde ? rango : {})

  return (
    <>
      <EncabezadoPagina titulo="Historial de Alertas" subtitulo="Consulta las notificaciones generadas" />
      <section className="alerta-suma alerta-suma-historial">
        <span className="alerta-suma-orb"></span>
        <div className="alerta-suma-izq">
          <span className="alerta-suma-etiqueta">Este mes</span>
          <strong className="alerta-suma-numero">{delMesActual(historial).length}</strong>
          <span className="alerta-suma-pill">Últimos 30 días</span>
        </div>
        <div className="alerta-suma-der">
          <span className="alerta-suma-total-etiqueta">Total</span>
          <strong className="alerta-suma-total">{historial.length}</strong>
        </div>
        <span className="alerta-suma-divider"></span>
      </section>
      <div className="alerta-fila-titulo">
        <h3>Alertas Generadas</h3>
        <SelectorRangoFechas desde={desde} hasta={hasta} onCambiar={cambiarRango} />
      </div>
      <section className="alerta-grid row">
        {visibles.map((item) => {
          const tipo = tipoDe(obtenerAlerta(item.alertaId))
          return (
            <div key={item.id} className="col-12 col-lg-6">
              <article className={`alerta-tarjeta ${tipo.acento}`}>
                <span className="alerta-acento"></span>
                <span className="alerta-icono"><i className={`ph ${tipo.icono}`}></i></span>
                {/* RN15.8.2: motivo, fecha y valor detectado */}
                <div className="alerta-info">
                  <h4>{item.motivo}</h4>
                  <span>{formatoFecha(item.fecha)} · {formatoHora(item.fecha)}</span>
                </div>
                <div className="alerta-medida">
                  <span className="alerta-etiqueta-medida">Valor</span>
                  <strong>{tipo.formato(item.valor)}</strong>
                </div>
                {item.notificado ? (
                  <span className="alerta-estado"><i className="alerta-punto"></i>Notificado</span>
                ) : (
                  <span className="alerta-estado alerta-estado-inactiva">Sin notificar</span>
                )}
              </article>
            </div>
          )
        })}
      </section>
      {visibles.length === 0 && <p className="alerta-sin-resultados">No hay alertas generadas en ese rango de fechas.</p>}
      <Link to="/alertas" className="alerta-boton-historial">
        <i className="ph ph-bell"></i> Ver Alertas Activas
      </Link>
    </>
  )
}
