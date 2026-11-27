export default [
  {
    nombre: 'Mis Alertas', ruta: '/alertas', titulo: 'Mis Alertas', body: 'mod-alertas mod-alertas-lista', h1: 'Mis Alertas',
    js: `const t = () => $$('.alerta-tarjeta')
ok('menú marca Alertas', txt('.navegacion-barra a.activo') === 'Alertas3', txt('.navegacion-barra a.activo'))
ok('3 tarjetas', t().length === 3)
ok('resumen 2 activas de 3', txt('.alerta-suma-pill') === '2 activas de 3' && txt('.alerta-suma-total') === '3', txt('.alerta-suma-pill'))
ok('umbral con formato del tipo', txt(t()[0].querySelector('.alerta-info span')) === 'UMBRAL: 35%' && txt(t()[1].querySelector('.alerta-info span')) === 'UMBRAL: 1.0x' && txt(t()[2].querySelector('.alerta-info span')) === 'UMBRAL: $3.000.000/mes')
ok('endeudamiento actual calculado', /^\\d+(\\.\\d)?%$/.test(txt(t()[0].querySelector('.alerta-medida strong'))), txt(t()[0].querySelector('.alerta-medida strong')))
ok('inactiva: "—", estado inactiva, Ver y Editar sin Desactivar (conflicto 26)', txt(t()[2].querySelector('.alerta-medida strong')) === '—' && t()[2].querySelector('.alerta-estado-inactiva') && t()[2].querySelectorAll('.alerta-accion').length === 2 && t()[2].querySelector('[title="Editar"]') && !t()[2].querySelector('[title="Desactivar"]'))
clic(t()[0].querySelector('[title="Desactivar"]')); await espera(() => $('.overlay-alerta-modal'))
ok('modal con clase de body', document.body.className === 'mod-alertas mod-alertas-desactivar', document.body.className)
ok('vista previa con las clases del prototipo', $('.preview-alerta .preview-icono-alerta') && $('.preview-info-alerta h3') && txt('.preview-estado-alerta') === 'Activa')
clic('.btn-cancelar-alerta'); await pausa(50)
ok('cancelar cierra', !$('.overlay-alerta-modal'))
clic(t()[0].querySelector('[title="Desactivar"]')); await espera(() => $('.btn-desactivar-alerta')); clic('.btn-desactivar-alerta'); await pausa(60)
ok('desactivar (RN15.5)', txt('.alerta-suma-pill') === '1 activa de 3' && t()[0].querySelector('.alerta-estado-inactiva'), txt('.alerta-suma-pill'))
clic(t()[1]); await espera(() => location.pathname === '/alertas/2')
ok('clic en la tarjeta abre el detalle', location.pathname === '/alertas/2')`,
  },
  {
    nombre: 'Nueva alerta', ruta: '/alertas/nueva', titulo: 'Configurar Alerta', body: 'mod-alertas mod-alertas-configurar', h1: 'Nueva Alerta',
    js: `ok('3 tipos', $$('.fund-card').length === 3)
ok('vista previa', txt('.calc-monto') === 'Endeudamiento ≥ 35%', txt('.calc-monto'))
clic($$('.fund-card')[2]); await pausa(30)
ok('elegir tipo cambia la selección y el desplegable', $$('.fund-card')[2].classList.contains('seleccionada') && txt('.alerta-input') === 'Gasto Mensual')
escribir('[name="umbral"]', '0'); clic('.btn-guardar-alerta'); await pausa(50)
ok('umbral cero no se guarda (RN15.3.1)', location.pathname === '/alertas/nueva')
escribir('[name="umbral"]', '2500000'); await pausa(30)
ok('vista previa en pesos', txt('.calc-monto') === 'Gasto Mensual ≥ $2.500.000', txt('.calc-monto'))
clic('.alerta-input-toggle'); await pausa(30)
ok('interruptor OFF', txt('.alerta-input-toggle') === 'OFF · Notificaciones Inactivas' && txt('.info-chip.gris') === 'Inactiva')
clic('.alerta-input-toggle'); await pausa(30)
clic('.btn-guardar-alerta'); await espera(() => location.pathname === '/alertas')
await espera(() => $$('.alerta-tarjeta').length === 4)
ok('se guarda y aparece', $$('.alerta-tarjeta').length === 4 && txt('.alerta-suma-pill') === '3 activas de 4', txt('.alerta-suma-pill'))`,
  },
  {
    nombre: 'Porcentaje mayor a 100', ruta: '/alertas/nueva', h1: 'Nueva Alerta',
    js: `escribir('[name="umbral"]', '150'); clic('.btn-guardar-alerta'); await pausa(50)
ok('no se guarda', location.pathname === '/alertas/nueva')`,
  },
  {
    nombre: 'Detalle alerta', ruta: '/alertas/1', titulo: 'Detalle de Alerta', body: 'mod-alertas mod-alertas-detalle', h1: 'Detalle de Alerta',
    js: `ok('tipo', txt('.hero-titulo') === 'Endeudamiento')
ok('umbral', txt('.hero-umbral') === 'Umbral configurado: 35%')
ok('distancia al umbral', /^Faltan \\d+\\.\\d pts para el umbral$/.test(txt('.hero-faltan')), txt('.hero-faltan'))
ok('último valor detectado (RN15.8.2)', txt('.c-valor') === '35.2%', txt('.c-valor'))
ok('5 recuadros (sin fecha de creación)', $$('.tile').length === 5)
ok('origen', $$('.tile strong')[3].textContent === 'Balance')
ok('banner al historial', $('.aporte-banner').getAttribute('href') === '/alertas/historial')
clic('.btn-desactivar'); await espera(() => $('.overlay-alerta-modal'))
ok('modal desde el detalle', document.body.className === 'mod-alertas mod-alertas-detalle mod-alertas-desactivar', document.body.className)
clic('.btn-desactivar-alerta'); await espera(() => location.pathname === '/alertas')
ok('vuelve al listado', location.pathname === '/alertas')`,
  },
  { nombre: 'Detalle alerta inactiva', ruta: '/alertas/3', h1: 'Detalle de Alerta', js: `ok('con Editar y sin Desactivar (conflicto 26, RN15.5.3)', $('.btn-editar') && !$('.btn-desactivar'))
ok('estado INACTIVA', txt('.tile-indigo strong') === 'INACTIVA')` },
  { nombre: 'Detalle alerta inexistente', ruta: '/alertas/99', redirige: '/alertas' },
  {
    nombre: 'Editar alerta', ruta: '/alertas/2/editar', titulo: 'Editar Alerta', body: 'mod-alertas mod-alertas-configurar', h1: 'Editar Alerta',
    js: `ok('tipo precargado', $$('.fund-card')[1].classList.contains('seleccionada'))
ok('umbral precargado', $('[name="umbral"]').value === '1')
ok('símbolo ≤ para liquidez', txt('.simbolo') === '≤')
escribir('[name="umbral"]', '1,2'); clic('.btn-guardar-alerta'); await espera(() => location.pathname === '/alertas/2')
await espera(() => $('.hero-umbral'))
ok('guarda y vuelve al detalle', txt('.hero-umbral') === 'Umbral configurado: 1.2x', txt('.hero-umbral'))`,
  },
  {
    nombre: 'Reactivar alerta inactiva', ruta: '/alertas/3/editar', titulo: 'Editar Alerta', h1: 'Editar Alerta',
    js: `ok('el formulario se abre', location.pathname === '/alertas/3/editar' && $('.alerta-input-toggle'))
ok('el interruptor empieza en OFF', txt('.alerta-input-toggle') === 'OFF · Notificaciones Inactivas')
clic('.alerta-input-toggle'); await pausa(30); clic('.btn-guardar-alerta'); await espera(() => location.pathname === '/alertas/3')
await espera(() => $('.tile-indigo strong'))
ok('queda activa (HU15.4)', txt('.tile-indigo strong') === 'ACTIVA' && $('.btn-desactivar'))`,
  },
  {
    nombre: 'Historial de alertas', ruta: '/alertas/historial', titulo: 'Historial de Alertas', body: 'mod-alertas mod-alertas-historial', h1: 'Historial de Alertas',
    js: `const fechas = await import('/src/datos/alertas.js').then((m) => m.listarHistorial().map((h) => h.fecha))
ok('4 alertas generadas', $$('.alerta-tarjeta').length === 4)
ok('de la más reciente a la más antigua (RN15.7.1)', fechas.every((f, i) => i === 0 || fechas[i - 1] >= f))
ok('motivo y valor', txt('.alerta-info h4') === 'Endeudamiento superó 35%' && txt('.alerta-medida strong') === '35.2%')
ok('sin notificar', txt($$('.alerta-estado')[3]) === 'Sin notificar')
ok('total', txt('.alerta-suma-total') === '4')`,
  },
  {
    // Figma "MOD15 · S2c · Configurar Alerta (Tipo abierto)".
    nombre: 'Menú del tipo de alerta', ruta: '/alertas/nueva', h1: 'Nueva Alerta',
    js: `ok('cerrado al entrar', !$('.menu-tipo-alerta'))
clic('.selector-tipo-alerta'); await pausa(50)
ok('abre con los 3 tipos', $$('.opcion-tipo-alerta').map((b) => b.textContent).join(',') === 'Endeudamiento,Liquidez,Gasto Mensual', $$('.opcion-tipo-alerta').map((b) => b.textContent).join(','))
ok('check en el elegido', txt('.opcion-tipo-alerta.elegida') === 'Endeudamiento' && $('.opcion-tipo-alerta.elegida .ph-check'))
clic($$('.opcion-tipo-alerta')[1]); await pausa(50)
ok('elegir cierra el menú', !$('.menu-tipo-alerta'))
ok('el desplegable y las tarjetas eligen lo mismo', txt('.selector-tipo-alerta') === 'Liquidez' && txt('.fund-card.seleccionada strong') === 'Liquidez', txt('.selector-tipo-alerta') + ' / ' + txt('.fund-card.seleccionada strong'))
clic($$('.fund-card')[2]); await pausa(50)
ok('elegir una tarjeta cambia el desplegable', txt('.selector-tipo-alerta') === 'Gasto Mensual', txt('.selector-tipo-alerta'))`,
  },
  {
    // Figma "MOD15 · S2b · Configurar Alerta (Interruptor OFF)".
    nombre: 'Interruptor en OFF', ruta: '/alertas/nueva', h1: 'Nueva Alerta',
    js: `clic('.alerta-input-toggle'); await pausa(50)
ok('texto OFF y estilo apagado', $('.alerta-input-toggle.apagado') && txt('.alerta-input-toggle') === 'OFF · Notificaciones Inactivas', txt('.alerta-input-toggle'))
ok('chip Inactiva en gris', txt('.info-chip.gris') === 'Inactiva')
clic('.alerta-input-toggle'); await pausa(50)
ok('vuelve a ON', !$('.alerta-input-toggle.apagado') && txt('.info-chip.indigo') === 'Activa')`,
  },
  {
    // Figma "MOD15 · S4 · Historial de Alertas (Filtro por rango de fechas)". RN15.7.3.
    nombre: 'Historial: filtro por rango de fechas', ruta: '/alertas/historial', h1: 'Historial de Alertas',
    js: `const { listarHistorial, delMesActual } = await import('/src/datos/alertas.js')
const todas = listarHistorial().length, delMes = delMesActual(listarHistorial()).length
const tarjetas = () => $$('.alerta-tarjeta').length
ok('sin filtro: "Todas las fechas" y todas las alertas', txt('.boton-rango span') === 'Todas las fechas' && tarjetas() === todas, tarjetas())
clic('.boton-rango'); await espera(() => $('.panel-rango'))
const p = $('.panel-rango').getBoundingClientRect(), b = $('.boton-rango').getBoundingClientRect()
ok('panel de 360 px, 8 px debajo y alineado a la derecha', Math.round(p.width) === 360 && Math.round(p.top - b.bottom) === 8 && Math.round(p.right) === Math.round(b.right))
ok('7 atajos y dos meses', $$('.rf-atajo').length === 7 && $$('.rf-mes').length === 2)
clic(boton('Mes', '.rf-atajo')); await pausa(50)
ok('el atajo Mes marca del 1 a hoy', $('.rf-atajo.elegido').textContent === 'Mes' && txt('.rf-caja strong').startsWith('1 '), txt('.rf-caja strong'))
clic('.rf-cancelar'); await pausa(50)
ok('Cancelar no filtra', !$('.panel-rango') && tarjetas() === todas && location.search === '')
clic('.boton-rango'); await espera(() => $('.panel-rango'))
clic(boton('Mes', '.rf-atajo')); await pausa(30); clic('.rf-aplicar'); await pausa(80)
ok('Aplicar Mes: solo las del mes', tarjetas() === delMes && /desde=\\d{4}-\\d{2}-01/.test(location.search), tarjetas() + ' ' + location.search)
ok('el botón muestra el rango', txt('.boton-rango span') !== 'Todas las fechas' && $('.boton-rango.con-filtro'))
clic('.boton-rango'); await espera(() => $('.panel-rango'))
for (let i = 0; i < 24; i++) clic($('.rf-chevron[aria-label="Mes anterior"]'))
await pausa(30)
const dias = () => $$('.rf-mes')[0].querySelectorAll('.rf-dia:not(.vacio)')
clic(dias()[0]); await pausa(30)
ok('un clic elige el inicio y pasa a Personalizado', $('.rf-atajo.elegido').textContent === 'Personalizado' && $$('.rf-dia.extremo').length === 1)
clic(dias()[1]); await pausa(30)
ok('el segundo clic elige el final', $$('.rf-dia.extremo').length === 2)
clic('.rf-aplicar'); await pausa(80)
ok('rango sin alertas: mensaje', tarjetas() === 0 && txt('.alerta-sin-resultados') === 'No hay alertas generadas en ese rango de fechas.', tarjetas())
clic('.boton-rango'); await espera(() => $('.rf-quitar'))
clic('.rf-quitar'); await pausa(80)
ok('Ver todas las fechas quita el filtro', tarjetas() === todas && location.search === '' && txt('.boton-rango span') === 'Todas las fechas')
clic('.boton-rango'); await espera(() => $('.panel-rango'))
document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); await pausa(50)
ok('Escape cierra', !$('.panel-rango'))`,
  },
  {
    nombre: 'Historial: rango desde la URL', ruta: '/alertas/historial?desde=2020-01-01&hasta=2020-01-31', h1: 'Historial de Alertas',
    js: `ok('aplica el rango de la URL', $$('.alerta-tarjeta').length === 0 && txt('.boton-rango span') === '1 Ene – 31 Ene 2020', txt('.boton-rango span'))`,
  },
  {
    // Figma "MOD15 · S3 · Detalle de Alerta (5 datos, textos de alerta)".
    nombre: 'Detalle de alerta: textos de Figma', ruta: '/alertas/1', h1: 'Detalle de Alerta',
    js: `const y = (s) => Math.round($(s).getBoundingClientRect().top + scrollY)
ok('subtítulo y etiqueta: Indicador financiero', txt('.encabezado-pagina p, header p') !== null && txt('.badge-tipo') === 'Indicador financiero', txt('.badge-tipo'))
ok('sin los textos copiados de Metas', !document.body.textContent.includes('Meta Financiera') && !document.body.textContent.includes('En Progreso'))
ok('chip verde "Bajo el umbral" (6.3% de 35%)', txt('.chip-estado') === 'Bajo el umbral' && $('.chip-estado.seguro') && getComputedStyle($('.chip-estado')).color === 'rgb(52, 211, 153)', txt('.chip-estado'))
const anchos = $$('.tile').map((t) => Math.round(t.getBoundingClientRect().width))
ok('3 recuadros de 353 y 2 de 540', anchos.join() === '353,353,353,540,540', anchos.join())
ok('posiciones de Figma (±1 px): 100, 306, 448, 524, 620, 728', [y('.hero-card'), y('.calc-card'), y('.tile'), y('.tile:nth-child(4)'), y('.aporte-banner'), y('.acciones-alerta')].every((v, i) => Math.abs(v - [100, 306, 448, 524, 620, 728][i]) <= 1), [y('.hero-card'), y('.calc-card'), y('.tile'), y('.tile:nth-child(4)'), y('.aporte-banner'), y('.acciones-alerta')].join())`,
  },
  {
    nombre: 'Detalle de alerta de liquidez', ruta: '/alertas/2', h1: 'Detalle de Alerta',
    js: `ok('liquidez 1.6x con umbral 1.0x: "Sobre el umbral" en verde', txt('.chip-estado') === 'Sobre el umbral' && $('.chip-estado.seguro'), txt('.chip-estado'))`,
  },
  {
    nombre: 'Detalle de alerta inactiva', ruta: '/alertas/3', h1: 'Detalle de Alerta',
    js: `ok('chip gris "Inactiva" y etiqueta Control de gastos', txt('.chip-estado') === 'Inactiva' && $('.chip-estado.inactiva') && txt('.badge-tipo') === 'Control de gastos', txt('.chip-estado') + ' / ' + txt('.badge-tipo'))`,
  },
]
