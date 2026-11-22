import { Link } from 'react-router-dom'
import useMensaje from '../../hooks/useMensaje.js'
import useTituloPagina from '../../hooks/useTituloPagina.js'
import { MENSAJES } from '../../utilidades/mensajes.js'
import { AYUDA_CONTRASENA, PATRON_CONTRASENA } from '../../utilidades/validacion.js'
import PanelMarca from './PanelMarca.jsx'

export default function NuevaContrasena() {
  useTituloPagina('Nueva contraseña')
  const mostrarMensaje = useMensaje()

  // Misma validacion que en Registro: las dos contrasenas deben coincidir.
  function enviar(evento) {
    evento.preventDefault()
    const formulario = evento.target
    const confirmar = formulario.elements['confirmar-contrasena']
    confirmar.setCustomValidity(
      confirmar.value === formulario.elements.contrasena.value ? '' : 'Las contraseñas no coinciden',
    )
    if (!formulario.reportValidity()) return
    // HU01.3 paso 29: mensaje de contrasena actualizada y vuelta a iniciar sesion (RN01.3.7).
    mostrarMensaje(MENSAJES.contrasenaActualizada, '/autenticacion/iniciar-sesion')
  }

  return (
    <>
      <PanelMarca variante="paso3" />
      <div className="auth-columna-formulario">
        <div className="volver">
          <Link to="/autenticacion/recuperar-contrasena"><i className="ph ph-arrow-left"></i> Volver</Link>
        </div>
        <section className="tarjeta-formulario">
          <div className="icono-formulario icono-nueva">
            <i className="ph ph-key"></i>
          </div>
          <header className="encabezado-autenticacion">
            <h1>Nueva contraseña</h1>
            <p>Crea una contraseña segura para proteger tu cuenta.</p>
          </header>
          <form className="formulario-nueva-contrasena" onSubmit={enviar}>
            <div className="grupo-formulario">
              <label htmlFor="contrasena">Nueva contraseña</label>
              {/* Conflicto 06 (opcion 1): valida RN01.3.5 completa y el aviso de abajo dice lo mismo. */}
              <input
                type="password"
                id="contrasena"
                name="contrasena"
                required
                pattern={PATRON_CONTRASENA}
                title={AYUDA_CONTRASENA}
              />
              {/* ponytail: barra fija como en el prototipo; el CSS colorea todo en verde */}
              <div className="barra-fortaleza">
                <div className="nivel-fortaleza"></div>
                <div className="nivel-fortaleza"></div>
                <div className="nivel-fortaleza"></div>
                <div className="nivel-fortaleza"></div>
              </div>
              <p className="mensaje-fortaleza">Fortaleza: excelente</p>
              <div className="requisito-contrasena">
                <i className="ph ph-check"></i>
                <p>Mínimo 8 caracteres, con mayúscula, minúscula, número y carácter especial.</p>
              </div>
            </div>
            <div className="grupo-formulario">
              <label htmlFor="confirmar-contrasena">Confirmar contraseña</label>
              <input
                type="password"
                id="confirmar-contrasena"
                name="confirmar-contrasena"
                required
                onInput={(evento) => evento.target.setCustomValidity('')}
              />
            </div>
            <button type="submit" className="boton-primario">Guardar nueva contraseña</button>
          </form>
        </section>
      </div>
    </>
  )
}
