export default [
  {
    nombre: 'Historial de reportes', ruta: '/reportes', titulo: 'Historial de Reportes', body: 'mod-reportes', h1: 'Historial de Reportes',
    js: `ok('menú marca Reportes', txt('.navegacion-barra a.activo') === 'Reportes')
ok('4 reportes', $$('.hist-fila').length === 4)
ok('el más reciente primero', txt('.hist-fila strong') === 'Balance Financiero' && txt('.hist-destacado-titulo') === 'Balance Financiero')
ok('periodo y fecha', /^Periodo: \\S+ \\d{4} · Generado el \\d+ \\w{3} \\d{4}$/.test(txt('.hist-fila-texto span')), txt('.hist-fila-texto span'))
clic($$('.hist-fila-enlace')[1]); await espera(() => /^\\/reportes\\/\\d+$/.test(location.pathname))
ok('ver detalle', location.pathname === '/reportes/3', location.pathname)`,
  },
  {
    nombre: 'Generar reporte', ruta: '/reportes/generar', titulo: 'Generar Reporte', body: 'mod-reportes', h1: 'Generar Reporte',
    js: `ok('3 tipos', $$('.rep-fila').length === 3)
ok('PDF elegido por defecto', $$('.rep-chip')[0].classList.contains('rep-chip-pdf'))
clic($$('.rep-fila')[1]); clic($$('.rep-chip')[1]); await pausa(30)
ok('elegir tipo', $$('.rep-fila')[1].classList.contains('rep-fila-seleccionada') && txt('.rep-selector') === 'Flujo de Caja')
ok('elegir Excel', $$('.rep-chip')[1].classList.contains('rep-chip-pdf') && !$$('.rep-chip')[0].classList.contains('rep-chip-pdf'))
clic('.rep-boton-generar'); await espera(() => location.pathname === '/reportes/vista-previa')
await espera(() => $('.vp-doc-titulo'))
ok('vista previa del tipo elegido', txt('.vp-doc-titulo') === 'Flujo de Caja' && txt('.vp-doc-sublabel') === 'Saldo proyectado al cierre')
ok('fecha de generación = hoy (RN16.6.2)', /^Generado el \\d+ \\w{3} \\d{4}$/.test(txt('.vp-doc-fecha')))
const { flujoDelMes } = await import('/src/datos/flujoCaja.js')
ok('mismos valores que Flujo de Caja (RN16.7.4)', txt('.vp-doc-valor-grande').replace(/[^0-9]/g, '') === String(Math.round(Math.abs(flujoDelMes().saldo))), txt('.vp-doc-valor-grande'))
clic('.navegacion-barra a[href="/reportes"]'); await espera(() => $('.hist-fila'))
ok('queda en el historial (RN16.1.3)', $$('.hist-fila').length === 5 && txt('.hist-destacado-titulo') === 'Flujo de Caja')`,
  },
  {
    // Figma "MOD16 · S1 · Generar Reporte (Selector de tipo abierto)".
    nombre: 'Generar reporte: menú del tipo', ruta: '/reportes/generar', h1: 'Generar Reporte',
    js: `clic('.rep-selector'); await espera(() => $('.menu-tipo-reporte'))
const m = $('.menu-tipo-reporte').getBoundingClientRect(), s = $('.rep-selector').getBoundingClientRect()
ok('menú de 660 px, 8 px debajo del campo', Math.round(m.width) === 660 && Math.round(m.top - s.bottom) === 8 && $('.rep-selector.abierto'), Math.round(m.width) + ' ' + Math.round(m.top - s.bottom))
ok('3 opciones de 44 px y check en la elegida', $$('.mtr-opcion').map((o) => o.textContent).join() === 'Balance Financiero,Flujo de Caja,Indicadores' && $$('.mtr-opcion').every((o) => Math.round(o.getBoundingClientRect().height) === 44) && $$('.mtr-check').length === 1 && $('.mtr-opcion.elegido').textContent === 'Balance Financiero')
clic($$('.mtr-opcion')[2]); await pausa(50)
ok('elegir cierra el menú y cambia el tipo', !$('.menu-tipo-reporte') && txt('.rep-selector') === 'Indicadores' && $$('.rep-fila')[2].classList.contains('rep-fila-seleccionada'))
clic('.rep-selector'); await espera(() => $('.menu-tipo-reporte'))
document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); await pausa(50)
ok('Escape cierra sin cambiar', !$('.menu-tipo-reporte') && txt('.rep-selector') === 'Indicadores')
clic('.rep-selector'); await espera(() => $('.menu-tipo-reporte'))
document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true })); await pausa(50)
ok('clic afuera cierra', !$('.menu-tipo-reporte'))`,
  },
  {
    // Figma "MOD16 · S1 · Generar Reporte (Selector de periodo abierto)". RN16.3.
    nombre: 'Generar reporte: periodo', ruta: '/reportes/generar', h1: 'Generar Reporte',
    js: `const { mesActual, nombreMes, flujoDelMes } = await import('/src/datos/flujoCaja.js')
ok('empieza en el mes actual', txt('.rep-periodo-valor') === nombreMes(mesActual()) && txt('.rep-badge') === 'META')
clic('.rep-periodo'); await espera(() => $('.panel-periodo'))
const p = $('.panel-periodo').getBoundingClientRect(), b = $('.rep-periodo').getBoundingClientRect()
ok('panel de 300 px, 8 px debajo y alineado a la izquierda', Math.round(p.width) === 300 && Math.round(p.top - b.bottom) === 8 && Math.round(p.left) === Math.round(b.left))
const anio = Number(mesActual().slice(0, 4)) - 1
clic('.pp-flecha'); await pausa(30)
clic(boton('Mar', '.pp-mes')); await pausa(30)
clic('.pp-cancelar'); await pausa(50)
ok('Cancelar no cambia el periodo', !$('.panel-periodo') && txt('.rep-periodo-valor') === nombreMes(mesActual()))
clic('.rep-periodo'); await espera(() => $('.panel-periodo'))
clic('.pp-flecha'); await pausa(30); clic(boton('Mar', '.pp-mes')); await pausa(30); clic('.pp-aplicar'); await pausa(50)
ok('Aplicar cambia el periodo', txt('.rep-periodo-valor') === 'Marzo ' + anio, txt('.rep-periodo-valor'))
clic(boton('Flujo de Caja', '.rep-fila')); await pausa(30)
clic('.rep-boton-generar'); await espera(() => $('.vp-doc-titulo'))
ok('el reporte sale con ese periodo (RN16.3.3)', txt('.vp-doc-periodo') === 'Periodo: Marzo ' + anio, txt('.vp-doc-periodo'))
ok('y con el flujo de ese mes', txt('.vp-doc-valor-grande').replace(/[^0-9]/g, '') === String(Math.round(Math.abs(flujoDelMes(anio + '-03').saldo))), txt('.vp-doc-valor-grande'))`,
  },
  {
    // Figma "MOD16 · S2b · Vista Previa (Flujo de Caja)".
    nombre: 'Vista previa flujo de caja', ruta: '/reportes/vista-previa?id=3', h1: 'Vista Previa del Reporte',
    js: `const { obtenerReporte } = await import('/src/datos/reportes.js')
const { flujoDelMes } = await import('/src/datos/flujoCaja.js')
const f = flujoDelMes(obtenerReporte(3).periodo)
ok('secciones de Figma', $$('.vp-doc-fila .vp-doc-label').map((e) => e.textContent).join() === 'INGRESOS,EGRESOS,COMPROMISOS')
ok('líneas de Figma', $$('.vp-doc-linea span').map((e) => e.textContent).join() === 'Ingresos estimados,Gastos estimados,Cuotas de deuda,Aportes a metas')
ok('chip del saldo', txt('.vp-doc-chip') === (f.saldo >= 0 ? 'Positivo' : 'Negativo') && $('.vp-doc-chip.' + (f.saldo >= 0 ? 'verde' : 'rojo')), txt('.vp-doc-chip'))
ok('cuotas con signo menos', f.cuotasDeuda === 0 || $$('.vp-doc-linea strong')[2].textContent.startsWith('-'), $$('.vp-doc-linea strong')[2].textContent)`,
  },
  {
    // Figma "MOD16 · S2c · Vista Previa (Indicadores)".
    nombre: 'Vista previa indicadores', ruta: '/reportes/vista-previa?id=2', h1: 'Vista Previa del Reporte',
    js: `const { indiceEndeudamiento } = await import('/src/datos/pasivos.js')
ok('resumen', txt('.vp-doc-sublabel') === 'Índice de salud financiera' && txt('.vp-doc-valor-grande') === '82 / 100' && !$('.vp-doc-chip'))
ok('secciones de Figma', $$('.vp-doc-fila .vp-doc-label').map((e) => e.textContent).join() === 'LIQUIDEZ,ENDEUDAMIENTO,AHORRO Y COBERTURA')
const linea = (n) => $$('.vp-doc-linea strong')[n].textContent
ok('endeudamiento calculado con su nivel', linea(1) === indiceEndeudamiento().porcentaje.toFixed(1) + '% · Bajo' && $$('.vp-doc-linea strong')[1].classList.contains('verde'), linea(1))
ok('liquidez y cobertura', linea(0) === '1.6x · Saludable' && linea(3) === 'N/A · Sin datos')`,
  },
  {
    // Figma "MOD16 · S0c · Historial de Reportes (vacío)".
    nombre: 'Historial de reportes vacío', ruta: '/home',
    js: `const { reiniciarHistorial } = await import('/src/datos/reportes.js')
reiniciarHistorial()
clic('.navegacion-barra a[href="/reportes"]'); await espera(() => $('.hist-vacio'))
ok('tarjeta vacía de 660 x 330', Math.round($('.hist-vacio').getBoundingClientRect().width) === 660 && Math.round($('.hist-vacio').getBoundingClientRect().height) === 330)
ok('textos de Figma', txt('.hist-vacio h2') === 'Aún no has generado reportes' && txt('.hist-vacio p') === 'Cuando generes un reporte aparecerá aquí con su tipo, periodo y fecha de generación.' && txt('.hist-vacio-boton') === 'Generar mi primer reporte')
ok('sin lista ni reporte más reciente, con la nota', !$('.hist-fila') && !$('.hist-destacado') && !document.body.textContent.includes('REPORTE MÁS RECIENTE') && $('.hist-nota'))
clic('.hist-vacio-boton'); await espera(() => location.pathname === '/reportes/generar')
ok('el botón lleva a Generar Reporte', location.pathname === '/reportes/generar')`,
  },
  {
    nombre: 'Vista previa balance', ruta: '/reportes/vista-previa?id=4', titulo: 'Vista Previa del Reporte', body: 'mod-reportes', h1: 'Vista Previa del Reporte',
    js: `ok('subtítulo con volver y periodo', $('.titulo-pagina p .vp-volver') && $('.titulo-pagina p .vp-meta-periodo'))
ok('secciones del balance', $$('.vp-doc-fila .vp-doc-label').map((e) => e.textContent).join(',') === 'ACTIVOS,PASIVOS,INDICADORES')
ok('total activos', txt('.vp-doc-linea strong.verde') === '$235.000.000')`,
  },
  { nombre: 'Vista previa sin id', ruta: '/reportes/vista-previa', redirige: '/reportes/generar' },
  {
    nombre: 'Detalle reporte', ruta: '/reportes/2', titulo: 'Detalle de Reporte', body: 'mod-reportes', h1: 'Detalle de Reporte',
    js: `ok('tipo', txt('.det-hero h2') === 'Indicadores')
ok('formato', $$('.det-dato-valor')[2].textContent === 'Excel')
ok('archivo no disponible', txt('.det-dato-alerta') === 'No disponible')
clic('.det-boton-generar'); await espera(() => location.pathname === '/reportes/generar')
await espera(() => $('.rep-fila'))
ok('generar de nuevo llega con el tipo y el formato', $$('.rep-fila')[2].classList.contains('rep-fila-seleccionada') && $$('.rep-chip')[1].classList.contains('rep-chip-pdf'))
const { obtenerReporte, textoPeriodo } = await import('/src/datos/reportes.js')
ok('y con el mismo periodo', txt('.rep-periodo-valor') === textoPeriodo(obtenerReporte(2).periodo), txt('.rep-periodo-valor'))`,
  },
  { nombre: 'Detalle reporte inexistente', ruta: '/reportes/99', redirige: '/reportes' },
]
