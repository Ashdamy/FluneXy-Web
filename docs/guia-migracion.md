# Guía de la migración a React

Una sección por cada cambio grande de la migración: qué archivos se crearon o tocaron, por qué, qué conceptos de React aparecieron por primera vez y qué se comparó contra el HTML viejo de `frontend/`.

Los módulos anteriores (Autenticación a Pagos) se migraron antes de crear esta guía; sus decisiones están en [decisiones-implementacion.md](decisiones-implementacion.md) y en los mensajes de commit.

## Cómo se verifica cada módulo
- `npm run lint` (oxlint) y `npm run build` (Vite) sin errores.
- Una regresión automática que abre la aplicación en Chrome sin ventana y revisa, por cada ruta, el título de la pestaña, la clase del `<body>`, el `<h1>`, que no haya errores en la consola y lo que hace cada pantalla (crear, desactivar, buscar...). Se corre completa después de cada módulo, así un cambio en un módulo no rompe otro sin que se note.
- Una comparación de la estructura del DOM (etiquetas y clases en el mismo orden) entre cada HTML viejo y su pantalla en React.
- La misma regresión a 390 px de ancho (celular): sin desborde horizontal y con el menú hamburguesa.

## Fondos: Editar en fondos inactivos
**Archivos:** `paginas/fondos/MisFondos.jsx`, `DetalleFondo.jsx` y `EditarFondo.jsx`.

**Por qué:** HU04.3 permite editar cualquier fondo del usuario y RN04.4.2 solo prohíbe desactivar uno que ya está inactivo. Antes la aplicación escondía también el botón Editar y la ruta `/fondos/:id/editar` devolvía al detalle. Ahora el inactivo muestra Ver y Editar, pero no Desactivar. Los demás módulos siguen sin Editar ni Desactivar en los inactivos.

**Concepto de React:** *renderizado condicional*. `{fondo.activo && <button>…}` dibuja el botón solo si la condición es verdadera. Antes la condición envolvía los dos botones; ahora envuelve solo el de Desactivar.

**Comparado con el HTML viejo:** la tarjeta inactiva de `mis-fondos.html` trae los tres botones; React deja Ver y Editar, por RN04.4.2.

## Fondos: actividad del fondo desde Movimientos
**Archivos:** `datos/movimientos.js` (nueva función `movimientosDeFondo`), `paginas/fondos/DetalleFondo.jsx` y `datos/fondos.js` (se quitan los campos fijos `actividad` y `transacciones`).

**Por qué:** "Actividad reciente" y "Transacciones" eran datos fijos copiados del prototipo, así que un movimiento nuevo no se veía en el fondo. Ahora salen de Movimientos, incluidos los automáticos "Saldo inicial" (RN04.1.4) y "Ajuste de saldo" (RN04.3.4). Solo cuentan los activos (RN05.4.5).

**Concepto de React:** *datos derivados*. La lista no se guarda en el estado de la página: se calcula en cada render a partir de la fuente (`movimientosDeFondo(fondo.id)`). Así no hay dos copias del mismo dato que puedan quedar distintas.

**Comparado con el HTML viejo:** mismas clases (`item-transaccion ingreso|gasto`, `punto`, `p`, `strong`) y el mismo máximo de 3 filas; solo cambian los textos y montos, que ahora son los reales.

## Metas
**Archivos creados**
- `paginas/metas/MisMetas.jsx`: listado con resumen, buscador, tarjetas, modal de desactivar y estado vacío.
- `paginas/metas/NuevaMeta.jsx`: formulario con vista previa que se recalcula mientras se escribe.
- `paginas/metas/DetalleMeta.jsx`: progreso, ahorro mensual, días restantes, información y "Registrar Aporte".
- `paginas/metas/EditarMeta.jsx`: edición de nombre, monto y fecha con el "nuevo cálculo automático".
- `paginas/metas/ModalDesactivarMeta.jsx`: los textos del modal; el HTML lo pone `ModalConfirmar`, porque el de Metas es igual al de Fondos, Activos y Pasivos.
- `paginas/metas/CamposMeta.jsx`: la lista de fondos para elegir.

**Archivos cambiados**
- `datos/metas.js`: ahora tiene todos los campos de la tabla `metas` y los cálculos (progreso, meses restantes, ahorro mensual, estado).
- `datos/pagos.js`: nueva función `aportesDeMeta`.
- `componentes/CampoFecha.jsx`: nueva propiedad `min`.
- `ajustes-react.css`: el campo de fecha de Metas usa el mismo ajuste que el de Activos y Pasivos.
- `App.jsx`: las 4 rutas de Metas dejan de ser placeholder.

Para el estado vacío se reutiliza `EstadoVacio`, porque `metas-vacio.html` tiene el mismo HTML que los demás.

**Reglas aplicadas:** RN09.1.1 (solo fondos activos), RN09.1.2 y RN09.3.3 (nombre único entre metas activas), RN09.1.3 y RN09.3.4 (monto mayor que cero), RN09.1.4 y RN09.3.5 (fecha hoy o posterior), RN09.1.5 y RN09.1.6 (ahorro mensual, con la decisión del conflicto 15), RN09.1.7 (empieza en 0 % y En progreso), RN09.1.8 (crear no toca el fondo), RN09.2.2 (datos del detalle), RN09.2.3 (progreso calculado), RN09.2.4 (estado calculado, con límites provisionales), RN09.2.5 (Registrar Aporte va a Pagos), RN09.3.2 y RN09.4.2 (solo activas), RN09.3.6 (recalcula), RN09.3.8 (editar no cambia lo ahorrado), RN09.4.3 a RN09.4.6 (desactivar conserva todo y bloquea aportes).

**Conceptos de React que aparecen por primera vez en esta guía**
- *Una página en dos componentes.* React exige que los hooks (`useState`, `useNavigate`...) se llamen siempre, en el mismo orden y antes de cualquier `return`. `NuevaMeta` primero revisa si hay fondos activos y, si no hay, redirige con `<Navigate>`. Solo si los hay dibuja `<FormularioMeta>`, que es donde viven los `useState` del formulario. Así nunca queda un hook después de un `return`.
- *`<Link>` en vez de `<a href>`.* El banner "Registrar Aporte" es un `<Link to="...">`. En el HTML final sigue siendo un `<a>` con la misma clase, pero al hacer clic React Router cambia de página sin recargar, y los datos en memoria se conservan.
- *Propiedades opcionales.* `CampoFecha` recibió `min`. Si una página no lo pasa, vale `undefined` y React no pone el atributo, así que Activos y Pasivos siguen igual.
- *Clic que no "sube".* La tarjeta completa abre el detalle; los botones de adentro llaman `evento.stopPropagation()` para que su clic no llegue también a la tarjeta.

**Comparado con el HTML viejo** (estructura de etiquetas y clases en el mismo orden)
- Mis Metas: 216 de 220 elementos. Solo cambian los 4 íconos de cada meta (moto, casa, avión, libros), que no tienen dato en la BD (conflicto 17).
- Estado vacío: 87 de 87.
- Nueva Meta: 141 de 143. Se agrega el `<form>`, como en los demás módulos, y el ícono de Nequi es el de "Billetera Digital" que usa toda la aplicación.
- Detalle: 139 de 145. Falta el recuadro "Fecha creación", que no existe en la BD.
- Editar: 135 de 137. Cambian los íconos y se agrega el `<form>`.
- Modal: el HTML del modal coincide completo; la diferencia está en el listado de fondo, porque el prototipo dibuja ahí una sola tarjeta y otro encabezado.
- También se compararon capturas de Nueva Meta a 1440 px contra el prototipo, y la disposición es la misma.

## Balance financiero
**Archivos:** `paginas/balance/BalanceFinanciero.jsx` (nuevo), `componentes/EncabezadoPagina.jsx` (nueva propiedad `extra`) y `App.jsx`.

