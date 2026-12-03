import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { valorTotalActivos } from '../../datos/activos.js'
import { flujoDelMes } from '../../datos/flujoCaja.js'
import { indiceEndeudamiento, totalPasivos } from '../../datos/pasivos.js'
import { obtenerReporte, textoPeriodo, TIPOS_REPORTE } from '../../datos/reportes.js'
import useClaseBody from '../../hooks/useClaseBody.js'
import useTituloPagina from '../../hooks/useTituloPagina.js'
import { formatoFecha } from '../../utilidades/fecha.js'
import { formatoPesos } from '../../utilidades/moneda.js'

// Una seccion con titulo y lineas "nombre · valor" (vp-doc-fila del prototipo).
function Fila({ titulo, lineas }) {
  return (
    <section className="vp-doc-fila">
      <span className="vp-doc-label">{titulo}</span>
      {lineas.map(([nombre, valor, color]) => (
        <div key={nombre} className="vp-doc-linea"><span>{nombre}</span><strong className={color}>{valor}</strong></div>
      ))}
    </section>
  )
}

const NIVELES = { bajo: ['Bajo', 'verde'], moderado: ['Moderado', 'ambar'], alto: ['Alto', 'rojo'] }
const conSigno = (signo, monto) => (monto > 0 ? signo : '') + formatoPesos(monto)

// Contenido de cada tipo. Balance del prototipo; Flujo de Caja e Indicadores de
// Figma "MOD16 · S2b" y "S2c". Los valores salen de los mismos calculos de sus
// pantallas (RN16.7.1 y RN16.7.4) y del periodo del reporte.
function contenido(reporte) {
  const endeudamiento = indiceEndeudamiento()
  const porcentaje = `${endeudamiento.porcentaje.toFixed(1)}%`
  if (reporte.tipo === 'FLUJOCAJA') {
    const f = flujoDelMes(reporte.periodo)
    return {
      resumen: ['Saldo proyectado al cierre', formatoPesos(f.saldo), f.saldo >= 0 ? 'Positivo' : 'Negativo'],
      filas: [
        ['INGRESOS', [['Ingresos estimados', conSigno('+', f.ingresos), 'verde']]],
        ['EGRESOS', [['Gastos estimados', conSigno('-', f.gastos), 'rojo']]],
        ['COMPROMISOS', [['Cuotas de deuda', conSigno('-', f.cuotasDeuda)], ['Aportes a metas', conSigno('-', f.ahorroMetas)]]],
      ],
    }
  }
  if (reporte.tipo === 'INDICADORES') {
    // ponytail: valores fijos del prototipo salvo el endeudamiento (conflictos 21 y 24)
    const [nivel, color] = NIVELES[endeudamiento.nivel]
    return {
      resumen: ['Índice de salud financiera', '82 / 100'],
      filas: [
        ['LIQUIDEZ', [['Capacidad de pago inmediato', '1.6x · Saludable', 'verde']]],
        ['ENDEUDAMIENTO', [['Riesgo financiero', `${porcentaje} · ${nivel}`, color]]],
        ['AHORRO Y COBERTURA', [['Ahorro mensual', '33%'], ['Cobertura de deuda', 'N/A · Sin datos', 'gris']]],
      ],
    }
  }
  const activos = valorTotalActivos()
  const pasivos = totalPasivos()
  return {
    resumen: ['Patrimonio Neto', formatoPesos(activos - pasivos)],
    filas: [
      ['ACTIVOS', [['Total Activos', formatoPesos(activos), 'verde']]],
      ['PASIVOS', [['Total Pasivos', formatoPesos(pasivos), 'rojo']]],
      ['INDICADORES', [['Liquidez', '1.6x'], ['Endeudamiento', porcentaje]]],
    ],
  }
}

export default function VistaPreviaReporte() {
  useClaseBody('mod-reportes')
  useTituloPagina('Vista Previa del Reporte')
  const [parametros] = useSearchParams()
  const reporte = obtenerReporte(parametros.get('id'))
  if (!reporte) return <Navigate to="/reportes/generar" replace />

  const tipo = TIPOS_REPORTE[reporte.tipo]
  const periodo = textoPeriodo(reporte.periodo)
  const { resumen, filas } = contenido(reporte)
  return (
    <>
      {/* Esta pagina no usa EncabezadoPagina: en el prototipo su encabezado
          cambia los botones de notificaciones y perfil por los de exportar. */}
      <header className="encabezado-pagina vp-encabezado">
        <div className="titulo-pagina">
          <h1>Vista Previa del Reporte</h1>
          <p>
            <Link to="/reportes/generar" className="vp-volver"><i className="ph ph-arrow-left"></i> Volver a Generar Reporte</Link>
            <span className="vp-meta-periodo">{tipo.nombre} · {periodo}</span>
          </p>
        </div>
        {/* ponytail: exportar a Excel y PDF (RN16.4, RN16.5) queda para el backend; botones decorativos como en el prototipo */}
        <div className="vp-acciones-header">
          <button type="button" className="vp-boton-excel"><i className="ph ph-microsoft-excel-logo"></i> Exportar Excel</button>
          <button type="button" className="vp-boton-pdf"><i className="ph ph-download-simple"></i> Descargar PDF</button>
        </div>
      </header>
      <div className="vp-documento-wrap">
        <article className="vp-documento">
          <header className="vp-doc-header">
            <strong className="vp-doc-marca">FluneXy</strong>
            <span className="vp-doc-fecha">Generado el {formatoFecha(reporte.fechaGeneracion)}</span>
          </header>
          <h2 className="vp-doc-titulo">{tipo.nombre}</h2>
          <p className="vp-doc-periodo">Periodo: {periodo}</p>
          <hr className="vp-doc-divider" />
          <section className="vp-doc-seccion">
            <span className="vp-doc-label">RESUMEN</span>
            <p className="vp-doc-sublabel">{resumen[0]}</p>
            <div className="vp-doc-resumen">
              <strong className="vp-doc-valor-grande">{resumen[1]}</strong>
              {/* Figma S2b: chip del saldo, como en Flujo de Caja. */}
              {resumen[2] && <span className={`vp-doc-chip ${resumen[2] === 'Positivo' ? 'verde' : 'rojo'}`}>{resumen[2]}</span>}
            </div>
          </section>
          {filas.map(([titulo, lineas]) => <Fila key={titulo} titulo={titulo} lineas={lineas} />)}
          <footer className="vp-doc-footer">
            <span>Generado por FluneXy</span>
            <span>Página 1 de 1</span>
          </footer>
        </article>
      </div>
    </>
  )
}
