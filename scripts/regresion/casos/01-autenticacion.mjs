const formulario = `ok('tiene contenido', $('main.contenedor-autenticacion') && $('main.contenedor-autenticacion').children.length > 0)
ok('sin barra lateral', !$('.barra-lateral'))`
export default [
  { nombre: 'Iniciar sesión', ruta: '/autenticacion/iniciar-sesion', titulo: 'Iniciar sesión', body: 'mod-auth', app: false, js: formulario },
  { nombre: 'Registro', ruta: '/autenticacion/registro', titulo: 'Registro', body: 'mod-auth', app: false, js: formulario },
  { nombre: 'Recuperar', ruta: '/autenticacion/recuperar-contrasena', titulo: 'Recuperar Contraseña', body: 'mod-auth', app: false, js: formulario },
  { nombre: 'Verificación', ruta: '/autenticacion/verificacion-contrasena', titulo: 'Verificar contraseña', body: 'mod-auth', app: false, js: formulario },
  { nombre: 'Nueva contraseña', ruta: '/autenticacion/nueva-contrasena', titulo: 'Nueva contraseña', body: 'mod-auth', app: false, js: formulario },
  { nombre: 'Cierre de sesión', ruta: '/autenticacion/cierre-sesion', titulo: 'Sesión Cerrada', body: 'mod-auth', app: false, js: formulario },
  {
    nombre: 'Registro sin código (conflicto 03)', ruta: '/autenticacion/registro', app: false,
    js: `const llenar = (correo) => { escribir('#nombre', 'Laura'); escribir('#apellido', 'Gómez'); escribir('#correo', correo); escribir('#contrasena', 'Clave#Segura1'); escribir('#confirmar-contrasena', 'Clave#Segura1') }
llenar('ANAMILENA@ejemplo.com'); clic('.boton-primario'); await pausa(80)
ok('correo ya registrado no pasa (RN02.1.5)', location.pathname === '/autenticacion/registro' && $('#correo').validationMessage === 'Ya existe una cuenta con este correo', $('#correo').validationMessage)
escribir('#correo', 'laura@ejemplo.com'); clic('.boton-primario'); await espera(() => location.pathname !== '/autenticacion/registro')
ok('correo nuevo va a Iniciar sesión, sin código (HU02.1)', location.pathname === '/autenticacion/iniciar-sesion', location.pathname)`,
  },
]
