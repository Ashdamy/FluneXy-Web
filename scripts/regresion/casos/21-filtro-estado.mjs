// Filtro "Todos / Activos / Inactivos" de los listados. Figma "Mis Fondos /
// Mis Activos / Mis Pasivos (Filtro de estado abierto)". Metas está en 09-metas.
const filtro = (tarjeta, inactiva) => `const tarjetas = () => $$('${tarjeta}')
const elegir = async (i) => { clic('.filtro-todos'); await espera(() => $('.menu-filtro-estado')); clic($$('.opcion-filtro-estado')[i]); await pausa(50) }
ok('filtro dice Todos y el menú está cerrado', txt('.filtro-todos') === 'Todos' && !$('.menu-filtro-estado'))
clic('.filtro-todos'); await espera(() => $('.menu-filtro-estado'))
ok('menú con Todos, Activos e Inactivos', $$('.opcion-filtro-estado').map((o) => o.textContent).join(',') === 'Todos,Activos,Inactivos')
ok('Todos elegido, con check', $$('.opcion-filtro-estado')[0].classList.contains('elegida') && $('.opcion-filtro-estado.elegida .ph-check'))
const menu = $('.menu-filtro-estado').getBoundingClientRect(), boton = $('.filtro-todos').getBoundingClientRect()
ok('menú 8 px debajo del botón y alineado a la izquierda', Math.round(menu.top - boton.bottom) === 8 && Math.round(menu.left) === Math.round(boton.left), Math.round(menu.top - boton.bottom) + ' ' + Math.round(menu.left - boton.left))
clic('.filtro-todos'); await pausa(50)
ok('el botón también lo cierra', !$('.menu-filtro-estado'))
clic('.filtro-todos'); await espera(() => $('.menu-filtro-estado'))
$('.filtro-todos').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); await pausa(50)
ok('Escape lo cierra', !$('.menu-filtro-estado'))
ok('Todos: 4', tarjetas().length === 4, tarjetas().length)
await elegir(1)
ok('Activos: 3 y el menú se cierra', tarjetas().length === 3 && !$('.menu-filtro-estado') && txt('.filtro-todos') === 'Activos', tarjetas().length)
await elegir(2)
ok('Inactivos: 1, el inactivo', tarjetas().length === 1 && tarjetas()[0].matches('${inactiva}'), tarjetas().length)
escribir('.busqueda input', 'zzz'); await pausa(50)
ok('se combina con la búsqueda', tarjetas().length === 0)
escribir('.busqueda input', ''); await elegir(0)
ok('Todos otra vez: 4', tarjetas().length === 4)`

export default [
  { nombre: 'Filtro de Fondos', ruta: '/fondos', h1: 'Mis Fondos', js: filtro('.tarjeta-activo', '.inactivo') },
  { nombre: 'Filtro de Activos', ruta: '/activos', h1: 'Mis Activos', js: filtro('.tarjeta-bien', '.inactivo') },
  { nombre: 'Filtro de Pasivos', ruta: '/pasivos', h1: 'Mis Pasivos', js: filtro('.tarjeta-deuda', '.inactiva') },
]