**Por qué:** el balance no es una tabla de la BD; se calcula cada vez con los activos y pasivos vigentes. Total de activos (RN13.2.1), total de pasivos activos (RN13.3.1 y RN13.3.2), patrimonio = activos − pasivos (RN13.1.3 y RN13.4.1) y endeudamiento = pasivos ÷ activos (RN13.6.1, con la misma función que Mis Pasivos). La liquidez queda fija en "1.6x" porque la documentación no da su fórmula (conflicto 21). El selector de fecha de corte es decorativo porque la BD no guarda historial (conflicto 22).

**Concepto de React:** *pasar JSX como propiedad*. `EncabezadoPagina` recibe `extra={selector}`, un pedazo de JSX armado en la página. Si llega, el encabezado lo dibuja junto a los botones dentro de `acciones-derecha-pagina`, como en el prototipo; si no llega, el encabezado queda igual que en las demás páginas.

**Comparado con el HTML viejo:** 144 de 145 elementos. Solo falta un `<span>` dentro del botón de perfil, que el prototipo pone en algunas páginas y en otras no, y que ningún CSS usa.

## Indicadores financieros
**Archivos:** `paginas/indicadores/IndicadoresFinancieros.jsx` (nuevo) y `App.jsx`.

**Por qué:** la documentación (MOD14) no dice qué indicadores hay ni cómo se calculan (conflicto 24), y habla de indicadores "almacenados" que la BD no tiene (conflicto 23). Se calcula solo el endeudamiento, el único con fórmula (RN13.6.1); su estado usa los niveles de Mis Pasivos. Liquidez, Ahorro Mensual, Cobertura de Deuda y el Índice de Salud Financiera muestran los valores del prototipo.

**Concepto de React:** *un componente que se repite*. Las 4 tarjetas tienen el mismo HTML, así que se escribió `TarjetaIndicador` una vez y se usa 4 veces con distintas propiedades. `claseEstado` tiene un valor por defecto (`'ind-estado'`), y solo la tarjeta "Sin datos" pasa otro.

**Comparado con el HTML viejo:** 138 de 140 elementos. En la tarjeta de Liquidez el prototipo usa `<i class="ind-punto">` y en las otras `<span class="ind-punto">`; React usa `<span>` en las 4. Además falta el `<span>` del botón de perfil, igual que en Balance.

## Flujo de caja
**Archivos:** `datos/flujoCaja.js` (nuevo: el cálculo), `paginas/flujoCaja/FlujoCaja.jsx` (nuevo: la pantalla y su estado vacío) y `App.jsx`.

**Por qué:** el flujo no es una tabla de la BD; se calcula con los datos de otros módulos (RN12.1.2, RN12.1.4). Para el mes actual suma:
- ingresos y gastos: movimientos activos del mes, más las ejecuciones de plantillas activas que todavía no llegan (RN12.2 y RN12.3);
- cuotas de deuda: las de pasivos activos que vencen en el mes, cada una una sola vez (RN12.4.1 y RN12.4.3);
- ahorro de metas: el ahorro mensual de las metas en progreso (RN12.5.1).

El saldo es ingresos − gastos − cuotas − metas (RN12.6.1 y RN12.6.2). Sin ningún registro del periodo se muestra el estado vacío (RN12.6.5). Qué cuenta como "estimado" y "programado" quedó en el conflicto 25.

**Concepto de React:** *separar el cálculo de la pantalla*. `flujoDelMes()` vive en `datos/`, no en el componente. La pantalla solo dibuja lo que esa función devuelve, y la misma función la podrán usar Home y Reportes sin copiar la lógica.

**Comparado con el HTML viejo:** flujo, 123 de 123 elementos; vacío, 92 de 92. El estado vacío no usa `EstadoVacio`, porque `flujo-vacio.html` tiene otro HTML (`estado-vacio flujo-vacio`, `ilustracion-estado-vacio`...).

## Alertas
**Archivos creados**
- `datos/alertas.js`: configuraciones e historial, con la forma de `alertas_configuracion` y `alertas_historial`, más los tres tipos del prototipo (conflicto 27).
- `paginas/alertas/MisAlertas.jsx`: listado, modal y estado vacío.
- `paginas/alertas/FormularioAlerta.jsx`: exporta `NuevaAlerta` y `EditarAlerta`, que comparten un solo formulario.
- `paginas/alertas/DetalleAlerta.jsx`.
- `paginas/alertas/HistorialAlertas.jsx`.
- `paginas/alertas/ModalDesactivarAlerta.jsx`.

**Archivos cambiados**
- `componentes/ModalConfirmar.jsx`: tres clases opcionales de la vista previa.
- `ajustes-react.css`: el campo del umbral y el cursor de los controles.

**Reglas aplicadas:** RN15.2.1 y RN15.2.2 (un tipo de los definidos), RN15.3.1 (umbral numérico mayor que cero), RN15.4.3 (activa o inactiva, con el interruptor), RN15.5.1 a RN15.5.4 (desactivar conserva la configuración y el historial), RN15.7.1 (historial de la más reciente a la más antigua) y RN15.8.2 (valor, fecha y motivo).

La generación automática (RN15.6) es del backend. Reactivar una alerta quedó en el conflicto 26, porque choca con tu regla de no mostrar Editar en los inactivos.

**Conceptos de React**
- *Un archivo que exporta dos componentes.* `NuevaAlerta` y `EditarAlerta` son casi iguales, así que las dos dibujan el mismo `<Formulario>`. La edición le pasa `alerta={...}` y la creación no; adentro, `alerta ? ... : ...` decide el título y los botones.
- *Controles que no son `<input>`.* El interruptor ON/OFF y las tarjetas de tipo eran `<div>` en el prototipo. Siguen siendo `<div>`, para que el CSS aplique igual, pero con `role="switch"` o `role="button"`, `tabIndex={0}` (se pueden alcanzar con Tab) y `onKeyDown` (funcionan con Enter o Espacio).
- *Valores por defecto en las propiedades.* `ModalConfirmar` recibió `clasePreviewIcono = 'preview-icono'`; los demás módulos no lo pasan y siguen igual.

**Modal y estado vacío:** el modal de Alertas usa `ModalConfirmar` con tres clases distintas; las demás coinciden, así que no se duplicó. El estado vacío no usa `EstadoVacio`, porque `alertas-vacio.html` tiene otro HTML (`estado-vacio` con `vacio-orb`, sin halo ni círculo).

**Comparado con el HTML viejo**
- Listado: 151 de 156. Faltan los botones Editar y Desactivar de la tarjeta inactiva (conflicto 26).
- Modal: 170 de 175, por la misma razón.
- Nueva y Editar: 128 de 129 y 130 de 131, más el `<form>` y el `<input>` del umbral.
- Detalle: 129 de 133. Falta el recuadro "Fecha creación".
- Historial: 142 de 147. Los colores salen del tipo de alerta (en el prototipo la Liquidez era violeta en el listado y verde en el historial).
- En todas las pantallas falta además el `<span>` del botón de perfil.

## Reportes
**Archivos creados**
- `datos/reportes.js`: historial con la forma de `reportes_generados` (tipo, periodo, formato, fecha de generación), con los tipos `BALANCE`, `FLUJOCAJA` e `INDICADORES` de la BD.
- `paginas/reportes/HistorialReportes.jsx`.
- `paginas/reportes/GenerarReporte.jsx`.
- `paginas/reportes/VistaPreviaReporte.jsx`.
- `paginas/reportes/DetalleReporte.jsx`.

**Por qué:** como dice el propio prototipo, solo se guarda el tipo, el periodo y la fecha, no el archivo. Generar un reporte agrega el registro con la fecha y hora del momento (RN16.1.3, RN16.6.1 y RN16.6.2) y abre la vista previa. La vista previa calcula el contenido con las mismas funciones de Balance, Flujo de Caja e Indicadores, así que muestra lo mismo que esas pantallas (RN16.7.1 y RN16.7.4). Exportar el archivo (RN16.4 y RN16.5) queda pendiente: los botones son decorativos, como en el prototipo.

