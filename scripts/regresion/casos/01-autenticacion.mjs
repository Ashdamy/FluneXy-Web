const formulario = `ok('tiene contenido', $('main.contenedor-autenticacion') && $('main.contenedor-autenticacion').children.length > 0)
ok('sin barra lateral', !$('.barra-lateral'))`

// Rediseño de Figma ("Cambios v2 · MOD01 - Autenticación (Rediseño)"): panel de
// marca a la izquierda en escritorio (1200 px o más), oculto en movil.
const panel = (etiqueta, titulo) => `${formulario}
const visible = innerWidth >= 1200
ok('panel de marca visible solo en escritorio', visible ? getComputedStyle($('.panel-marca')).display !== 'none' : getComputedStyle($('.panel-marca')).display === 'none')
ok('etiqueta del panel', txt('.pm-etiqueta') === ${JSON.stringify(etiqueta)}, txt('.pm-etiqueta'))
ok('título del panel', txt('.pm-titulo') === ${JSON.stringify(titulo)}, txt('.pm-titulo'))
ok('pie del panel', txt('.pm-pie') === 'Fluye con tus finanzas')
if (visible) {
  const caja = $('.panel-marca').getBoundingClientRect()
  ok('panel de 600 px a la izquierda', Math.round(caja.width) === 600 && Math.round(caja.left) === 0, caja.width + ',' + caja.left)
}`

