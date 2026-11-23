import { useState } from 'react'

// Filtro "Todos / Activos / Inactivos" de los listados (Fondos, Activos,
// Pasivos y Metas). Diseño de Figma "Mis Fondos (Filtro de estado abierto)":
// el boton del prototipo abre un menu con la opcion elegida resaltada y un check.
//
// valor: 'todos' | 'activos' | 'inactivos'. Con femenino, los textos son
// "Todas / Activas / Inactivas" (Metas).
export default function FiltroEstado({ valor, onCambiar, femenino = false }) {
  const [abierto, setAbierto] = useState(false)
  const opciones = femenino
    ? { todos: 'Todas', activos: 'Activas', inactivos: 'Inactivas' }
    : { todos: 'Todos', activos: 'Activos', inactivos: 'Inactivos' }

  function elegir(clave) {
    onCambiar(clave)
    setAbierto(false)
  }

  return (
    // onBlur cierra el menu cuando el foco sale del filtro (clic afuera o Tab).
    <div
      className="selector-estado-lista"
      onBlur={(evento) => !evento.currentTarget.contains(evento.relatedTarget) && setAbierto(false)}
      onKeyDown={(evento) => evento.key === 'Escape' && setAbierto(false)}
    >
      <button
        type="button"
        className={abierto ? 'filtro-todos abierto' : 'filtro-todos'}
        aria-haspopup="listbox"
        aria-expanded={abierto}
        onClick={() => setAbierto(!abierto)}
      >
        {opciones[valor]} <i className="ph ph-caret-down"></i>
      </button>
      {abierto && (
        <ul className="menu-filtro-estado" role="listbox" aria-label="Filtrar por estado">
          {Object.entries(opciones).map(([clave, texto]) => (
            <li key={clave} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={clave === valor}
                className={clave === valor ? 'opcion-filtro-estado elegida' : 'opcion-filtro-estado'}
                onClick={() => elegir(clave)}
              >
                {texto}
                {clave === valor && <i className="ph ph-check" aria-hidden="true"></i>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