**Conceptos de React**
- *JSX dentro de otro JSX.* La vista previa arma `contenido(tipo)`, que devuelve listas de filas, y un pequeño componente `Fila` las dibuja. Cambiar de tipo de reporte solo cambia esos datos, no el HTML.
- *Leer la URL para precargar el formulario.* "Generar este reporte de nuevo" lleva a `/reportes/generar?tipo=INDICADORES&formato=EXCEL`. `useSearchParams` lee esos valores y los usa como valor inicial del `useState`.
- *Una página que no usa el componente común.* La vista previa escribe su propio `<header>`, porque el del prototipo cambia los botones de notificaciones y perfil por "Exportar Excel" y "Descargar PDF".

**Comparado con el HTML viejo**
- Vista previa: 117 de 117.
- Historial, Generar y Detalle: un elemento menos cada uno (el `<span>` del botón de perfil).

## Asistente inteligente
**Archivos:** `datos/preguntasFrecuentes.js` (nuevo: las 10 preguntas de la tabla `preguntas_frecuentes` y la búsqueda), `paginas/asistente/Asistente.jsx` (nuevo) y `App.jsx`.

**Por qué:**
- Las sugerencias son las preguntas frecuentes vigentes (RN17.4.1 y RN17.4.3).
- Cada consulta se responde con la pregunta frecuente que más palabras comparte con ella (RN17.3.4); si ninguna coincide, se avisa sin inventar (RN17.2.2).
- Una consulta vacía no se envía (RN17.1.1).
- El IEEE pide inteligencia artificial, y eso queda en el conflicto 28.

**Conceptos de React**
- *Estado que es una lista.* `mensajes` empieza con el saludo. Cada pregunta crea una lista nueva con dos mensajes más (`[...anteriores, pregunta, respuesta]`) en vez de modificar la anterior; así React se entera del cambio y vuelve a dibujar.
- *`useRef` y `useEffect`.* `useRef` guarda una referencia al `<div>` de los mensajes. `useEffect(..., [mensajes])` se ejecuta después de cada cambio de `mensajes` y baja el scroll hasta el último mensaje.
- *`<form onSubmit>`.* La barra de abajo pasó de `<section>` a `<form>` con la misma clase, así Enter también envía la pregunta.

**Comparado con el HTML viejo:** 98 de 99 elementos, comparado después de hacer una pregunta, para que la conversación tenga la misma forma que el ejemplo del prototipo. La diferencia es `section.entrada-chat`, que ahora es `form.entrada-chat`; el CSS usa la clase, así que se ve igual.

## Inicio (Home)
**Archivos:** `paginas/home/Inicio.jsx` (nuevo), `datos/usuario.js` (nuevo: el usuario 1 de la BD), `componentes/LayoutApp.jsx` (clase `pagina-home` en el `<main>` de `/home`) y `App.jsx`.

**Por qué:** Inicio no tiene datos propios; junta lo que ya calculan los otros módulos.
- Patrimonio: activos − pasivos, como el Balance (RN13.4.1).
- Ingresos, gastos y ahorro: los movimientos activos del mes (RN05.4.5).
- Movimientos recientes: los 3 últimos activos.
- Aviso de endeudamiento: solo si la alerta de endeudamiento está activa, con su umbral.

Las variaciones y los gráficos quedan fijos, porque no hay historial para calcularlos (pendientes).

**Conceptos de React**
- *Reutilizar cálculos.* La página no repite fórmulas: importa `valorTotalActivos`, `totalPasivos`, `indiceEndeudamiento`, `listarMovimientos` y `listarAlertas` de `datos/`. Si cambia una regla en un módulo, Inicio la sigue sin tocarla.
- *Listas desde un arreglo.* Los 4 accesos rápidos y las 4 tarjetas del resumen salen de arreglos con `map`, en vez de copiar el mismo HTML cuatro veces.
- *Clase según la ruta.* `LayoutApp` usa `useLocation()` para saber la ruta y le pone `pagina-home` al `<main>` solo en `/home`, como el HTML viejo.

**Comparado con el HTML viejo:** 206 de 215 elementos. Las 9 diferencias son los tres movimientos de ejemplo del prototipo; ahora se muestran los reales, con el ícono de su categoría.

## Usuario
**Archivos:** `paginas/usuario/MiPerfil.jsx`, `EditarPerfil.jsx`, `CambiarContrasena.jsx` y `DesactivarCuenta.jsx` (nuevos), y `App.jsx` (incluida la ruta nueva `/usuario/desactivar-cuenta`). Usan `datos/usuario.js`, creado con Inicio.

**Por qué:**
- El perfil muestra los datos de la tabla `usuarios` (RN02.4).
- Editar exige todos los campos y un correo con formato válido (RN02.5.3); los largos máximos son los de la BD (75 y 150).
- Cambiar Contraseña valida la regla de seguridad (RN02.3), que la nueva no sea igual a la actual (RN02.6.4) y que la confirmación coincida (RN02.6.3).
- Desactivar pide la contraseña (RN02.7.1 y RN02.7.2), cambia solo el estado (RN02.7.3 y RN02.7.4) y lleva a Cierre de Sesión (RN02.7.5).
- Lo que necesita el servidor (comprobar la contraseña actual y que el correo no se repita) quedó en pendientes.

Las 4 páginas marcan "Mi perfil" en la barra lateral, como decidió Santiago: `NavLink` marca `/usuario` también en `/usuario/editar` y demás.

**Conceptos de React**
- *Componente con "el resto" de propiedades.* `CampoClave({ id, etiqueta, ...props })` toma `id` y `etiqueta`, y todo lo demás (`pattern`, `onInput`, `autoComplete`) se lo pasa al `<input>` con `{...props}`. Así los 3 campos de contraseña comparten el mismo HTML.
- *Validación propia con `setCustomValidity`.* "Las contraseñas no coinciden" no se puede expresar con `required` ni `pattern`. Se marca el campo con `setCustomValidity('mensaje')` y `reportValidity()` muestra el aviso nativo del navegador; con `''` el campo vuelve a ser válido.

**Comparado con el HTML viejo**
- Mi Perfil: 143 de 143.
- Editar, Cambiar Contraseña y Desactivar: solo cambian el `<form>` agregado (en Desactivar, `section.dc-modal` pasa a `form.dc-modal`) y el enlace "Mi perfil" marcado en la barra.

## Páginas estáticas: landing, política de datos y soporte
**Archivos**
- `paginas/landing/Landing.jsx` (nuevo): la página de presentación en `/`.
- `frontend-react/public/legal/politicas.html` y `public/soporte/preguntas-frecuentes.html`: copias del prototipo.
- `public/assets/css/legal.css`, `soporte.css`, `responsive.css` y `public/media/img/logo-fluenxy.png`: los archivos que esas dos páginas necesitan.
- `paginas/Placeholder.jsx`: se quita `PlaceholderPublico`, que ya no se usa.

**Por qué:** Santiago decidió que legal y soporte queden como HTML estático, sin tocar su CSS. En `public/` Vite los sirve tal cual, en `/legal/politicas.html` y `/soporte/preguntas-frecuentes.html`. Solo se cambiaron las rutas de sus CSS y del logo (de `../../assets/` a `../assets/`, por la carpeta nueva), y se quitaron de preguntas frecuentes los dos enlaces rotos (`css/style.css` y `js/scritp.js`, que no existían). El landing no puede ser estático porque la raíz `/` es de la aplicación, así que es una página de React.

**Conceptos de React**
- *La carpeta `public/`.* Lo que va ahí no pasa por React ni por Vite: se copia igual al compilar y se pide con su ruta (`/legal/politicas.html`). Por eso el landing los enlaza con `<a href>` normal y no con `<Link>`.
- *Variables CSS en `style`.* Las barras de la maqueta del landing usaban `style="--h: 55%"`. En JSX se escribe `style={{ '--h': '55%' }}`, con el nombre entre comillas porque lleva guiones.

**Comparado con el HTML viejo:** landing, 264 de 264 elementos; preguntas frecuentes, 26 de 26; política, 36 de 36. Además se revisó que las dos páginas estáticas carguen su CSS y su logo sin archivos rotos.

## Fondos: un fondo inactivo ya no se edita (conflicto 19)
**Archivos:** `paginas/fondos/MisFondos.jsx`, `DetalleFondo.jsx` y `EditarFondo.jsx`.

