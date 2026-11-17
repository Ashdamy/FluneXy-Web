import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import EncabezadoPagina from '../../componentes/EncabezadoPagina.jsx'
import { CATEGORIAS_MOVIMIENTO, iconoCategoria } from '../../datos/movimientos.js'
import { actualizarPlantilla, obtenerPlantilla, tituloPlantilla } from '../../datos/plantillas.js'
import useClaseBody from '../../hooks/useClaseBody.js'
import useMensaje from '../../hooks/useMensaje.js'
import useTituloPagina from '../../hooks/useTituloPagina.js'
import { MENSAJES } from '../../utilidades/mensajes.js'
import { formatoPesos, leerPesos, PATRON_PESOS } from '../../utilidades/moneda.js'
import { ChipsCategoria, DiaEjecucion, SelectorRecurrencia, Vigencia } from './CamposPlantilla.jsx'

export default function EditarPlantilla() {
  useClaseBody('mod-plantilla-form mod-plantilla-editar')
  useTituloPagina('Editar Plantilla')
  const navigate = useNavigate()
  const mostrarMensaje = useMensaje()
  const { id } = useParams()
  const plantilla = obtenerPlantilla(id)
  // Cada estado arranca con el valor actual de la plantilla.
  // Conflicto 08: el tipo tambien se puede cambiar (RN06.2.7).
  const [tipo, setTipo] = useState(plantilla?.tipo)
  const [categoria, setCategoria] = useState(plantilla?.categoria)
  const [recurrencia, setRecurrencia] = useState(plantilla?.recurrencia)
  const [dia, setDia] = useState(plantilla?.dia)
  const [inicio, setInicio] = useState(plantilla?.inicio)
  const [fin, setFin] = useState(plantilla?.fin)

  if (!plantilla) return <Navigate to="/plantillas" replace />
  if (!plantilla.activo) return <Navigate to={`/plantillas/${plantilla.id}`} replace />
  const esIngreso = plantilla.tipo === 'ingreso'
  // RN06.2.7: al cambiar el tipo solo se ofrecen sus categorias; si la elegida
  // no es del tipo nuevo se usa la primera, como en Nueva Plantilla.
  const categorias = CATEGORIAS_MOVIMIENTO[tipo]
  const categoriaElegida = categorias.some((c) => c.nombre === categoria) ? categoria : categorias[0].nombre

  function enviar(evento) {
    evento.preventDefault()
    const campoMonto = evento.target.elements.monto
    campoMonto.setCustomValidity(leerPesos(campoMonto.value) > 0 ? '' : 'El monto debe ser mayor a cero')
    if (!evento.target.reportValidity()) return
    // RN06.2.4 y RN06.2.6: solo afecta las ejecuciones futuras; guardar no ejecuta nada.
    actualizarPlantilla(plantilla.id, { tipo, categoria: categoriaElegida, recurrencia, dia, inicio, fin, monto: leerPesos(campoMonto.value) })
    mostrarMensaje(MENSAJES.plantillaActualizada, '/plantillas')
  }

  return (
    <>
      <EncabezadoPagina titulo="Editar Plantilla" subtitulo="Ajusta la configuración del movimiento automático" />
      <section className="edit-banner-plantilla">
        <div className="icono-franja"><i className={`ph ${iconoCategoria(plantilla.tipo, plantilla.categoria)}`}></i></div>
        <div className="info-franja">
          <span className="etiqueta-franja">EDITANDO</span>
          <strong className="nombre-franja">{tituloPlantilla(plantilla)}</strong>
        </div>
        <div className="saldo-franja">
          <span className="label-saldo-franja">Monto actual</span>
          <strong className="monto-saldo-franja">{esIngreso ? '+' : '-'}{formatoPesos(plantilla.monto)}</strong>
        </div>
      </section>
      <form onSubmit={enviar}>
        <div className="grid-plantilla-form">
          <div className="col-izq-form">
            <p className="seccion-label">TIPO Y MONTO</p>
            {/* Conflicto 08: el mismo selector de Nueva Plantilla. */}
            <section className="type-toggle">
              {[
                ['ingreso', 'ph-trend-up', 'Ingreso'],
                ['gasto', 'ph-trend-down', 'Gasto'],
              ].map(([clave, icono, texto]) => (
                <button
                  key={clave}
                  type="button"
                  data-tipo={clave}
                  className={clave === tipo ? 'toggle-tipo activo' : 'toggle-tipo'}
                  aria-pressed={clave === tipo}
                  onClick={() => setTipo(clave)}
                >
                  <i className={`ph ${icono}`}></i>{texto}
                </button>
              ))}
            </section>
            <section className="campo-monto">
              <span className="prefijo-monto">$</span>
              <input
                type="text"
                id="monto"
                name="monto"
                aria-label="Monto"
                defaultValue={plantilla.monto.toLocaleString('es-CO')}
                inputMode="numeric"
                pattern={PATRON_PESOS}
                title="Solo números, por ejemplo 95000 o 95.000"
                required
                onInput={(evento) => evento.target.setCustomValidity('')}
              />
              <span className={`badge-tipo-monto ${tipo}`}>{tipo.toUpperCase()}</span>
            </section>
            <p className="seccion-label">CATEGORÍA</p>
            <ChipsCategoria tipo={tipo} valor={categoriaElegida} onCambiar={setCategoria} />
            <p className="seccion-label">RECURRENCIA</p>
            <SelectorRecurrencia valor={recurrencia} onCambiar={setRecurrencia} />
          </div>
          <div className="col-der-form">
            <p className="seccion-label">DÍA DE EJECUCIÓN</p>
            <DiaEjecucion valor={dia} onCambiar={setDia} />
            <p className="seccion-label">PERIODO DE VIGENCIA</p>
            <Vigencia inicio={inicio} fin={fin} onInicio={setInicio} onFin={setFin} />
          </div>
        </div>
        <section className="acciones-formulario">
          <button type="button" className="btn-cancelar" onClick={() => navigate(`/plantillas/${plantilla.id}`)}>Cancelar</button>
          <button type="submit" className="btn-guardar"><i className="ph ph-floppy-disk"></i>Guardar Cambios</button>
        </section>
      </form>
    </>
  )
}
