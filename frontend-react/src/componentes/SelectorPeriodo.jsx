import { useCallback, useRef, useState } from 'react'
import { nombreMes } from '../datos/flujoCaja.js'
import useCerrarFuera from '../hooks/useCerrarFuera.js'

const MESES_CORTOS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']

// Selector de un mes. Figma "MOD12 · S1 · Flujo de Caja (Selector de periodo
// abierto)" y "MOD16 · Generar Reporte (Selector de periodo abierto)": el boton
// muestra el mes y abre un panel con el año (flechas para cambiarlo) y los 12
// meses. El mes elegido en el panel es un borrador: solo cuenta con "Aplicar".
//   mes: "AAAA-MM" aplicado. onCambiar(mes): se llama al aplicar.
//   clase: clase del boton (cada pantalla tiene el suyo).
//   alinear: 'derecha' (Flujo de Caja) o 'izquierda' (Generar Reporte).
//   children: contenido del boton; si no se da, icono + mes + flecha.
export default function SelectorPeriodo({ mes, onCambiar, clase = 'selector-periodo', alinear = 'derecha', children }) {
  const [abierto, setAbierto] = useState(false)
  const [anio, setAnio] = useState(Number(mes.slice(0, 4)))
  const [elegido, setElegido] = useState(mes)
  const contenedor = useRef(null)
  const cerrar = useCallback(() => setAbierto(false), [])
  useCerrarFuera(abierto, contenedor, cerrar)

  function abrir() {
    // Cada vez que se abre, el panel empieza en el mes aplicado.
    setAnio(Number(mes.slice(0, 4)))
    setElegido(mes)
    setAbierto(true)
  }

  function aplicar() {
    onCambiar(elegido)
    setAbierto(false)
  }

  return (
    <div className="contenedor-periodo" ref={contenedor}>
      <button
        type="button"
        className={abierto ? `${clase} abierto` : clase}
        aria-haspopup="dialog"
        aria-expanded={abierto}
        onClick={() => (abierto ? setAbierto(false) : abrir())}
      >
        {children ?? (
          <>
            <span className="icono-periodo"><i className="ph ph-calendar"></i></span>
            <span className="texto-periodo">{nombreMes(mes)}</span>
            <i className="ph ph-caret-down flecha-periodo"></i>
          </>
        )}
      </button>
      {abierto && (
        <div className={`panel-periodo panel-${alinear}`} role="dialog" aria-label="Seleccionar periodo">
          <div className="pp-anio">
            <button type="button" className="pp-flecha" aria-label="Año anterior" onClick={() => setAnio(anio - 1)}>
              <i className="ph ph-caret-left"></i>
            </button>
            <strong>{anio}</strong>
            <button type="button" className="pp-flecha" aria-label="Año siguiente" onClick={() => setAnio(anio + 1)}>
              <i className="ph ph-caret-right"></i>
            </button>
          </div>
          <p className="pp-etiqueta">SELECCIONA EL MES</p>
          <div className="pp-meses">
            {MESES_CORTOS.map((corto, i) => {
              const valor = `${anio}-${String(i + 1).padStart(2, '0')}`
              return (
                <button
                  key={corto}
                  type="button"
                  className={valor === elegido ? 'pp-mes elegido' : 'pp-mes'}
                  aria-pressed={valor === elegido}
                  onClick={() => setElegido(valor)}
                >
                  {corto}
                </button>
              )
            })}
          </div>
          <div className="pp-acciones">
            <button type="button" className="pp-cancelar" onClick={cerrar}>Cancelar</button>
            <button type="button" className="pp-aplicar" onClick={aplicar}>Aplicar</button>
          </div>
        </div>
      )}
    </div>
  )
}
