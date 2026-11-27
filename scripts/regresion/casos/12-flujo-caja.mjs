// Los datos se leen con import() del mismo modulo que usa la app (servidor de Vite).
export default [
  {
    nombre: 'Flujo de caja', ruta: '/flujo-caja', titulo: 'Flujo de Caja', body: 'mod-flujo-caja', h1: 'Flujo de Caja',
    js: `const { flujoDelMes } = await import('/src/datos/flujoCaja.js')
const f = flujoDelMes()
const n = (s) => Number(s.replace(/[^0-9]/g, '')) * (s.trim().startsWith('-') ? -1 : 1)
const montos = $$('.monto-componente').map((e) => txt(e))
ok('menú marca Flujo de caja', txt('.navegacion-barra a.activo') === 'Flujo de caja')
ok('4 componentes', montos.length === 4)
ok('saldo = ingresos - gastos - cuotas - metas (RN12.6.1)', n(txt('.tarjeta-saldo-proyectado h2')) === n(montos[0]) + n(montos[1]) + n(montos[2]) + n(montos[3]), montos.join(' ') + ' = ' + txt('.tarjeta-saldo-proyectado h2'))
ok('cuotas del mes de pasivos activos', f.cuotasDeuda > 0, f.cuotasDeuda)
ok('ahorro de metas = ahorro mensual de metas en progreso', f.ahorroMetas === 1000000 + 1805556 + 833334, f.ahorroMetas)
ok('pill según el signo', $('.pill-saldo').classList.contains(f.saldo >= 0 ? 'positivo' : 'negativo'))
ok('periodo = mes actual', /^(Enero|Febrero|Marzo|Abril|Mayo|Junio|Julio|Agosto|Septiembre|Octubre|Noviembre|Diciembre) \\d{4}$/.test(txt('.texto-periodo')), txt('.texto-periodo'))`,
  },
  {
    nombre: 'Flujo sigue a Movimientos', ruta: '/movimientos/nuevo?tipo=ingreso', h1: 'Nuevo Movimiento',
    js: `const { flujoDelMes } = await import('/src/datos/flujoCaja.js')
const antes = flujoDelMes().ingresos
escribir('#monto', '100.000'); await pausa(50); clic(boton('Guardar Movimiento')); await espera(() => location.pathname === '/movimientos')
clic('.navegacion-barra a[href="/flujo-caja"]'); await espera(() => $('.monto-componente'))
ok('un ingreso nuevo suma a Ingresos Estimados', flujoDelMes().ingresos === antes + 100000, antes + ' -> ' + flujoDelMes().ingresos)
ok('y se ve en la pantalla', txt($('.monto-componente')) === '+$' + (antes + 100000).toLocaleString('es-CO'), txt($('.monto-componente')))`,
  },
  {
    // Figma "MOD12 · S1 · Flujo de Caja (Selector de periodo abierto)".
    nombre: 'Selector de periodo', ruta: '/flujo-caja', h1: 'Flujo de Caja',
    js: `const { flujoDelMes, nombreMes, mesActual } = await import('/src/datos/flujoCaja.js')
const actual = mesActual(), anio = Number(actual.slice(0, 4))
ok('cerrado al entrar y muestra el mes actual', !$('.panel-periodo') && txt('.texto-periodo') === nombreMes(actual))
clic('.selector-periodo'); await espera(() => $('.panel-periodo'))
ok('panel con el año y 12 meses', txt('.pp-anio strong') === String(anio) && $$('.pp-mes').length === 12)
ok('el mes actual viene elegido', $$('.pp-mes')[Number(actual.slice(5)) - 1].classList.contains('elegido'))
const p = $('.panel-periodo').getBoundingClientRect(), b = $('.selector-periodo').getBoundingClientRect()
ok('8 px debajo del botón y alineado a la derecha', Math.round(p.top - b.bottom) === 8 && Math.round(p.right) === Math.round(b.right) && Math.round(p.width) === 300)
clic('.pp-flecha[aria-label="Año siguiente"]'); await pausa(30)
ok('la flecha cambia el año', txt('.pp-anio strong') === String(anio + 1))
clic($$('.pp-mes')[0]); await pausa(30)
clic('.pp-cancelar'); await pausa(50)
ok('Cancelar no cambia el periodo', !$('.panel-periodo') && txt('.texto-periodo') === nombreMes(actual) && location.search === '')
clic('.selector-periodo'); await espera(() => $('.panel-periodo'))
ok('al abrir otra vez vuelve al año aplicado', txt('.pp-anio strong') === String(anio))
clic('.pp-flecha[aria-label="Año siguiente"]'); await pausa(30); clic($$('.pp-mes')[0]); await pausa(30); clic('.pp-aplicar'); await pausa(80)
const enero = (anio + 1) + '-01'
ok('Aplicar cambia el periodo y la URL', txt('.texto-periodo') === nombreMes(enero) && location.search === '?mes=' + enero, location.search)
const f = flujoDelMes(enero)
ok('los montos son los de ese mes', txt('.tarjeta-saldo-proyectado h2') === (f.saldo < 0 ? '-' : '') + '$' + Math.round(Math.abs(f.saldo)).toLocaleString('es-CO'), txt('.tarjeta-saldo-proyectado h2'))
clic('.selector-periodo'); await espera(() => $('.panel-periodo'))
document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); await pausa(50)
ok('Escape cierra', !$('.panel-periodo'))`,
  },
  {
    // Figma "MOD12 · S1c · Flujo de Caja (Saldo proyectado negativo)".
    nombre: 'Saldo proyectado negativo', ruta: '/flujo-caja?mes=2099-01', h1: 'Flujo de Caja',
    js: `ok('periodo de la URL', txt('.texto-periodo') === 'Enero 2099')
ok('sin ingresos el saldo queda negativo', txt('.tarjeta-saldo-proyectado h2').startsWith('-$'), txt('.tarjeta-saldo-proyectado h2'))
ok('chip Negativo en rojo', txt('.pill-saldo') === 'Negativo' && getComputedStyle($('.pill-saldo')).color === 'rgb(248, 113, 113)', getComputedStyle($('.pill-saldo')).color)
ok('un componente en cero se muestra sin signo', txt($('.monto-componente')) === '$0', txt($('.monto-componente')))`,
  },
  {
    nombre: 'Periodo inválido en la URL', ruta: '/flujo-caja?mes=2026-13', h1: 'Flujo de Caja',
    js: `const { nombreMes, mesActual } = await import('/src/datos/flujoCaja.js')
ok('usa el mes actual', txt('.texto-periodo') === nombreMes(mesActual()))`,
  },
  {
    nombre: 'Flujo vacío', ruta: '/home',
    js: `const [mov, pla, pas, met] = await Promise.all(['movimientos', 'plantillas', 'pasivos', 'metas'].map((m) => import('/src/datos/' + m + '.js')))
mov.listarMovimientos().forEach((m) => mov.desactivarMovimiento(m.id))
pla.listarPlantillas().forEach((p) => pla.desactivarPlantilla(p.id))
pas.listarPasivos().forEach((p) => pas.desactivarPasivo(p.id))
met.listarMetas().forEach((m) => met.desactivarMeta(m.id))
clic('.navegacion-barra a[href="/flujo-caja"]'); await espera(() => $('.flujo-vacio'))
ok('sin información: estado vacío (RN12.6.5)', $('.flujo-vacio') && $('.selector-periodo.selector-vacio'))
ok('texto del vacío', txt('.flujo-vacio h2') === 'Sin información financiera')`,
  },
]