**Por qué:** revierte la sección "Fondos: Editar en fondos inactivos". Santiago decidió que un fondo inactivo no se edita, porque los fondos no se reactivan y cambiar su saldo crearía un movimiento en un fondo inactivo (RN04.4.4). Ahora Fondos se comporta como Activos, Pasivos, Movimientos, Plantillas y Metas. La única excepción es Alertas (conflicto 26), porque una alerta se reactiva desde Editar.

**Concepto de React:** *redirigir desde la ruta.* `EditarFondo` devuelve `<Navigate to={'/fondos/' + id} replace />` cuando el fondo está inactivo. Así, aunque alguien escriba la URL a mano, no llega al formulario. `replace` hace que el botón "Atrás" del navegador no vuelva a la URL bloqueada.

## Metas: cambiar el fondo al editar (conflicto 16)
**Archivos:** `paginas/metas/EditarMeta.jsx`, `datos/metas.js` (`actualizarMeta` guarda `fondoId`) y `ajustes-react.css` (estilos de la lista de fondos para `mod-meta-editar`, copiados de los de Nueva Meta).

**Por qué:** RN09.3.7 permite cambiar el fondo de una meta; los aportes futuros salen del fondo nuevo y los anteriores conservan el suyo. Solo se ofrecen fondos activos (RN09.1.1, RN04.4.4). Si el fondo de la meta quedó inactivo, viene marcado el primer fondo activo, así la meta no queda pegada a un fondo inactivo.

**Concepto de React:** *reutilizar un componente en otra pantalla.* `ListaFondosMeta` (de `CamposMeta.jsx`) es el mismo que usa Nueva Meta; solo cambia el estado que recibe (`elegido` y `onElegir`). El CSS del prototipo estaba escrito solo para Nueva Meta (`body.mod-meta-crear`), así que en `ajustes-react.css` se copiaron sus reglas para `body.mod-meta-editar`, sin tocar los CSS originales.

## Movimientos y Plantillas: el tipo se cambia al editar (conflicto 08)
**Archivos:** `paginas/movimientos/EditarMovimiento.jsx`, `paginas/plantillas/EditarPlantilla.jsx` y `ajustes-react.css` (estilos del selector para `mod-editar-movimiento`, copiados de Nuevo Movimiento; Plantillas ya los compartía por `mod-plantilla-form`).

**Por qué:** RN05.3.2 y RN06.2.7 permiten cambiar el tipo, y HU05.3 existe para corregir errores. Al cambiar el tipo se muestran solo las categorías del tipo nuevo; si la elegida no es de ese tipo, queda marcada la primera, como en Nuevo Movimiento. El saldo se valida con `errorSaldo(nuevo, anterior)`, que deshace el efecto anterior y aplica el nuevo: pasar un ingreso a gasto mueve el saldo el doble del monto, y si deja el fondo en negativo no se guarda (RN05.3.4, RN05.3.5, RN05.0.1). En plantillas solo afecta las ejecuciones futuras (RN06.2.4).

**Concepto de React:** *valor derivado del estado.* `categoriaElegida` no es otro `useState`: se calcula en cada render a partir de `tipo` y `categoria`. Si el tipo cambia y la categoría ya no aplica, el valor mostrado se corrige solo, sin tener que "acordarse" de actualizar dos estados a la vez.

## Autenticación: registro sin código de verificación (conflicto 03)
**Archivo:** `paginas/autenticacion/Registro.jsx`.

**Por qué:** Santiago decidió que el código de verificación es solo para recuperar la contraseña. "Crear cuenta gratis" ahora lleva a Iniciar sesión (HU02.1, RN02.1.4). Si el correo ya está registrado, el formulario no sigue y avisa "Ya existe una cuenta con este correo" (RN02.1.1, RN02.1.5). Sin backend, se compara con el usuario de prueba de `datos/usuario.js`; la revisión real contra la BD la hará la API. El texto de ayuda del correo sigue siendo el del prototipo hasta que se defina uno nuevo.

**Concepto de React:** *limpiar un error propio al escribir.* `setCustomValidity('mensaje')` deja el campo inválido hasta que se le pase `''`. Por eso el campo de correo tiene `onInput={(evento) => evento.target.setCustomValidity('')}`: cuando el usuario corrige el correo, el aviso viejo desaparece y se vuelve a revisar al enviar.

## BD: datos de ejemplo que cuadran y consulta de control (conflicto 05)
**Archivos:** `bd/02_insert_data.sql` (columna `saldo_inicial` de 8 fondos) y `bd/consultas/03_05_fondos.sql` (consulta de control nueva).

**Por qué:** con el saldo guardado (opción 1 del conflicto 05), el `saldo_actual` debe ser igual a saldo inicial + ingresos activos − gastos activos − pagos − aportes. En los datos de ejemplo solo cuadraban 4 de los 12 fondos. Se ajustó solo `saldo_inicial`, sin tocar `saldo_actual`, movimientos, pagos ni aportes, así que el resto de los datos de ejemplo no cambia. La consulta de control lista los fondos que no cuadren; con los datos corregidos no devuelve ninguna fila. No se pudo correr en PostgreSQL desde este equipo (no hay `psql`); el cálculo se comprobó con un script que lee el mismo archivo.

**Queda pendiente** (fila "error" de Fondos en `pendientes.md`): la cronología de los datos de ejemplo. Dos fondos pasan por saldo negativo a mitad del historial y dos tienen pagos con fecha anterior a su creación. Corregirlo implica mover fechas o movimientos, y lo decide quien maneja la BD.

## Todos los módulos: mensaje de confirmación
**Archivos nuevos:** `componentes/MensajeConfirmacion.jsx` (el toast), `hooks/useMensaje.js` (lo piden las páginas) y `utilidades/mensajes.js` (todos los textos). **Cambiados:** `componentes/LayoutApp.jsx`, `ajustes-react.css` y 29 páginas de Fondos, Movimientos, Plantillas, Activos, Pasivos, Metas, Alertas y Usuario. **Regresión:** `scripts/regresion/casos/19-mensaje-confirmacion.mjs`.

**Por qué:** casi todos los casos de uso terminan con "muestra el mensaje indicando que ... fue creado / actualizado / desactivado correctamente", y el prototipo no lo tenía. El diseño sale de Figma ("Sistema · Mensaje de confirmación (Éxito)" y "(Error)"): una tarjeta de 400 px arriba a la derecha, con ícono, título, una segunda línea y una X. Se cierra sola a los 5 segundos. En celular ocupa el ancho de la pantalla. La variante de error ya existe en el componente, pero hoy nada la usa: sin backend, guardar no puede fallar.

**Cómo funciona:**
1. La página llama a `mostrarMensaje(MENSAJES.fondoCreado, '/fondos')`. Eso navega a `/fondos` y guarda el mensaje en el *state* de la navegación, igual que ya hacía Pagos con su aviso.
2. `MensajeConfirmacion`, que está en `LayoutApp`, lee ese state con `useLocation()` y dibuja el toast.
3. Si se desactiva desde un listado no hay cambio de página: se llama sin ruta (`mostrarMensaje(MENSAJES.fondoDesactivado)`) y se "navega" a la misma URL con `replace`, para no sumar un paso al botón Atrás.

**Concepto de React:** *useEffect con limpieza.* El temporizador de 5 segundos se crea en un `useEffect`, y la función que devuelve el efecto (`clearTimeout`) lo cancela si el mensaje se cierra antes o llega otro. Sin esa limpieza, un temporizador viejo podría cerrar el mensaje nuevo. Otro detalle: cada navegación tiene su `location.key`. Al cerrar el mensaje se guarda esa key, así que el mismo mensaje no vuelve a salir, pero el de la siguiente navegación (otra key) sí.

**Comparación con el prototipo:** no cambia el DOM de ninguna página; el toast solo aparece después de guardar. La regresión completa sigue igual (569/569 y 465/465) y los 26 casos nuevos pasan.

