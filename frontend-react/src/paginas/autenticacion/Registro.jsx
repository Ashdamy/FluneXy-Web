import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { obtenerUsuario } from '../../datos/usuario.js'
import useTituloPagina from '../../hooks/useTituloPagina.js'
import { MENSAJES } from '../../utilidades/mensajes.js'
import { AYUDA_CONTRASENA, PATRON_CONTRASENA } from '../../utilidades/validacion.js'
import PanelMarca from './PanelMarca.jsx'

export default function Registro() {
  useTituloPagina('Registro')
  const navigate = useNavigate()
  // Figma "MOD02 · S1b · Registro (Correo ya registrado) (Rediseño)": el
  // aviso va debajo del campo y el panel ofrece otros caminos.
  const [correoRepetido, setCorreoRepetido] = useState(false)

  function enviar(evento) {
    evento.preventDefault()
    const formulario = evento.target
    const confirmar = formulario.elements['confirmar-contrasena']
    // setCustomValidity marca el campo como invalido y reportValidity
    // muestra el aviso nativo del navegador, igual que con "required".
    confirmar.setCustomValidity(
      confirmar.value === formulario.elements.contrasena.value ? '' : 'Las contraseñas no coinciden',
    )
    // RN02.1.1 y RN02.1.5: el correo no puede estar registrado. Sin backend se
    // compara con el usuario de prueba; la revision real la hara la API contra la BD.
    const correo = formulario.elements.correo
    const repetido = correo.value.trim().toLowerCase() === obtenerUsuario().correo.toLowerCase()
    setCorreoRepetido(repetido)
    if (repetido) {
      correo.focus()
      return
    }
    if (!formulario.reportValidity()) return
    // Conflicto 03: el registro no envia codigo de verificacion (solo la
    // recuperacion de contrasena lo usa); termina en Iniciar sesion con el
    // mensaje de cuenta creada (HU02.1 pasos 13 y 14, RN02.1.4).
    navigate('/autenticacion/iniciar-sesion', { state: { mensaje: { tipo: 'exito', ...MENSAJES.cuentaCreada }, cuentaCreada: true } })
  }

  // "Usar otro correo" del panel: vuelve al campo para corregirlo.
  function usarOtroCorreo() {
    const campo = document.getElementById('correo')
    campo.focus()
    campo.select()
  }

  return (
    <>
      <PanelMarca variante={correoRepetido ? 'correoRegistrado' : 'registro'} onUsarOtroCorreo={usarOtroCorreo} />
      <div className="auth-columna-formulario">
        <div className="volver">
          <Link to="/autenticacion/iniciar-sesion"><i className="ph ph-arrow-left"></i> Volver</Link>
        </div>
        <section className="tarjeta-formulario">
          <header className="encabezado-autenticacion">
            <h1>Crea tu cuenta</h1>
            <p>Empieza gratis. Sin tarjeta de crédito.</p>
          </header>
          <form className="formulario-registro" onSubmit={enviar}>
            <div className="row gx-3">
              <div className="col-6 grupo-formulario">
                <label htmlFor="nombre">Nombre</label>
                <input type="text" id="nombre" name="nombre" placeholder="Ana Milena" autoComplete="given-name" required />
              </div>
              <div className="col-6 grupo-formulario">
                <label htmlFor="apellido">Apellido</label>
                <input type="text" id="apellido" name="apellido" placeholder="Sierra" autoComplete="family-name" required />
              </div>
            </div>
            <div className="grupo-formulario">
              <label htmlFor="correo">Correo electrónico</label>
              <input
                type="email"
                id="correo"
                name="correo"
                placeholder="anamilena@ejemplo.com"
                className={correoRepetido ? 'con-error' : undefined}
                aria-invalid={correoRepetido}
                aria-describedby="ayuda-correo"
                required
                onInput={() => setCorreoRepetido(false)}
              />
              {/* Conflicto 03: ya no hay verificacion al registrarse; el texto nuevo es el de Figma.
                  RN02.1.5: si el correo ya existe, se informa el motivo en el mismo lugar. */}
              {correoRepetido ? (
                <p id="ayuda-correo" className="mensaje-campo-error" role="alert">
                  <i className="ph ph-warning"></i> Ya existe una cuenta con este correo
                </p>
              ) : (
                <p id="ayuda-correo" className="mensaje-ayuda">Lo usarás para iniciar sesión.</p>
              )}
            </div>
            <div className="grupo-formulario">
              <label htmlFor="contrasena">Contraseña</label>
              <input type="password" id="contrasena" name="contrasena" pattern={PATRON_CONTRASENA} title={AYUDA_CONTRASENA} required />
              {/* ponytail: barra fija como en el prototipo; el CSS colorea por posicion, no por nivel */}
              <div className="barra-fortaleza">
                <div className="nivel-fortaleza"></div>
                <div className="nivel-fortaleza"></div>
                <div className="nivel-fortaleza"></div>
                <div className="nivel-fortaleza"></div>
              </div>
              <p className="mensaje-fortaleza">Fortaleza: media — añade símbolos para mejorarla.</p>
            </div>
            <div className="grupo-formulario">
              <label htmlFor="confirmar-contrasena">Confirmar contraseña</label>
              {/* Al escribir se limpia el error de "no coinciden" para volver a validar al enviar. */}
              <input
                type="password"
                id="confirmar-contrasena"
                name="confirmar-contrasena"
                required
                onInput={(evento) => evento.target.setCustomValidity('')}
              />
            </div>
            <button type="submit" className="boton-primario">Crear cuenta gratis</button>
            <div className="enlace-secundario">
              <Link to="/autenticacion/iniciar-sesion">¿Ya tienes cuenta? Inicia sesión</Link>
            </div>
          </form>
        </section>
      </div>
    </>
  )
}
