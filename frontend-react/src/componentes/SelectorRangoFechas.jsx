import { useEffect, useRef, useState } from 'react'
import { diaISO, formatoFecha, textoRango } from '../utilidades/fecha.js'

// Selector de rango de fechas. Figma "MOD15 · S4 · Historial de Alertas
// (Filtro por rango de fechas)": boton con el rango y un panel con atajos
// (Hoy, Semana, Mes...), dos meses de calendario, el "Desde"/"Hasta" elegido y
// Cancelar/Aplicar. Lo elegido es un borrador hasta "Aplicar".
//   desde, hasta: "AAAA-MM-DD" o '' (sin filtro).
//   onCambiar({ desde, hasta }): se llama al aplicar o al quitar el filtro.

const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']
const DIAS = ['L', 'M', 'M', 'J', 'V', 'S', 'D']

const deFecha = (fecha) => diaISO(fecha)
const aFecha = (dia) => new Date(`${dia}T00:00`)

// Atajos: desde el inicio del periodo calendario actual hasta hoy.
function rangoAtajo(clave) {
  const hoy = new Date()
  const inicio = new Date(hoy)
  if (clave === 'semana') inicio.setDate(hoy.getDate() - ((hoy.getDay() + 6) % 7)) // lunes
  if (clave === 'mes') inicio.setDate(1)
  if (clave === 'trimestre') inicio.setMonth(hoy.getMonth() - (hoy.getMonth() % 3), 1)
  if (clave === 'semestre') inicio.setMonth(hoy.getMonth() < 6 ? 0 : 6, 1)
  if (clave === 'anio') inicio.setMonth(0, 1)
  return { desde: deFecha(inicio), hasta: deFecha(hoy) }
}

const ATAJOS = [
  ['hoy', 'Hoy'],
  ['semana', 'Semana'],
  ['mes', 'Mes'],
  ['trimestre', 'Trimestre'],
  ['semestre', 'Semestre'],
  ['anio', 'Año'],
]

// Dias de un mes en filas de lunes a domingo; null para los huecos.
function semanasDelMes(anio, mes) {
  const primero = new Date(anio, mes, 1)
  const huecos = (primero.getDay() + 6) % 7
  const total = new Date(anio, mes + 1, 0).getDate()
  const celdas = [...Array(huecos).fill(null), ...Array.from({ length: total }, (_, i) => deFecha(new Date(anio, mes, i + 1)))]
  return celdas
}

