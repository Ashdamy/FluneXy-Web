export default [
  { nombre: 'Selector', ruta: '/pagos', titulo: 'Registrar Pago o Aporte', body: 'mod-pago-selector', h1: 'Registrar Pago o Aporte' },
  {
    nombre: 'Registrar pago', ruta: '/pagos/registrar-pago?pasivo=1&cuota=10', titulo: 'Registrar Pago', body: 'mod-pagos', h1: 'Registrar Pago',
    js: `clic('.btn-guardar'); await espera(() => location.pathname === '/pagos/historial')
ok('pago registrado va al historial', location.pathname === '/pagos/historial', location.pathname)
await espera(() => $('.mensaje-confirmacion'))
ok('mensaje de pago registrado', txt('.mensaje-confirmacion strong') === 'Pago registrado correctamente', txt('.mensaje-confirmacion strong'))
ok('mensaje con el impacto', /Saldo del pasivo: .*Se descontó de /.test(txt('.mensaje-confirmacion p')), txt('.mensaje-confirmacion p'))`,
  },
  {
    nombre: 'Registrar aporte', ruta: '/pagos/registrar-aporte?meta=1', titulo: 'Registrar Aporte', body: 'mod-pagos', h1: 'Registrar Aporte',
    js: `ok('conflicto 13: sin lista para elegir fondo', $$('.fondo-pago-item').length === 1 && !$('button.fondo-pago-item'))
ok('tarjeta fija con el fondo de la meta', txt('.fondo-fijo-aporte strong') === 'Fondo de la meta: Nequi · $380.000', txt('.fondo-fijo-aporte strong'))
ok('candado', $('.fondo-fijo-aporte .ph-lock-simple') && !$('.aviso-fondo-inactivo'))
escribir('[name="monto"]', '500.000'); await pausa(30); clic('.btn-guardar'); await pausa(50)
ok('más que el saldo de Nequi no se registra (RN05.0.1)', location.pathname === '/pagos/registrar-aporte')
escribir('[name="monto"]', '100.000'); await pausa(30); clic('.btn-guardar'); await espera(() => location.pathname === '/pagos/historial')
ok('aporte registrado va al historial', location.pathname === '/pagos/historial')
await espera(() => $('.mensaje-confirmacion'))
ok('mensaje de aporte registrado', txt('.mensaje-confirmacion strong') === 'Aporte registrado correctamente', txt('.mensaje-confirmacion strong'))
ok('mensaje con el progreso y el fondo', txt('.mensaje-confirmacion p') === 'Moto Nueva: 50% · $6.100.000 de $12.000.000. Se descontó de Nequi.', txt('.mensaje-confirmacion p'))`,
  },
  {
    nombre: 'Aporte con el fondo de la meta inactivo', ruta: '/fondos/2', h1: 'Nequi',
    js: `clic(boton('Desactivar Fondo')); await espera(() => $('.overlay-fondo-modal'))
clic('.btn-desactivar-fondo'); await espera(() => location.pathname === '/fondos')
history.pushState({}, '', '/pagos/registrar-aporte?meta=1'); dispatchEvent(new PopStateEvent('popstate'))
await espera(() => $('.fondo-fijo-aporte'))
ok('chip Inactivo en la tarjeta', txt('.chip-fondo-inactivo') === 'Inactivo', txt('.chip-fondo-inactivo'))
ok('aviso para cambiarlo en Editar Meta', /Cámbialo en Editar Meta/.test(txt('.aviso-fondo-inactivo')), txt('.aviso-fondo-inactivo'))
ok('botón deshabilitado', $('.btn-guardar').disabled)
ok('nota del resumen', txt('.resumen-nota') === 'No puedes registrar aportes mientras el fondo de la meta esté inactivo.', txt('.resumen-nota'))`,
  },
  { nombre: 'Aporte meta inexistente', ruta: '/pagos/registrar-aporte?meta=99', redirige: '/metas' },
  { nombre: 'Historial', ruta: '/pagos/historial', titulo: 'Historial de Pagos', body: 'mod-pagos', h1: 'Historial de Pagos', js: `ok('filas de pagos y aportes', $$('.item-pago').length === 4, $$('.item-pago').length)` },
]
