import { Link } from 'react-router-dom'
import logo from '../assets/logo-fluenxy.png'
import useClaseBody from '../hooks/useClaseBody.js'
import useTituloPagina from '../hooks/useTituloPagina.js'

// Pagina para cualquier direccion que no existe (ruta "*").
// Diseño de Figma "Sistema · 404 Página no encontrada (Escritorio)": pantalla
// completa, sin barra lateral, por eso la ruta va fuera de LayoutApp.
export default function PaginaNoEncontrada() {
  useClaseBody('mod-sistema')
  useTituloPagina('Página no encontrada')
  return (
    <main className="pagina-no-encontrada">
      <span className="pne-brillo" aria-hidden="true" />
      <img className="pne-logo" src={logo} alt="Logo de FluneXy" />

      <div className="pne-contenido">
        <span className="pne-icono" aria-hidden="true">
          <i className="ph ph-magnifying-glass" />
        </span>
        <p className="pne-codigo">404</p>
        <h1>Página no encontrada</h1>
        <p className="pne-texto">
          La página que buscas no existe o fue movida. Revisa la dirección o vuelve al inicio para seguir
          gestionando tus finanzas.
        </p>
        <Link className="pne-boton" to="/home">
          <i className="ph ph-house" aria-hidden="true" />
          Volver al Inicio
        </Link>
      </div>

      <p className="pne-pie">Error 404 · FluneXy</p>
    </main>
  )
}
