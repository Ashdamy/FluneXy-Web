// Reactivar un fondo o una plantilla inactivos. Figma: "MOD04 · S3c · Detalle
// del Fondo (Inactivo con Reactivar)", "MOD04 · S5b · Reactivar Fondo (Modal)",
// "MOD06 · S3b · Detalle de Plantilla (Inactiva con Reactivar)" y
// "MOD06 · S5b · Reactivar Plantilla (Modal)".
const fechaEnMeses = `const enMeses = (n) => { const d = new Date(); d.setMonth(d.getMonth() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') }`
export default [
  {
    nombre: 'Reactivar fondo', ruta: '/fondos/4', h1: 'Daviplata',
    js: `
ok('chip gris de inactivo', $('.chip-estado.inactivo') && txt('.chip-estado') === 'Inactivo', txt('.chip-estado'))
ok('solo el botón Reactivar', $$('.acciones-detalle button').length === 1 && boton('Reactivar Fondo'))
clic(boton('Reactivar Fondo')); await espera(() => $('.overlay-fondo-modal'))
ok('modal de reactivar', txt('.titulo-modal-fondo') === '¿Reactivar fondo?', txt('.titulo-modal-fondo'))
ok('modal con ícono de flechas y sin nota', $('.modal-reactivar .ph-arrows-clockwise') && !$('.nota-aviso-fondo'))
ok('texto de Figma', txt('.descripcion-modal-fondo') === 'El fondo Daviplata volverá a estar disponible para movimientos, metas y pagos.', txt('.descripcion-modal-fondo'))
clic('.btn-cancelar-fondo'); await pausa(50)
ok('cancelar no cambia nada', !$('.overlay-fondo-modal') && $('.chip-estado.inactivo'))
clic(boton('Reactivar Fondo')); await espera(() => $('.overlay-fondo-modal'))
clic('.btn-desactivar-fondo'); await espera(() => $('.mensaje-confirmacion'))
ok('mensaje de reactivado', txt('.mensaje-confirmacion strong') === 'Fondo reactivado correctamente', txt('.mensaje-confirmacion strong'))
ok('se queda en el detalle', location.pathname === '/fondos/4')
ok('queda activo', txt('.chip-estado') === 'Activo' && !$('.chip-estado.inactivo'), txt('.chip-estado'))
ok('vuelven Editar y Desactivar', boton('Editar Fondo') && boton('Desactivar Fondo'))`,
  },
  {
    nombre: 'Reactivar plantilla desactivada', ruta: '/plantillas/1', h1: 'Arriendo',
    js: `
clic(boton('Desactivar Plantilla')); await espera(() => $('.overlay-modal'))
clic('.btn-desactivar'); await espera(() => location.pathname === '/plantillas' && $('[title="Ver detalle"]'))
clic($$('[title="Ver detalle"]')[0]); await espera(() => location.pathname === '/plantillas/1')
await espera(() => boton('Reactivar Plantilla'))
ok('chip gris de inactiva', $('.chip-estado.inactivo') && txt('.chip-estado') === 'Inactiva', txt('.chip-estado'))
clic(boton('Reactivar Plantilla')); await espera(() => $('.overlay-modal'))
ok('modal de reactivar', txt('.contenido-desactivar h2') === '¿Reactivar plantilla?', txt('.contenido-desactivar h2'))
ok('nota de la fecha fin', txt('.texto-alerta') === 'Si la fecha fin ya pasó, tendrás que elegir una nueva fecha fin.', txt('.texto-alerta'))
clic('.btn-reactivar'); await espera(() => $('.mensaje-confirmacion'))
ok('sin fecha vencida se reactiva directo', location.pathname === '/plantillas/1' && txt('.chip-estado') === 'Activa', txt('.chip-estado'))
ok('mensaje de reactivada', txt('.mensaje-confirmacion strong') === 'Plantilla reactivada correctamente', txt('.mensaje-confirmacion strong'))`,
  },
  {
    nombre: 'Reactivar plantilla vencida pide fecha fin', ruta: '/plantillas/4', h1: 'Netflix',
    js: `${fechaEnMeses}
ok('vencida en gris', $('.chip-estado.inactivo') && txt('.chip-estado') === 'Vencida', txt('.chip-estado'))
clic(boton('Reactivar Plantilla')); await espera(() => $('.overlay-modal'))
clic('.btn-reactivar'); await espera(() => location.pathname === '/plantillas/4/editar' && $('#fecha-fin'))
ok('abre Editar Plantilla para elegir la fecha', location.search === '?reactivar=1', location.search)
ok('fecha fin mínima = hoy', $('#fecha-fin').min === enMeses(0), $('#fecha-fin').min)
clic('.btn-guardar'); await pausa(50)
ok('con la fecha vieja no se guarda', location.pathname === '/plantillas/4/editar')
escribir('#fecha-fin', enMeses(6)); clic('.btn-guardar')
await espera(() => $('.mensaje-confirmacion'))
ok('vuelve al detalle', location.pathname === '/plantillas/4', location.pathname)
ok('queda activa', txt('.chip-estado') === 'Activa', txt('.chip-estado'))
ok('mensaje de reactivada', txt('.mensaje-confirmacion strong') === 'Plantilla reactivada correctamente', txt('.mensaje-confirmacion strong'))`,
  },
  { nombre: 'Editar plantilla vencida sin reactivar', ruta: '/plantillas/4/editar', redirige: '/plantillas/4' },
]
