// Mensaje de confirmacion (toast) de Figma, "Sistema · Mensaje de confirmacion".
// Lo dibuja LayoutApp; las paginas lo piden con useMensaje() al guardar,
// editar o desactivar.
// Mismo ayudante que casos/09-metas.mjs: una fecha a n meses desde hoy.
const fechaEnMeses = `const enMeses = (n) => { const d = new Date(); d.setMonth(d.getMonth() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') }`
export default [
  {
    nombre: 'Mensaje al crear un fondo', ruta: '/fondos/nuevo', h1: 'Nuevo Fondo',
    js: `
ok('sin mensaje al entrar', !$('.mensaje-confirmacion'))
escribir('#nombre-fondo', 'Fondo Toast'); escribir('#saldo-inicial', '10.000'); clic('.btn-guardar')
await espera(() => $('.mensaje-confirmacion'))
ok('vuelve al listado', location.pathname === '/fondos')
ok('título de HU04.1', txt('.mensaje-confirmacion strong') === 'Fondo creado correctamente', txt('.mensaje-confirmacion strong'))
ok('variante de éxito con rol status', $('.mensaje-confirmacion.mensaje-exito') && $('.mensaje-confirmacion').getAttribute('role') === 'status')
ok('ícono de check', $('.mensaje-confirmacion .ph-check-circle'))
const caja = $('.mensaje-confirmacion').getBoundingClientRect()
ok('400 px a 24 px de la esquina superior derecha', Math.round(caja.width) === 400 && Math.round(caja.top) === 24 && Math.round(innerWidth - caja.right) === 24, [caja.width, caja.top, innerWidth - caja.right].join(','))
clic('.mensaje-cerrar'); await pausa(50)
ok('el botón X lo cierra', !$('.mensaje-confirmacion'))`,
  },
  {
    nombre: 'Mensaje al desactivar desde el listado', ruta: '/activos', h1: 'Mis Activos',
    js: `
clic($$('.tarjeta-bien')[0].querySelector('[title="Desactivar"]'))
await espera(() => $('.overlay-activo-modal'))
clic('.btn-desactivar-activo'); await espera(() => $('.mensaje-confirmacion'))
ok('se queda en el listado', location.pathname === '/activos')
ok('modal cerrado', !$('.overlay-activo-modal'))
ok('título de desactivar', txt('.mensaje-confirmacion strong') === 'Activo desactivado correctamente', txt('.mensaje-confirmacion strong'))`,
  },
  {
    nombre: 'Mensaje al editar un movimiento', ruta: '/movimientos/1/editar', h1: 'Editar Movimiento',
    js: `
clic('.boton-guardar, .btn-guardar, button[type="submit"]')
await espera(() => $('.mensaje-confirmacion'))
ok('vuelve al detalle', location.pathname === '/movimientos/1', location.pathname)
ok('título de editar', txt('.mensaje-confirmacion strong') === 'Movimiento actualizado correctamente', txt('.mensaje-confirmacion strong'))`,
  },
  {
    nombre: 'Mensaje de meta creada (texto de Figma)', ruta: '/metas/nueva', h1: 'Nueva Meta',
    js: `
${fechaEnMeses}
escribir('#nombre-meta', 'Meta Toast'); escribir('#monto-meta', '1.000.000'); escribir('#fecha-meta', enMeses(12)); await pausa(50)
clic('.btn-guardar')
await espera(() => $('.mensaje-confirmacion'))
ok('título', txt('.mensaje-confirmacion strong') === 'Meta creada correctamente', txt('.mensaje-confirmacion strong'))
ok('segunda línea de Figma', txt('.mensaje-confirmacion p') === 'La verás en tus objetivos en progreso.', txt('.mensaje-confirmacion p'))`,
  },
  {
    nombre: 'Mensaje se cierra solo', ruta: '/usuario/editar', h1: 'Editar Perfil',
    js: `
clic('button[type="submit"]'); await espera(() => $('.mensaje-confirmacion'))
ok('título de perfil', txt('.mensaje-confirmacion strong') === 'Información actualizada correctamente', txt('.mensaje-confirmacion strong'))
await pausa(5300)
ok('desaparece a los 5 segundos', !$('.mensaje-confirmacion'))`,
  },
]