## Fondos y Plantillas: reactivar
**Archivos nuevos:** `paginas/fondos/ModalReactivarFondo.jsx` y `scripts/regresion/casos/20-reactivar.mjs`. **Cambiados:** `componentes/ModalConfirmar.jsx` (props `iconoAviso` y `variante`; la nota ahora es opcional), `datos/fondos.js` (`reactivarFondo`), `datos/plantillas.js` (`reactivarPlantilla`), `paginas/fondos/DetalleFondo.jsx`, `paginas/plantillas/DetallePlantilla.jsx`, `ModalDesactivarPlantilla.jsx` (ahora también exporta `ModalReactivarPlantilla`), `EditarPlantilla.jsx`, `CamposPlantilla.jsx` (prop `minFin`), `utilidades/mensajes.js` y `ajustes-react.css`.

**Por qué:** RN04.4.5 deja abierta la reactivación de un fondo, y el modal de desactivar Plantillas promete "Podrás reactivar la plantilla en cualquier momento". Figma ya tiene el diseño: un botón "Reactivar" en el detalle del inactivo y un modal de confirmación con el ícono de flechas, el botón en índigo y, en Fondos, sin nota.
- **Fondo:** al confirmar se queda en el detalle, que vuelve a mostrar Editar y Desactivar, con el mensaje "Fondo reactivado correctamente".
- **Plantilla desactivada:** igual que el fondo.
- **Plantilla vencida** (fecha fin pasada): si se reactivara tal cual, volvería a quedar inactiva (RN06.0.6). Por eso "Reactivar" abre Editar Plantilla con `?reactivar=1`; ahí la fecha fin no puede ser anterior a hoy y, al guardar, la plantilla queda activa.
- De paso, el chip de estado del detalle inactivo pasa a gris, como el chip "Inactivo" de Figma. Antes salía verde, igual que "Activo".

**Concepto de React:** *un mismo componente con variantes por props.* `ModalConfirmar` sigue dibujando el HTML del prototipo; con `variante="modal-reactivar"` le suma una clase para cambiar colores en el CSS, e `iconoAviso` cambia el ícono. En Plantillas, el modal se partió en una base (`ModalPlantilla`) y dos componentes chicos (`ModalDesactivarPlantilla` y `ModalReactivarPlantilla`) que solo le pasan textos. El de desactivar conserva exactamente el mismo HTML.

**Concepto de React:** *leer la URL con useSearchParams.* `EditarPlantilla` lee `?reactivar=1` con `useSearchParams()`. Así, el mismo formulario sirve para editar y para reactivar, sin crear una página nueva.

**Comparación con el prototipo:** el detalle de un fondo o una plantilla activos no cambia. La regresión completa da 625/625 y 501/501, con 30 comprobaciones nuevas.

## Pagos: el aporte sale del fondo de la meta (conflicto 13)
**Archivos:** `paginas/pagos/RegistrarAporte.jsx`, `paginas/pagos/RegistrarPago.jsx`, `paginas/pagos/HistorialPagos.jsx`, `utilidades/mensajes.js`, `ajustes-react.css` y `scripts/regresion/casos/08-pagos.mjs`.

**Por qué:** RN09.3.7 dice que los aportes salen del fondo asociado a la meta, y con el conflicto 16 el fondo ya se cambia en Editar Meta. Por eso Registrar Aporte ya no muestra la lista para elegir fondo, sino una tarjeta fija, como en Figma ("MOD11 · S3 · Registrar Aporte (Fondo fijo)"): "Fondo de la meta: Nequi · $380.000", con un candado. Si ese fondo está inactivo ("(Fondo inactivo)" en Figma), la tarjeta muestra el chip "Inactivo", aparece un aviso para cambiarlo en Editar Meta y el botón queda deshabilitado (RN04.4.4). Si el fondo no tiene saldo suficiente, se rechaza como antes (RN05.0.1).

De paso, Registrar Pago y Registrar Aporte usan el mensaje de confirmación del sistema, en lugar del aviso que salía arriba del historial. El texto es el mismo: el impacto del pago o del aporte.

**Concepto de React:** *renderizado condicional.* La misma tarjeta muestra el candado o el chip "Inactivo" según `fondo.activo` (con `? :`), y el aviso solo se dibuja si el fondo está inactivo (con `&&`). El botón recibe `disabled={!fondo.activo}`: React pone o quita el atributo según el valor.

**Comparación con el prototipo:** el prototipo tenía la lista de fondos; ahora la tarjeta reutiliza su clase (`fondo-pago-item`), así que se ve igual que un fondo de esa lista. El resto de la pantalla no cambia.

## Movimientos y Plantillas: editar un ingreso en verde
**Archivos:** `paginas/movimientos/EditarMovimiento.jsx`, `paginas/plantillas/EditarPlantilla.jsx`, `ajustes-react.css` y los casos `03-movimientos.mjs` y `04-plantillas.mjs`.

**Por qué:** el prototipo solo diseñó la edición de un gasto, así que el banner, el "Monto actual" y la etiqueta del tipo quedaron fijos en rojo. Al editar un ingreso se veía "+$2.500.000" en rojo, y la etiqueta (56 px de ancho, justo para "GASTO") cortaba "INGRESO". Figma ya tiene el diseño ("MOD05 · S4b · Editar Movimiento (Ingreso)"):
- **Banner:** con tono verde y el monto actual en verde. Muestra lo **guardado**, así que no cambia mientras se toca el selector.
- **Etiqueta del monto:** "INGRESO" en verde y con el ancho que necesita. Esta sí sigue al selector, porque muestra lo que se va a guardar.
- **Editar Plantilla:** tenía el mismo error en el monto del banner. No hay pantalla de Figma para ese caso; se aplicó el mismo verde.

**Concepto de React:** *la clase depende de los datos.* `className={movimiento.tipo === 'ingreso' ? 'banner-editar banner-ingreso' : 'banner-editar'}` suma una clase solo cuando hace falta, y el CSS de `ajustes-react.css` cambia los colores solo para esa clase. Así, el gasto queda exactamente como el prototipo.

**Comparación con el prototipo:** con un gasto, el DOM y los colores no cambian.

## Balance: fecha de corte fija (conflicto 22)
**Archivos:** `paginas/balance/BalanceFinanciero.jsx`, `ajustes-react.css` y el caso `10-balance.mjs`.

**Por qué:** con el conflicto 22 se decidió que el balance es siempre a la fecha de hoy, porque la BD no guarda historial para calcularlo en una fecha pasada. El selector de fecha del prototipo no hacía nada. Figma ("MOD13 · S1 · Balance Financiero (Fecha fija)") lo cambia por un texto gris al lado de la campana: "Al 22 Nov 2026", con la fecha de hoy.

**Concepto de React:** *pasar un elemento como prop.* `EncabezadoPagina` recibe en `extra` lo que va a la derecha del título. Antes era el selector; ahora es un `<span>` con el texto. El encabezado no cambió: solo cambió lo que se le pasa.

## Alertas: menú del tipo y estado OFF
**Archivos:** `paginas/alertas/FormularioAlerta.jsx`, `ajustes-react.css` y el caso `13-alertas.mjs`.

**Por qué:** en el prototipo, el desplegable "Tipo de alerta" no abría nada, y el interruptor apagado no tenía estilo propio. Figma ya tiene las dos cosas:
- **"(Tipo abierto)":** el desplegable abre un menú con Endeudamiento, Liquidez y Gasto Mensual, con un check en el elegido. Elegir en el menú o en las tarjetas de abajo cambia lo mismo, porque los dos usan el mismo estado `tipo`.
- **"(Interruptor OFF)":** el punto se pone gris y el chip del panel dice "Inactiva" en gris.

**Concepto de React:** *un solo estado para dos controles.* El menú y las tarjetas no tienen cada uno su valor: los dos leen y cambian `tipo`. Por eso nunca pueden quedar distintos. También hay dos detalles de eventos:
- `evento.stopPropagation()` en las opciones evita que el clic llegue al campo y vuelva a abrir el menú.
- `onBlur` cierra el menú cuando el foco sale del campo (`relatedTarget` es el elemento que recibe el foco).

**Comparación con el prototipo:** el campo de tipo suma la clase `selector-tipo-alerta`, así que la comparación de DOM de Nueva y Editar Alerta baja un elemento (de 128/129 a 127/129). Es el cambio de Figma.

