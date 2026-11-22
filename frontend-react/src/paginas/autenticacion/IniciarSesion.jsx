import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import logo from '../../assets/logo-fluenxy.png'
import { obtenerUsuario } from '../../datos/usuario.js'
import useTituloPagina from '../../hooks/useTituloPagina.js'
import PanelMarca from './PanelMarca.jsx'

export default function IniciarSesion() {
  useTituloPagina('Iniciar sesión')
  const navigate = useNavigate()
  // Registro llega aqui con { cuentaCreada: true } en el state: el panel
  // muestra los primeros pasos y LayoutPublico el mensaje "¡Cuenta creada!".
  const cuentaCreada = useLocation().state?.cuentaCreada
  const [error, setError] = useState(false)

  // onSubmit solo se ejecuta si el navegador ya valido los campos
  // (required, type="email").
  function enviar(evento) {
    evento.preventDefault()
    // RN01.1.2 y RN01.1.4: el correo debe ser de un usuario registrado y con
    // la cuenta activa. Sin backend se compara con el usuario de prueba; la
    // contrasena la revisara la API (en la BD va cifrada).
    const usuario = obtenerUsuario()
    const correo = evento.target.elements.correo.value.trim().toLowerCase()
    if (correo !== usuario.correo.toLowerCase() || !usuario.activo) {
      setError(true)
      return
    }
    navigate('/home')
  }

  // Figma: "MOD01 · S1 · Iniciar Sesión", "S2 · Error Autenticación" y
  // "S1b · Iniciar Sesión (Cuenta Creada)" (Rediseño).
  const variante = error ? 'error' : cuentaCreada ? 'cuentaCreada' : 'inicio'
  const claseCampo = error ? 'con-error' : undefined

  return (
    <>
      <PanelMarca variante={variante} />
      <div className="auth-columna-formulario">
        <section className="tarjeta-formulario">
          {/* En escritorio el logo y este texto pasan al panel de marca; en movil se ven aqui, como el prototipo. */}
          <div className="logo">
            <p>Fluye con tus finanzas</p>
            <img src={logo} alt="Logo de FluneXy" />
          </div>
          <header className="encabezado-autenticacion">
            <h1>Bienvenido de vuelta</h1>
            {/* RN01.5.1 y RN01.5.4: solo la causa general, sin decir si fallo el correo o la contrasena. */}
            {error ? (
              <div className="aviso-error-acceso" role="alert">
                Correo o contraseña incorrectos. Verifica tus datos e intenta de nuevo.
              </div>
            ) : (
              <p>Ingresa tus datos para acceder a tu cuenta.</p>
            )}
          </header>
          <form className="formulario-inicio-sesion" onSubmit={enviar}>
            <div className="grupo-formulario">
              <label htmlFor="correo">Correo electrónico</label>
              <input type="email" id="correo" name="correo" className={claseCampo} placeholder="anamilena@ejemplo.com" required />
            </div>
            <div className="grupo-formulario">
              <label htmlFor="contrasena">Contraseña</label>
              <input type="password" id="contrasena" name="contrasena" className={claseCampo} required />
            </div>
            <div className="recuperar-contrasena">
              <Link to="/autenticacion/recuperar-contrasena">¿Olvidaste tu contraseña?</Link>
            </div>
            <button type="submit" className={error ? 'boton-primario boton-reintentar' : 'boton-primario'}>
              {error ? 'Intentar de nuevo' : 'Iniciar sesión'}
            </button>
            {/* El estado de error de Figma no muestra la fila de redes. Google y Apple
                no hacen nada y RN01.1.1 solo habla de correo y contrasena (conflicto 29). */}
            {!error && (
              <>
                <p className="separador-social">o continúa con</p>
                <div className="inicio-sesion-redes">
                  <button type="button" className="boton-social boton-google">Google</button>
                  <button type="button" className="boton-social boton-apple">Apple</button>
                </div>
              </>
            )}
          </form>
          <div className="enlace-secundario">
            <Link to="/autenticacion/registro">¿No tienes cuenta? Regístrate</Link>
          </div>
        </section>
      </div>
    </>
  )
}
