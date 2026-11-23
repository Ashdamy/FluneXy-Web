export default [
  {
    nombre: 'Mis Movimientos', ruta: '/movimientos', titulo: 'Mis Movimientos', h1: 'Mis Movimientos',
    js: `ok('5 filas', $$('.fila-movimiento').length === 5, $$('.fila-movimiento').length)
ok('menú marca Movimientos', txt('.navegacion-barra a.activo') === 'Movimientos')
clic($$('.fila-movimiento')[0].querySelector('[title="Ver detalle"]')); await espera(() => /^\\/movimientos\\/\\d+$/.test(location.pathname))
ok('ver detalle navega', /^\\/movimientos\\/\\d+$/.test(location.pathname), location.pathname)`,
  },
  {
    // Figma "MOD05 · S1 · Mis Movimientos (Filtros abiertos)". RN05.5.3: filtrar por tipo.
    nombre: 'Filtros de movimientos', ruta: '/movimientos', h1: 'Mis Movimientos',
    js: `const filas = () => $$('.fila-movimiento')
const nombres = () => filas().map((f) => txt(f.querySelector('.nombre-movimiento'))).join(',')
const hoy = (() => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') })()
ok('pestañas Todos, Ingresos y Gastos, con Todos elegida', $$('.filtros button').map((b) => b.textContent).join(',') === 'Todos,Ingresos,Gastos' && $('.filtros .filtro-activo').textContent === 'Todos')
clic(boton('Ingresos', '.filtros button')); await pausa(50)
ok('Ingresos: solo los 2 ingresos', filas().length === 2 && filas().every((f) => f.classList.contains('ingreso')), nombres())
clic(boton('Gastos', '.filtros button')); await pausa(50)
ok('Gastos: los 3 gastos', filas().length === 3 && filas().every((f) => f.classList.contains('gasto')), nombres())
ok('los totales no cambian con el filtro', txt('.tile-movimiento.ingreso strong') === '+$4.500.000', txt('.tile-movimiento.ingreso strong'))
clic(boton('Todos', '.filtros button')); await pausa(50)
ok('sin número en Filtros', !$('.contador-filtros'))
clic('.boton-filtros'); await espera(() => $('.panel-filtros-movimientos'))
ok('panel con título y Limpiar filtros', txt('.pfm-encabezado h4') === 'Filtrar movimientos' && txt('.pfm-limpiar') === 'Limpiar filtros')
const panel = $('.panel-filtros-movimientos').getBoundingClientRect(), b = $('.boton-filtros').getBoundingClientRect()
ok('panel 8 px debajo y alineado a la derecha del botón', Math.round(panel.top - b.bottom) === 8 && Math.round(panel.right) === Math.round(b.right), Math.round(panel.top - b.bottom) + ' ' + Math.round(panel.right - b.right))
ok('categorías de los dos tipos con Todos', $$('#filtro-categoria option').length === 11, $$('#filtro-categoria option').length)
escribir('#filtro-fondo', '2'); await pausa(30)
ok('nada cambia hasta aplicar', filas().length === 5)
clic('.pfm-cancelar'); await pausa(50)
ok('Cancelar cierra sin aplicar', !$('.panel-filtros-movimientos') && filas().length === 5)
clic('.boton-filtros'); await espera(() => $('.panel-filtros-movimientos'))
ok('al abrir otra vez no queda el borrador cancelado', $('#filtro-fondo').value === '')
escribir('#filtro-fondo', '2'); await pausa(30); clic('.pfm-aplicar'); await pausa(50)
ok('Fondo 2: Netflix y Transporte', nombres() === 'Netflix,Transporte', nombres())
ok('Filtros muestra 1', txt('.contador-filtros') === '1')
clic('.boton-filtros'); await espera(() => $('.panel-filtros-movimientos'))
clic($$('.pfm-tipo')[2]); await pausa(30)
ok('con Gastos solo hay categorías de gasto', $$('#filtro-categoria option').length === 6)
escribir('#filtro-categoria', 'Transporte'); await pausa(30); clic('.pfm-aplicar'); await pausa(50)
ok('Fondo + Gastos + Transporte', nombres() === 'Transporte' && txt('.contador-filtros') === '2' && $('.filtros .filtro-activo').textContent === 'Gastos', nombres())
clic('.boton-filtros'); await espera(() => $('.panel-filtros-movimientos'))
clic($$('.pfm-tipo')[1]); await pausa(30)
ok('pasar a Ingresos borra la categoría de gasto', $('#filtro-categoria').value === '')
clic('.pfm-limpiar'); await pausa(30)
ok('Limpiar filtros vuelve todo al inicio', $('#filtro-fondo').value === '' && $$('.pfm-tipo')[0].classList.contains('elegido'))
escribir($$('.pfm-fechas input')[0], hoy); escribir($$('.pfm-fechas input')[1], '2020-01-01'); await pausa(30)
ok('desde después de hasta: no se puede aplicar', $('.pfm-aplicar').disabled && $('.pfm-error'))
escribir($$('.pfm-fechas input')[1], hoy); await pausa(30); clic('.pfm-aplicar'); await pausa(50)
ok('rango de hoy: los 2 de hoy', filas().length === 2 && txt('.contador-filtros') === '1', nombres())
escribir('.busqueda input', 'zzz'); await pausa(50)
ok('sin resultados: mensaje', filas().length === 0 && txt('.sin-resultados-movimientos') === 'No hay movimientos que coincidan con la búsqueda o los filtros.')
escribir('.busqueda input', ''); await pausa(30)
clic('.boton-filtros'); await espera(() => $('.panel-filtros-movimientos'))
document.querySelector('h1').dispatchEvent(new MouseEvent('mousedown', { bubbles: true })); await pausa(50)
ok('clic afuera cierra', !$('.panel-filtros-movimientos'))
clic('.boton-filtros'); await espera(() => $('.panel-filtros-movimientos'))
document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); await pausa(50)
ok('Escape cierra', !$('.panel-filtros-movimientos'))`,
  },
  { nombre: 'Nuevo ingreso', ruta: '/movimientos/nuevo?tipo=ingreso', titulo: 'Nuevo Movimiento | Ingreso', body: 'mod-form-movimiento', h1: 'Nuevo Movimiento' },
  {
    nombre: 'Nuevo gasto saldo insuficiente', ruta: '/movimientos/nuevo?tipo=gasto', titulo: 'Nuevo Movimiento | Gasto', h1: 'Nuevo Movimiento',
    js: `escribir('#monto', '99.000.000'); await pausa(100); clic(boton('Guardar Movimiento')); await pausa(150)
ok('no guarda con saldo insuficiente', location.pathname === '/movimientos/nuevo')`,
  },
  { nombre: 'Detalle movimiento', ruta: '/movimientos/1', titulo: 'Detalle del Movimiento', body: 'mod-detalle-movimiento', h1: 'Detalle del Movimiento' },
  { nombre: 'Editar movimiento', ruta: '/movimientos/1/editar', titulo: 'Editar Movimiento', body: 'mod-editar-movimiento', h1: 'Editar Movimiento' },
  {
    nombre: 'Cambiar tipo sin saldo (conflicto 08)', ruta: '/movimientos/1/editar', h1: 'Editar Movimiento',
    js: `ok('selector con el tipo actual', $$('.opcion-alternador').length === 2 && $('.opcion-alternador.activo-ingreso'))
clic($$('.opcion-alternador')[1]); await pausa(30)
ok('cambia a gasto: badge y categorías de gasto', txt('.badge-tipo') === 'GASTO' && $('.opcion-alternador.activo-gasto'))
clic('.boton-guardar'); await pausa(80)
ok('ingreso de $2.500.000 a gasto deja Bancolombia en negativo: no se guarda (RN05.0.1)', location.pathname === '/movimientos/1/editar')`,
  },
  {
    nombre: 'Cambiar tipo (conflicto 08)', ruta: '/movimientos/2/editar', h1: 'Editar Movimiento',
    js: `const [mov, fon] = await Promise.all(['movimientos', 'fondos'].map((m) => import('/src/datos/' + m + '.js')))
const antes = fon.obtenerFondo(2).saldo
clic($$('.opcion-alternador')[0]); await pausa(30); clic('.boton-guardar'); await espera(() => location.pathname === '/movimientos/2')
ok('se guarda como ingreso con categoría de ingreso', mov.obtenerMovimiento(2).tipo === 'ingreso' && mov.obtenerMovimiento(2).categoria === 'Salario', mov.obtenerMovimiento(2).categoria)
ok('el saldo sube el doble del monto (RN05.3.4)', fon.obtenerFondo(2).saldo === antes + 90000, antes + ' -> ' + fon.obtenerFondo(2).saldo)`,
  },
  {
    // Figma "MOD05 · S4b · Editar Movimiento (Ingreso)".
    nombre: 'Editar un ingreso en verde', ruta: '/movimientos/1/editar', h1: 'Editar Movimiento',
    js: `const verde = 'rgb(52, 211, 153)'
const color = (sel) => getComputedStyle($(sel)).color
ok('banner de ingreso', $('.banner-editar.banner-ingreso'))
ok('monto actual en verde con +', color('.monto-banner strong') === verde && txt('.monto-banner strong') === '+$2.500.000', color('.monto-banner strong') + ' ' + txt('.monto-banner strong'))
ok('etiqueta INGRESO en verde y sin cortarse', color('.badge-tipo') === verde && $('.badge-tipo').scrollWidth <= $('.badge-tipo').clientWidth, color('.badge-tipo'))
clic($$('.opcion-alternador')[1]); await pausa(30)
ok('al pasar a gasto la etiqueta vuelve a rojo', txt('.badge-tipo') === 'GASTO' && color('.badge-tipo') === 'rgb(248, 113, 113)', color('.badge-tipo'))
ok('el banner sigue mostrando lo guardado', $('.banner-editar.banner-ingreso'))`,
  },
  {
    // HU05.4 paso 13: "muestra el mensaje … y actualiza el detalle del movimiento".
    nombre: 'Desactivar desde el detalle se queda en el detalle', ruta: '/movimientos/3', h1: 'Detalle del Movimiento',
    js: `clic(boton('Desactivar')); await espera(() => $('.boton-peligro'))
clic('.boton-peligro'); await espera(() => $('.mensaje-confirmacion'))
ok('se queda en el detalle', location.pathname === '/movimientos/3', location.pathname)
ok('mensaje de desactivado', txt('.mensaje-confirmacion strong') === 'Movimiento desactivado correctamente')
ok('el detalle lo muestra inactivo, con el chip gris', $('.chip-estado.inactivo') && txt('.chip-estado') === 'Inactivo')
ok('ya no tiene Editar ni Desactivar (RN05.4.6)', !$('.acciones-detalle'))`,
  },
  {
    nombre: 'Editar un gasto sigue en rojo', ruta: '/movimientos/2/editar', h1: 'Editar Movimiento',
    js: `ok('banner sin la clase de ingreso', !$('.banner-ingreso'))
ok('monto actual en rojo', getComputedStyle($('.monto-banner strong')).color === 'rgb(248, 113, 113)', getComputedStyle($('.monto-banner strong')).color)`,
  },
]