## Metas: estado Vencida
**Archivos:** `datos/metas.js` (`metaVencida`, estado `vencida`, `textoPlazo`), `paginas/metas/DetalleMeta.jsx`, `ajustes-react.css` (`.estado-vencida`, chip y aviso) y el caso `09-metas.mjs`. El aviso ámbar de Registrar Aporte se renombró a `.aviso-ambar` para usarlo también aquí.

**Por qué:** una meta activa cuya fecha objetivo ya pasó sin llegar al monto no tenía estado propio; salía "En progreso" o "Requiere esfuerzo". Figma ya tiene el diseño:
- **Listado** ("MOD09 · S1f · Mis Metas (Meta vencida)"): chip "Vencida" en rojo y plazo "Ago 2026 • Vencida".
- **Detalle** ("MOD09 · S3c · Detalle de Meta (Vencida)"): chip rojo, el aviso "Meta vencida sin cumplir" y el recuadro ESTADO que dice "Vencida".
- **Ahorro mensual:** pide todo lo que falta, porque quedan 0 meses (conflicto 15).

El orden de los estados es: inactiva → completada → **vencida** → requiere esfuerzo → casi lista → en progreso. Una meta que llegó al monto queda "Completada" aunque la fecha haya pasado.

**Conflicto 20:** el aviso dice "Edita la meta para ponerle una nueva fecha". Es cierto hoy, porque editar obliga a poner una fecha futura (RN09.3.5), y seguiría siéndolo con la otra opción del conflicto.

**Concepto de React:** *el estado se calcula, no se guarda.* "Vencida" no es una columna de la BD: `estadoMeta(meta)` la deduce cada vez a partir de la fecha y los montos. Por eso, cuando se edita la meta con una fecha nueva, deja de estar vencida sin que haya que "acordarse" de cambiar nada.

## Autenticación: rediseño de Figma
**Archivos nuevos:** `paginas/autenticacion/PanelMarca.jsx`. **Cambiados:** las 6 páginas de `paginas/autenticacion/`, `componentes/LayoutPublico.jsx` (ahora también muestra el mensaje de confirmación), `paginas/usuario/CambiarContrasena.jsx` (texto de requisitos), `utilidades/mensajes.js`, `ajustes-react.css` y el caso `01-autenticacion.mjs`.

**Por qué:** Santiago eligió el rediseño de Figma ("Cambios v2 · MOD01 - Autenticación (Rediseño)") para Autenticación. Cada pantalla tiene a la izquierda un panel de marca de 600 px, y a la derecha el formulario del prototipo, que conserva su HTML.

| Pantalla | Panel de la izquierda |
|---|---|
| Iniciar sesión | Tarjetas de ejemplo (balance, movimientos y meta) |
| Iniciar sesión con error | Tres consejos y "Tu cuenta sigue protegida" |
| Iniciar sesión después de registrarse | Primeros pasos, junto con el mensaje "¡Cuenta creada!" |
| Registro | Las cuatro funciones de FluneXy |
| Registro con correo repetido | Tres caminos: iniciar sesión, recuperar contraseña o usar otro correo |
| Recuperar, Verificación y Nueva contraseña | "Paso 1, 2 y 3 de 3", con su barra de avance |
| Cierre de sesión | Resumen de seguridad |

**Cambios en el formulario:**
- **Inicio de sesión:** si el correo no es el del usuario de prueba o la cuenta está inactiva, sale el mensaje general de error (RN01.5.1 y RN01.5.4), los campos en rojo y el botón "Intentar de nuevo".
- **Registro:** el texto de ayuda dice "Lo usarás para iniciar sesión." y el correo repetido se avisa debajo del campo, en lugar del aviso del navegador.
- **Recuperar contraseña:** habla de "código" y no de "enlace".
- **Nueva contraseña y Cambiar contraseña:** dicen los requisitos completos (conflicto 06).
- **Al guardar la nueva contraseña:** sale el mensaje "Contraseña actualizada correctamente".
- **Botones de redes:** se quitaron (conflicto 29, decidido por Santiago): RN01.1.1 dice que se entra solo con correo y contraseña. En Figma todavía están; los quita el diseñador.

**Concepto de React:** *datos en lugar de nueve componentes.* Los nueve paneles comparten la misma base. `PanelMarca` guarda cada variante como un objeto (colores, etiqueta, título, texto y una función que dibuja el contenido del centro) y la base se escribe una sola vez. Los colores viajan como variables de CSS (`--acento`, `--brillo-1`) en el `style` del panel. Cada página elige la variante según su estado, por ejemplo `variante={error ? 'error' : 'inicio'}`.

**Concepto de CSS:** `display: contents`. En celular, la columna nueva (`.auth-columna-formulario`) "desaparece" para el CSS y sus hijos se comportan como si estuvieran directo en `<main>`. Por eso las pantallas pequeñas quedan exactamente como el prototipo.

## Página no encontrada (404)
**Archivos nuevos:** `paginas/PaginaNoEncontrada.jsx`. **Cambiados:** `App.jsx`, `ajustes-react.css` (bloque "Página no encontrada") y el caso `18-estaticas.mjs`. **Borrado:** `paginas/Placeholder.jsx`, la página temporal que ya solo usaba la 404.

**Por qué:** el prototipo no tenía página de error y la ruta `*` mostraba "Página en construcción" dentro de la aplicación. Figma ya tiene el diseño ("Sistema · 404 Página no encontrada (Escritorio)"): logo arriba a la izquierda, el ícono de lupa, "404", el texto, el botón "Volver al Inicio" y el pie "Error 404 · FluneXy".

**Qué cambia:**
- La ruta `*` sale de `LayoutApp` y va sola al final de `<Routes>`, para que la página se vea a pantalla completa, sin barra lateral, como en Figma.
- "Volver al Inicio" lleva a `/home` (ver [decisiones](decisiones-implementacion.md)).
- En celular el mismo diseño se ajusta: el número y el título se achican y el botón ocupa el ancho disponible.

**Concepto de React:** *el orden y el lugar de las rutas.* `path="*"` atrapa cualquier dirección que ninguna otra ruta reconoció. React Router elige la ruta más específica, así que `*` solo se usa cuando nada más coincide. Antes estaba dentro de `<Route element={<LayoutApp />}>`, por eso salía con la barra lateral. Ahora es hermana de las demás, y no hereda ningún layout.

## Filtro de estado en Fondos, Activos, Pasivos y Metas
**Archivos nuevos:** `componentes/FiltroEstado.jsx`, `utilidades/filtros.js` y el caso `21-filtro-estado.mjs`. **Cambiados:** `MisFondos.jsx`, `MisActivos.jsx`, `MisPasivos.jsx`, `MisMetas.jsx`, `ajustes-react.css` y el caso `09-metas.mjs`.

**Por qué:** el botón "Todos" de los listados era solo de adorno, como en el prototipo. Figma ya diseñó su menú ("Mis Fondos / Activos / Pasivos / Metas (Filtro de estado abierto)"): sale 8 px debajo del botón, con la opción elegida resaltada y un check.

**Qué cambia:**
- **Los cuatro listados:** el menú filtra por Todos, Activos o Inactivos y se combina con la búsqueda. Se cierra al elegir, al volver a tocar el botón, con Escape o al hacer clic afuera.
- **Metas:** el texto es femenino (Todas / Activas / Inactivas). Con "Todas" ahora se ven también las metas inactivas, en gris y al final, como en Figma ("Mis Metas (Filtro: Inactivas)"): chip "Pausada", punto "Inactiva" y solo el botón Ver. Con "Inactivas" el título dice "METAS INACTIVAS · N". Así se cumple HU09.4 paso 13 ("Visualiza la meta con estado Inactiva"), que antes quedaba pendiente.
- **Metas, estado vacío:** sale solo si no hay ninguna meta, como en los demás listados. Antes salía también cuando todas estaban inactivas.
- **Conflicto 30 (nuevo):** Figma pone "Desactivada el 14 Mar 2025" en la tarjeta inactiva, pero la BD no guarda esa fecha. Por ahora se muestra la fecha objetivo.