function Calendario({ anio, mes, desde, hasta, onElegir, onMover }) {
  const hoy = diaISO()
  return (
    <div className="rf-mes">
      <div className="rf-mes-encabezado">
        <button type="button" className="rf-chevron" aria-label="Mes anterior" onClick={() => onMover(-1)}>
          <i className="ph ph-caret-left"></i>
        </button>
        <strong>{MESES[mes]} {anio}</strong>
        <button type="button" className="rf-chevron" aria-label="Mes siguiente" onClick={() => onMover(1)}>
          <i className="ph ph-caret-right"></i>
        </button>
      </div>
      <div className="rf-semana">
        {DIAS.map((d, i) => <span key={i}>{d}</span>)}
      </div>
      <div className="rf-dias">
        {semanasDelMes(anio, mes).map((dia, i) => {
          if (!dia) return <span key={`h${i}`} className="rf-dia vacio"></span>
          const extremo = dia === desde || dia === (hasta || desde)
          const enRango = desde && hasta && dia > desde && dia < hasta
          const clases = ['rf-dia', extremo && 'extremo', enRango && 'en-rango', dia === hoy && 'hoy'].filter(Boolean).join(' ')
          return (
            <button key={dia} type="button" className={clases} aria-pressed={Boolean(extremo || enRango)} onClick={() => onElegir(dia)}>
              {Number(dia.slice(8))}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default function SelectorRangoFechas({ desde, hasta, onCambiar }) {
  const [abierto, setAbierto] = useState(false)
  const [borrador, setBorrador] = useState({ desde, hasta, atajo: '' })
  // Primer mes que se muestra (el segundo es el siguiente).
  const [vista, setVista] = useState(() => new Date())
  const contenedor = useRef(null)

  function abrir() {
    setBorrador({ desde, hasta, atajo: '' })
    const base = desde ? aFecha(desde) : new Date()
    setVista(new Date(base.getFullYear(), base.getMonth() - (desde ? 0 : 1), 1))
    setAbierto(true)
  }

  useEffect(() => {
    if (!abierto) return
    const alPresionar = (evento) => !contenedor.current.contains(evento.target) && setAbierto(false)
    const alTeclear = (evento) => evento.key === 'Escape' && setAbierto(false)
    document.addEventListener('mousedown', alPresionar)
    document.addEventListener('keydown', alTeclear)
    return () => {
      document.removeEventListener('mousedown', alPresionar)
      document.removeEventListener('keydown', alTeclear)
    }
  }, [abierto])

  // Primer clic: "desde". Segundo clic: "hasta" (si es anterior, se invierten).
  function elegirDia(dia) {
    const { desde: d, hasta: h } = borrador
    if (!d || h) setBorrador({ desde: dia, hasta: '', atajo: 'personalizado' })
    else if (dia < d) setBorrador({ desde: dia, hasta: d, atajo: 'personalizado' })
    else setBorrador({ desde: d, hasta: dia, atajo: 'personalizado' })
  }

  function elegirAtajo(clave) {
    const rango = rangoAtajo(clave)
    setBorrador({ ...rango, atajo: clave })
    const inicio = aFecha(rango.desde)
    setVista(new Date(inicio.getFullYear(), inicio.getMonth(), 1))
  }

  function aplicar() {
    onCambiar({ desde: borrador.desde, hasta: borrador.hasta || borrador.desde })
    setAbierto(false)
  }

  const moverVista = (meses) => setVista(new Date(vista.getFullYear(), vista.getMonth() + meses, 1))
  const segundo = new Date(vista.getFullYear(), vista.getMonth() + 1, 1)

  return (
    <div className="contenedor-rango" ref={contenedor}>
      <button
        type="button"
        className={abierto ? 'boton-rango abierto' : desde ? 'boton-rango con-filtro' : 'boton-rango'}
        aria-haspopup="dialog"
        aria-expanded={abierto}
        onClick={() => (abierto ? setAbierto(false) : abrir())}
      >
        <i className="ph ph-calendar-blank"></i>
        <span>{textoRango(desde, hasta)}</span>
        <i className="ph ph-caret-down rf-flecha"></i>
      </button>
      {abierto && (
        <div className="panel-rango" role="dialog" aria-label="Seleccionar rango de fechas">
          <div className="rf-encabezado">
            <h4>Seleccionar Rango</h4>
            <button type="button" className="rf-cerrar" aria-label="Cerrar" onClick={() => setAbierto(false)}>
              <i className="ph ph-x"></i>
            </button>
          </div>
          <div className="rf-atajos">
            {ATAJOS.map(([clave, texto]) => (
              <button key={clave} type="button" className={borrador.atajo === clave ? 'rf-atajo elegido' : 'rf-atajo'} onClick={() => elegirAtajo(clave)}>
                {texto}
              </button>
            ))}
            <span className={borrador.atajo === 'personalizado' ? 'rf-atajo elegido' : 'rf-atajo'}>Personalizado</span>
          </div>
          <Calendario anio={vista.getFullYear()} mes={vista.getMonth()} desde={borrador.desde} hasta={borrador.hasta} onElegir={elegirDia} onMover={moverVista} />
          <Calendario anio={segundo.getFullYear()} mes={segundo.getMonth()} desde={borrador.desde} hasta={borrador.hasta} onElegir={elegirDia} onMover={moverVista} />
          <div className="rf-resumen">
            <div className="rf-caja">
              <span>DESDE</span>
              <strong>{borrador.desde ? formatoFecha(borrador.desde) : '—'}</strong>
            </div>
            <div className="rf-caja">
              <span>HASTA</span>
              <strong>{borrador.desde ? formatoFecha(borrador.hasta || borrador.desde) : '—'}</strong>
            </div>
          </div>
          <div className="rf-acciones">
            <button type="button" className="rf-cancelar" onClick={() => setAbierto(false)}>Cancelar</button>
            <button type="button" className="rf-aplicar" disabled={!borrador.desde} onClick={aplicar}>Aplicar</button>
          </div>
          {desde && (
            <button
              type="button"
              className="rf-quitar"
              onClick={() => {
                onCambiar({ desde: '', hasta: '' })
                setAbierto(false)
              }}
            >
              Ver todas las fechas
            </button>
          )}
        </div>
      )}
    </div>
  )
}