export default [
  { nombre: 'Iniciar sesión', ruta: '/autenticacion/iniciar-sesion', titulo: 'Iniciar sesión', body: 'mod-auth', app: false, js: panel('TU PANEL TE ESPERA', 'Tu dinero, justo donde lo dejaste.') },
  { nombre: 'Registro', ruta: '/autenticacion/registro', titulo: 'Registro', body: 'mod-auth', app: false, js: panel('CREA TU CUENTA', 'Empieza a ordenar tu plata hoy.') },
  { nombre: 'Recuperar', ruta: '/autenticacion/recuperar-contrasena', titulo: 'Recuperar Contraseña', body: 'mod-auth', app: false, js: panel('PASO 1 DE 3', 'Recupera tu acceso sin enredos.') },
  { nombre: 'Verificación', ruta: '/autenticacion/verificacion-contrasena', titulo: 'Verificar contraseña', body: 'mod-auth', app: false, js: panel('PASO 2 DE 3', 'Revisa tu bandeja de entrada.') },
  { nombre: 'Nueva contraseña', ruta: '/autenticacion/nueva-contrasena', titulo: 'Nueva contraseña', body: 'mod-auth', app: false, js: panel('PASO 3 DE 3', 'Una buena contraseña cuida tu plata.') },
  { nombre: 'Cierre de sesión', ruta: '/autenticacion/cierre-sesion', titulo: 'Sesión Cerrada', body: 'mod-auth', app: false, js: panel('SESIÓN CERRADA', 'Hasta pronto.') },
  {
    nombre: 'Registro sin código (conflicto 03)', ruta: '/autenticacion/registro', app: false,
    js: `const llenar = (correo) => { escribir('#nombre', 'Laura'); escribir('#apellido', 'Gómez'); escribir('#correo', correo); escribir('#contrasena', 'Clave#Segura1'); escribir('#confirmar-contrasena', 'Clave#Segura1') }
ok('sin Google ni Apple en Registro', !$('.boton-social'))
ok('texto de ayuda nuevo', txt('#ayuda-correo') === 'Lo usarás para iniciar sesión.', txt('#ayuda-correo'))
llenar('ANAMILENA@ejemplo.com'); clic('.boton-primario'); await pausa(80)
ok('correo ya registrado no pasa (RN02.1.5)', location.pathname === '/autenticacion/registro')
ok('aviso debajo del campo', txt('.mensaje-campo-error') === 'Ya existe una cuenta con este correo' && $('#correo').classList.contains('con-error'), txt('.mensaje-campo-error'))
ok('panel de correo ya registrado', txt('.pm-etiqueta') === 'CORREO YA REGISTRADO' && $$('.pm-opcion').length === 3)
ok('opciones llevan a iniciar sesión y recuperar', $$('.pm-opcion')[0].getAttribute('href') === '/autenticacion/iniciar-sesion' && $$('.pm-opcion')[1].getAttribute('href') === '/autenticacion/recuperar-contrasena')
escribir('#correo', 'laura@ejemplo.com'); await pausa(30)
ok('al corregir el correo se quita el aviso', !$('.mensaje-campo-error') && txt('.pm-etiqueta') === 'CREA TU CUENTA')
clic('.boton-primario'); await espera(() => location.pathname !== '/autenticacion/registro')
ok('correo nuevo va a Iniciar sesión, sin código (HU02.1)', location.pathname === '/autenticacion/iniciar-sesion', location.pathname)
await espera(() => $('.mensaje-confirmacion'))
ok('mensaje de cuenta creada (Figma)', txt('.mensaje-confirmacion strong') === '¡Cuenta creada!', txt('.mensaje-confirmacion strong'))
ok('panel de primeros pasos', txt('.pm-etiqueta') === 'CUENTA CREADA' && $$('.pm-pasos li').length === 4)`,
  },
  {
    nombre: 'Error al iniciar sesión (RN01.5)', ruta: '/autenticacion/iniciar-sesion', app: false,
    js: `escribir('#correo', 'otro@ejemplo.com'); escribir('#contrasena', 'Clave#Segura1'); clic('.boton-primario'); await pausa(80)
ok('no entra con un correo no registrado (RN01.1.2)', location.pathname === '/autenticacion/iniciar-sesion')
ok('solo el mensaje general (RN01.5.1, RN01.5.4)', txt('.aviso-error-acceso') === 'Correo o contraseña incorrectos. Verifica tus datos e intenta de nuevo.', txt('.aviso-error-acceso'))
ok('sin errores por campo', !$('.mensaje-campo-error'))
ok('botón Intentar de nuevo', txt('.boton-primario') === 'Intentar de nuevo')
ok('sin Google ni Apple (conflicto 29)', !$('.inicio-sesion-redes') && !$('.separador-social'))
ok('panel de error', txt('.pm-etiqueta') === 'NO PUDIMOS ENTRAR')
escribir('#correo', 'anamilena@ejemplo.com'); clic('.boton-primario'); await espera(() => location.pathname === '/home')
ok('con el correo del usuario de prueba entra', location.pathname === '/home')`,
  },
  {
    nombre: 'Recuperar con código', ruta: '/autenticacion/recuperar-contrasena', app: false,
    js: `ok('botón Enviar código', txt('.formulario-recuperacion-contrasena .boton-primario') === 'Enviar código')
ok('el texto habla de código, no de enlace', /código/.test(txt('.encabezado-autenticacion p')) && !/enlace/.test(txt('.tarjeta-formulario')))`,
  },
  {
    nombre: 'Verificación sin mostrar el código', ruta: '/autenticacion/verificacion-contrasena', app: false,
    js: `ok('casillas del panel vacías (RN01.3.3)', $$('.pm-digitos span').length === 6 && $$('.pm-digitos span').every((s) => s.textContent === '•'))`,
  },
  {
    nombre: 'Nueva contraseña (conflicto 06)', ruta: '/autenticacion/nueva-contrasena', app: false,
    js: `ok('requisitos completos', txt('.requisito-contrasena p') === 'Mínimo 8 caracteres, con mayúscula, minúscula, número y carácter especial.', txt('.requisito-contrasena p'))
escribir('#contrasena', 'Clave#Segura1'); escribir('#confirmar-contrasena', 'Clave#Segura1'); clic('.boton-primario')
await espera(() => location.pathname === '/autenticacion/iniciar-sesion')
await espera(() => $('.mensaje-confirmacion'))
ok('mensaje de contraseña actualizada (HU01.3)', txt('.mensaje-confirmacion strong') === 'Contraseña actualizada correctamente', txt('.mensaje-confirmacion strong'))`,
  },
]