**Concepto de React:** *un componente, cuatro páginas.* `FiltroEstado` no sabe nada de fondos ni de metas: recibe el valor elegido (`valor`) y una función para cambiarlo (`onCambiar`). El estado vive en cada página (`const [estado, setEstado] = useState('todos')`) y la lista visible se calcula en cada render con `filtrarPorEstado(filtrarPorNombre(lista, busqueda), estado)`. El menú abierto o cerrado sí es estado propio del componente, porque a la página no le importa.

**Concepto de CSS:** el nombre `.filtro-estado` ya existía en el CSS original para otra pantalla y le ponía fondo y padding al contenedor nuevo. Por eso el contenedor se llama `.selector-estado-lista`: antes de inventar una clase, conviene buscarla en `global.css`.

## Filtros de Mis Movimientos
**Archivos nuevos:** `paginas/movimientos/PanelFiltrosMovimientos.jsx`. **Cambiados:** `MisMovimientos.jsx`, `datos/movimientos.js` (`FILTROS_VACIOS`, `filtrarMovimientos`, `contarFiltros`), `ajustes-react.css` y el caso `03-movimientos.mjs`.

**Por qué:** RN05.5.3 pide filtrar el historial por tipo (Todos, Ingresos o Gastos), y el botón "Todos" del prototipo no hacía nada. Figma ya diseñó los filtros ("MOD05 · S1 · Mis Movimientos (Filtros abiertos)").

**Qué cambia:**
- **Pestañas Todos / Ingresos / Gastos** junto al buscador: filtran al instante.
- **Botón "Filtros"** con un número de cuántos filtros hay puestos. Abre el panel "Filtrar movimientos": tipo, fondo, categoría y rango de fechas, con "Limpiar filtros", "Cancelar" y "Aplicar filtros".
- **Las categorías dependen del tipo:** con Gastos solo salen las de gasto. Si se cambia el tipo y la categoría elegida no es de ese tipo, vuelve a "Todas las categorías".
- **El rango de fechas no acepta** una fecha inicial posterior a la final.
- **Sin resultados** sale un mensaje en la tabla.
- Las medidas se tomaron de la imagen de Figma; falta compararlas nodo por nodo cuando el plugin se vuelva a conectar.

**Concepto de React:** *borrador y valor aplicado.* La página guarda los filtros aplicados (`filtros`). El panel guarda su propio `borrador` con `useState(filtros)`. Como el panel solo existe mientras está abierto (`{panelAbierto && <Panel… />}`), cada vez que se abre empieza con lo aplicado; "Cancelar" simplemente lo desmonta y el borrador se pierde. "Aplicar" le pasa el borrador a la página con `onAplicar(borrador)`.

**Concepto de React:** *`useEffect` con limpieza y `useCallback`.* El panel escucha `mousedown` y `keydown` en todo el documento para cerrarse con un clic afuera o con Escape. El `return` del efecto quita esos listeners cuando el panel se cierra. La página pasa `onCerrar` envuelta en `useCallback`, para que sea la misma función en cada render y el efecto no se repita sin necesidad.

## Metas: detalle, Nueva y Editar con el diseño v2 de Figma
**Archivos:** `DetalleMeta.jsx`, `NuevaMeta.jsx`, `EditarMeta.jsx`, `CamposMeta.jsx`, `ajustes-react.css` y el caso `09-metas.mjs`.

**Por qué:** Figma tiene versiones nuevas de las tres pantallas en "Cambios v2 · MOD09 - Metas". Según el método, las pantallas con diseño v2 toman de Figma su aspecto:
- "S3 · Detalle de Meta (5 datos, sin Fecha creación)", "S3b (Sin aportes)" y "S3c (Vencida)".
- "S2 · Nueva Meta (Espaciado y campos corregidos)".
- "S4b · Editar Meta (Con fondo)".

**Detalle de Meta:**
- **Tarjeta principal:** el progreso pasa debajo del nombre, a la izquierda, y el monto ("$6.000.000 de $12.000.000") queda al lado. Los colores pasan a violeta.
- **Sin el título "INFORMACIÓN".** Los recuadros quedan 3 arriba y 2 anchos abajo, con los íconos de Figma (dinero, banco, gráfica).
- **Banner "Registrar Aporte"** con el ícono de billete. Sin aportes dice "Aún no hay aportes registrados", como en S3b (eso ya funcionaba).
- **Meta vencida:** la tarjeta del cálculo dice "Fecha objetivo: …" en lugar de "Para cumplir en …".
- Las posiciones coinciden con Figma: tarjeta en 100, cálculo en 300, recuadros en 410 y 520, banner en 640 y botones en 736.

**Nueva y Editar Meta:**
- **Etiquetas en mayúscula,** 24 px arriba de cada campo. "Fondo de ahorro" pasa a ser "FONDO ASOCIADO".
- **Campos de 52 px sin borde.** El monto se escribe grande, sin la etiqueta "META", y la fecha va en una sola caja.
- **Filas de fondo de 56 px,** con el check solo en el fondo elegido.
- **Botones:** Cancelar lleva una X; Guardar Meta lleva el ícono de meta y Guardar Cambios no lleva ícono.
- **Editar:** la tarjeta "Nuevo cálculo automático" pone el ícono y el título en la misma fila.
- **Vista previa de Nueva:** se ajustaron sus distancias a las de Figma.
- Las posiciones de Editar coinciden con Figma: 216, 348, 448, 572, 632 y 880.

**Solo escritorio:** las medidas nuevas van desde 1401 px. Debajo de eso el prototipo apila todo y se deja igual, con los textos nuevos.

**Concepto de CSS:** *especificidad.* Las reglas del prototipo para Nueva Meta (`body.mod-meta-crear .meta-form-col .grupo-campo`) tienen más clases que las nuevas, así que ganaban aunque estuvieran antes en el archivo. Para reemplazarlas hay que escribir un selector con más clases, por ejemplo `body.mod-meta-form .meta-form-layout .meta-form-col > .grupo-campo`. Ganar con más clases es mejor que usar `!important`, porque se puede seguir sobrescribiendo después.

## Base de datos en Supabase
**Archivos nuevos:** `bd/supabase/01_rls.sql`. **Cambiados:** `backend/config/settings.py` (opción SSL), `backend/.env.example`, el README principal, `backend/README.md`, `docs/decisiones-implementacion.md` y `docs/pendientes.md`. Los scripts `bd/01_create_tables.sql` y `bd/02_insert_data.sql` no cambiaron.

**Por qué:** la base de datos solo existía como scripts y en el PostgreSQL local de cada uno. Ahora hay una copia en la nube (Supabase) a la que el equipo y el backend se pueden conectar. La base local se conserva como ejemplo.

**Qué se hizo, en orden:**
1. Se creó el proyecto en Supabase (PostgreSQL 17.12, región Canadá).
2. Se ejecutó `bd/01_create_tables.sql` en una sola transacción: 16 tablas, 24 claves foráneas, 13 CHECK y 2 UNIQUE, igual que el script.
3. Se activó RLS en las 16 tablas con `bd/supabase/01_rls.sql`, antes de cargar datos.
4. Se ejecutó `bd/02_insert_data.sql`: 198 filas, los contadores de ID quedaron como los deja el script y la consulta de control de saldos no muestra descuadres.
5. Se probaron las 119 consultas SELECT de `bd/consultas/`: todas funcionan.
6. Se conectó Django: `python manage.py check` sin problemas, conexión cifrada (TLS 1.3) y lectura de las tablas de FluneXy.

**Conceptos:**
- *Pooler.* Supabase no deja conectarse directo a la base de datos por IPv4 en el plan gratuito; se pasa por un intermediario, el "Session pooler" (`aws-1-ca-central-1.pooler.supabase.com`, puerto 5432). Por eso el usuario es `postgres.<id-del-proyecto>`: el pooler usa ese id para saber a qué proyecto llevar la conexión.
- *SSL.* Cifra los datos entre el computador y Supabase. Django lo pide con `DB_SSLMODE=require`; con la base local (sin SSL) se deja en `prefer`.
- *RLS (Row Level Security).* Supabase publica una API REST con las tablas. RLS sin políticas cierra esa puerta: nadie entra por ahí. Django no la usa, porque se conecta como dueño de las tablas.
- *`.env`.* Guarda la contraseña y la `SECRET_KEY`. Está en `.gitignore` y nunca se sube; cada integrante crea el suyo a partir de `backend/.env.example`.

