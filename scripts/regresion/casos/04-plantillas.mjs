export default [
  { nombre: 'Mis Plantillas', ruta: '/plantillas', titulo: 'Mis Plantillas', body: 'mod-plantillas', h1: 'Mis Plantillas', js: `ok('tarjetas', $$('.card-plantilla').length >= 4, $$('.card-plantilla').length)
ok('menú marca Plantillas', txt('.navegacion-barra a.activo') === 'Plantillas')` },
  { nombre: 'Nueva plantilla', ruta: '/plantillas/nueva?tipo=gasto', titulo: 'Nueva Plantilla', body: 'mod-plantilla-form mod-plantilla-crear', h1: 'Nueva Plantilla' },
  { nombre: 'Detalle plantilla', ruta: '/plantillas/1', titulo: 'Detalle de Plantilla', body: 'mod-plantilla-detalle' },
  { nombre: 'Editar plantilla', ruta: '/plantillas/1/editar', titulo: 'Editar Plantilla', body: 'mod-plantilla-form mod-plantilla-editar', h1: 'Editar Plantilla' },
  {
    nombre: 'Cambiar tipo de plantilla (conflicto 08)', ruta: '/plantillas/1/editar', h1: 'Editar Plantilla',
    js: `const pla = await import('/src/datos/plantillas.js')
ok('selector con el tipo actual (gasto)', $$('.toggle-tipo').length === 2 && $('.toggle-tipo.activo').dataset.tipo === 'gasto')
clic($('.toggle-tipo[data-tipo="ingreso"]')); await pausa(30)
ok('badge cambia a INGRESO', txt('.badge-tipo-monto') === 'INGRESO')
clic('.btn-guardar'); await espera(() => location.pathname === '/plantillas')
ok('se guarda como ingreso con categoría de ingreso (RN06.2.7)', pla.obtenerPlantilla(1).tipo === 'ingreso' && pla.obtenerPlantilla(1).categoria === 'Salario', pla.obtenerPlantilla(1).categoria)`,
  },
  {
    nombre: 'Editar plantilla de ingreso: monto en verde', ruta: '/plantillas/3/editar', h1: 'Editar Plantilla',
    js: `ok('monto actual en verde', getComputedStyle($('.monto-saldo-franja')).color === 'rgb(52, 211, 153)', getComputedStyle($('.monto-saldo-franja')).color)`,
  },
]
