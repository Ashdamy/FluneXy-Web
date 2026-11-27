import { useEffect, useRef, useState } from 'react'
import { listarFondos } from '../../datos/fondos.js'
import { CATEGORIAS_MOVIMIENTO, FILTROS_VACIOS } from '../../datos/movimientos.js'

const TIPOS = [
  ['todos', 'Todos'],
  ['ingreso', 'Ingresos'],
  ['gasto', 'Gastos'],
]

// Categorias que se pueden elegir segun el tipo: con "Todos", las de los dos.
function categoriasDeTipo(tipo) {
  if (tipo === 'todos') return [...CATEGORIAS_MOVIMIENTO.ingreso, ...CATEGORIAS_MOVIMIENTO.gasto]
  return CATEGORIAS_MOVIMIENTO[tipo]
}

// Panel "Filtrar movimientos" de Figma ("MOD05 · S1 · Mis Movimientos
// (Filtros abiertos)"). Trabaja sobre un borrador: nada cambia en el listado
// hasta "Aplicar filtros"; "Cancelar", Escape o un clic afuera lo descartan.
export default function PanelFiltrosMovimientos({ filtros, onAplicar, onCerrar }) {
  // El panel se monta al abrirse, asi que el borrador empieza con lo aplicado.
  const [borrador, setBorrador] = useState(filtros)
  const panel = useRef(null)
  const fondos = listarFondos()
  const categorias = categoriasDeTipo(borrador.tipo)
  // Escribiendo la fecha con el teclado se puede saltar min/max.
  const rangoInvalido = Boolean(borrador.desde && borrador.hasta && borrador.desde > borrador.hasta)

  // Clic afuera o Escape: cerrar sin aplicar. Se usa un listener del documento
  // (y no onBlur) porque los <select> y el calendario nativo mueven el foco.
  useEffect(() => {
    function alPresionar(evento) {
      if (!panel.current.contains(evento.target) && !evento.target.closest('.boton-filtros')) onCerrar()
    }
    function alTeclear(evento) {
      if (evento.key === 'Escape') onCerrar()
    }
    document.addEventListener('mousedown', alPresionar)
    document.addEventListener('keydown', alTeclear)
    return () => {
      document.removeEventListener('mousedown', alPresionar)
      document.removeEventListener('keydown', alTeclear)
    }
  }, [onCerrar])

  function cambiar(campo, valor) {
    const nuevo = { ...borrador, [campo]: valor }
    // Si la categoria elegida no es del tipo nuevo, vuelve a "Todas".
    if (campo === 'tipo' && !categoriasDeTipo(valor).some((c) => c.nombre === nuevo.categoria)) nuevo.categoria = ''
    setBorrador(nuevo)
  }

  return (
    <div className="panel-filtros-movimientos" ref={panel} role="dialog" aria-label="Filtrar movimientos">
      <div className="pfm-encabezado">
        <h4>Filtrar movimientos</h4>
        <button type="button" className="pfm-limpiar" onClick={() => setBorrador(FILTROS_VACIOS)}>
          Limpiar filtros
        </button>
      </div>

      <p className="pfm-etiqueta">TIPO</p>
      <div className="pfm-tipos">
        {TIPOS.map(([clave, texto]) => (
          <button
            key={clave}
            type="button"
            className={borrador.tipo === clave ? 'pfm-tipo elegido' : 'pfm-tipo'}
            aria-pressed={borrador.tipo === clave}
            onClick={() => cambiar('tipo', clave)}
          >
            {texto}
          </button>
        ))}
      </div>

      <label className="pfm-etiqueta" htmlFor="filtro-fondo">FONDO</label>
      <div className={borrador.fondoId ? 'pfm-campo con-valor' : 'pfm-campo'}>
        <i className="ph ph-wallet"></i>
        <select id="filtro-fondo" value={borrador.fondoId} onChange={(evento) => cambiar('fondoId', evento.target.value)}>
          <option value="">Todos los fondos</option>
          {fondos.map((fondo) => (
            <option key={fondo.id} value={String(fondo.id)}>
              {fondo.nombre}{fondo.activo ? '' : ' (inactivo)'}
            </option>
          ))}
        </select>
        <i className="ph ph-caret-down pfm-flecha"></i>
      </div>

      <label className="pfm-etiqueta" htmlFor="filtro-categoria">CATEGORÍA</label>
      <div className={borrador.categoria ? 'pfm-campo con-valor' : 'pfm-campo'}>
        <i className="ph ph-tag"></i>
        <select
          id="filtro-categoria"
          value={borrador.categoria}
          onChange={(evento) => cambiar('categoria', evento.target.value)}
        >
          <option value="">Todas las categorías</option>
          {categorias.map((categoria) => (
            <option key={categoria.nombre} value={categoria.nombre}>
              {categoria.nombre}
            </option>
          ))}
        </select>
        <i className="ph ph-caret-down pfm-flecha"></i>
      </div>

      <p className="pfm-etiqueta">RANGO DE FECHAS</p>
      <div className="pfm-fechas">
        {/* min y max cruzados: "desde" no puede quedar despues de "hasta". */}
        <div className={borrador.desde ? 'pfm-campo con-valor' : 'pfm-campo'}>
          <i className="ph ph-calendar"></i>
          <input
            type="date"
            aria-label="Desde"
            value={borrador.desde}
            max={borrador.hasta || undefined}
            onChange={(evento) => cambiar('desde', evento.target.value)}
            onClick={(evento) => evento.target.showPicker?.()}
          />
        </div>
        <div className={borrador.hasta ? 'pfm-campo con-valor' : 'pfm-campo'}>
          <i className="ph ph-calendar"></i>
          <input
            type="date"
            aria-label="Hasta"
            value={borrador.hasta}
            min={borrador.desde || undefined}
            onChange={(evento) => cambiar('hasta', evento.target.value)}
            onClick={(evento) => evento.target.showPicker?.()}
          />
        </div>
      </div>

      <div className="pfm-acciones">
        <button type="button" className="pfm-cancelar" onClick={onCerrar}>
          Cancelar
        </button>
        <button type="button" className="pfm-aplicar" disabled={rangoInvalido} onClick={() => onAplicar(borrador)}>
          Aplicar filtros
        </button>
      </div>
      {rangoInvalido && <p className="mensaje-campo-error pfm-error">La fecha inicial no puede ser posterior a la final.</p>}
    </div>
  )
}