## Ajuste del panel de filtros de Movimientos con Figma
**Archivos:** `PanelFiltrosMovimientos.jsx` y `ajustes-react.css`.

**Por qué:** el panel se había hecho con la imagen de Figma porque el plugin estaba desconectado. Con el plugin conectado se tomaron las medidas reales del nodo ("MOD05 · S1 · Mis Movimientos (Filtros abiertos)").

**Qué cambia:** buscador de 360 px; pestañas de radio 14; "Filtros" a 12 px de las pestañas; "Nuevo Movimiento" de 230 px; panel de radio 16 con 21 px de relleno; etiquetas a 16 px del grupo anterior; tipo con borde indigo; campos con borde indigo suave que se resalta cuando tienen un valor elegido; botones de 44 px con 8 px entre ellos. Medido en el navegador, todo queda en la misma posición que en Figma (diferencias de 1 a 2 px dentro del panel).

## Flujo de Caja: selector de periodo y saldo negativo
**Archivos nuevos:** `paginas/flujoCaja/SelectorPeriodo.jsx`. **Cambiados:** `FlujoCaja.jsx`, `ajustes-react.css` y el caso `12-flujo-caja.mjs`.

**Por qué:** RN12.1.1 pide elegir el periodo, y el selector del prototipo era decorativo. Figma ya tiene el panel ("MOD12 · S1 · Flujo de Caja (Selector de periodo abierto)") y el estado negativo ("S1c · Saldo proyectado negativo"), y el CSS del prototipo no tenía estilo para "Negativo".

**Qué cambia:**
- El botón del periodo abre un panel de 300 px, 8 px debajo y alineado a la derecha: el año con flechas, "SELECCIONA EL MES" y los 12 meses. El mes aplicado sale resaltado.
- El mes elegido es un borrador: el flujo solo cambia con "Aplicar". "Cancelar", Escape o un clic afuera cierran sin cambiar nada.
- El periodo queda en la URL (`?mes=2027-01`), así se conserva al recargar o al compartir el enlace.
- "Negativo" sale en rojo, como en Figma.
- Un componente en cero dice "$0" en lugar de "−$0".

**Concepto de React:** *el estado en la URL.* En lugar de `useState`, el mes vive en `useSearchParams`: leerlo es `parametros.get('mes')` y cambiarlo es `setParametros({ mes })`. React Router vuelve a dibujar la página cuando cambia la URL, igual que con un estado. La ventaja es que el periodo sobrevive a una recarga.

## Alertas: filtro por rango de fechas y detalle con los textos de Figma
**Archivos nuevos:** `componentes/SelectorRangoFechas.jsx`. **Cambiados:** `HistorialAlertas.jsx`, `DetalleAlerta.jsx`, `datos/alertas.js` (categoría de cada tipo), `utilidades/fecha.js` (`textoRango`), `ajustes-react.css` y el caso `13-alertas.mjs`.

**Por qué:** RN15.7.3 pide filtrar el historial por fechas y el prototipo no lo tenía. Figma ya tiene el panel ("MOD15 · S4") y corrige el detalle ("MOD15 · S3 · 5 datos, textos de alerta"), que decía "Meta Financiera" y "En Progreso", textos copiados de Metas.

**Historial:**
- Botón de 240 px a la derecha de "Alertas Generadas". Muestra "Todas las fechas" o el rango aplicado, por ejemplo "1 May – 15 Jun 2026".
- Panel de 360 px con los atajos, dos meses (celdas de 40 x 36), los recuadros Desde/Hasta y Cancelar/Aplicar. Medido en el navegador, cada parte queda a 1 px de Figma.
- Si en el rango no hay alertas, sale "No hay alertas generadas en ese rango de fechas."
- `SelectorRangoFechas` está en `componentes/` porque sirve para otras pantallas con filtro de fechas.

**Detalle:**
- Subtítulo y etiqueta con la categoría del tipo ("Endeudamiento · Indicador financiero").
- Chip con el estado frente al umbral, en verde, rojo o gris.
- Los recuadros de la segunda fila (Origen y Estado) quedan anchos, como en Metas. Posiciones a 1 px de Figma.

**Concepto de React:** *un componente que no sabe de dónde vienen los datos.* `SelectorRangoFechas` recibe `desde`, `hasta` y `onCambiar`; no sabe que filtra alertas. La página decide qué hacer con el rango (filtrar el historial y guardarlo en la URL). Por eso el mismo componente se podría usar en Movimientos o Reportes.

## Reportes: selectores de tipo y periodo, vistas previas e historial vacío de Figma
**Archivos nuevos:** `hooks/useCerrarFuera.js`. **Movido:** `SelectorPeriodo.jsx` pasó de `paginas/flujoCaja/` a `componentes/` porque ahora lo usan dos pantallas. **Cambiados:** `GenerarReporte.jsx`, `VistaPreviaReporte.jsx`, `HistorialReportes.jsx`, `DetalleReporte.jsx`, `datos/reportes.js`, `SelectorRangoFechas.jsx`, `ajustes-react.css` y el caso `14-reportes.mjs`.

**Por qué:** en el prototipo el tipo y el periodo eran decorativos, solo la vista previa del Balance tenía diseño y el historial no tenía estado vacío. Figma ya tiene las cinco pantallas.

**Generar Reporte:**
- Menú del tipo de 660 px, 8 px debajo del campo, con opciones de 44 px y un check en la elegida.
- Periodo con el panel de mes y año de Flujo de Caja (300 px), alineado a la izquierda. El reporte se guarda con ese mes.

**Vista previa:** Flujo de Caja (saldo con chip, ingresos, egresos y compromisos del mes del reporte) e Indicadores (índice, liquidez, endeudamiento calculado, ahorro y cobertura), con los textos de Figma.

**Historial vacío:** tarjeta de 660 x 330 con borde punteado, icono, título, texto y botón "Generar mi primer reporte".

**Concepto de React:** *un hook propio.* Los tres paneles (periodo, rango de fechas y tipo de reporte) tenían el mismo `useEffect` para cerrarse con un clic afuera o con Escape. Ahora está una sola vez en `useCerrarFuera(abierto, contenedor, cerrar)`. Un hook es una función que empieza con `use` y puede usar otros hooks; así se comparte comportamiento entre componentes sin copiar código. Además, `SelectorPeriodo` acepta `children`: lo que se escribe entre `<SelectorPeriodo>` y `</SelectorPeriodo>` se vuelve el contenido del botón, y así cada pantalla le pone su propio diseño.

## Asistente: respuesta "sin respuesta" y medidas de Figma
**Archivos cambiados:** `Asistente.jsx` (texto `SIN_RESPUESTA`), `ajustes-react.css` y el caso `15-asistente.mjs`.

**Por qué:** RN17.2.2 pide decir que no hay respuesta, sin inventar. El prototipo no tenía diseño para eso; Figma ("MOD17 · S1b") trae el texto y las medidas de toda la conversación.

**Qué cambió:**
- El texto cuando no hay pregunta frecuente parecida es el de Figma.
- En escritorio la conversación mide 760 px y queda centrada (antes 900 px pegada a la izquierda). Las tres sugerencias tienen el mismo ancho, las burbujas son más compactas y la del usuario mide 380 px. Medido en el navegador, todo queda a 1 px de Figma.
- Las sugerencias siguen saliendo de las preguntas frecuentes de la BD (RN17.4.1), no de los ejemplos de Figma.

**Concepto de React:** *una constante fuera del componente.* `SIN_RESPUESTA` está arriba del archivo, fuera de `Asistente()`. Como el texto nunca cambia, no hace falta crearlo de nuevo cada vez que el componente se dibuja, y queda fácil de encontrar para cambiarlo.
