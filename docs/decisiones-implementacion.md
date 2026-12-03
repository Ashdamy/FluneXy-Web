# Decisiones de implementación

Decisiones tomadas en la migración a React donde la documentación no da una respuesta. Cada una indica la regla relacionada. Los conflictos entre documentos están en [conflictos/](conflictos/README.md).

## Base de datos en Supabase

Migración hecha el 2026-11-26. La base de datos de FluneXy quedó en un proyecto de Supabase (PostgreSQL 17.12, región `ca-central-1`).

| Decisión | Regla relacionada | Qué se hizo | Por qué |
|---|---|---|---|
| Supabase solo como base de datos | IEEE (arquitectura), README | Supabase aloja el PostgreSQL. El backend sigue siendo Django con SimpleJWT; no se usan Supabase Auth ni su API REST desde React | Decidió Santiago el 2026-11-26 (opción A). Es la arquitectura documentada |
| Qué se migró | — | Solo los scripts del repositorio, sin modificarlos: `bd/01_create_tables.sql` (16 tablas, 24 claves foráneas, 13 CHECK, 2 UNIQUE) y `bd/02_insert_data.sql` (198 filas). La consulta de control de saldos de `03_05_fondos.sql` no muestra descuadres | Decidió Santiago el 2026-11-26 |
| Base de datos local | — | No se borró ni se modificó: se conserva como ejemplo | Lo pidió Santiago |
| Protección de las tablas (RLS) | RNF de seguridad (IEEE 3.13.1) | RLS activo en las 16 tablas, sin políticas (`bd/supabase/01_rls.sql`). La API pública de Supabase no puede leer ni escribir; Django, dueño de las tablas, no se ve afectado | Claude. Sin RLS, cualquiera con la clave pública del proyecto podría leer los datos |
| Conexión desde Django | — | Por el "Session pooler" (puerto 5432), porque la conexión directa del plan gratuito solo funciona por IPv6. SSL configurable con `DB_SSLMODE`: `require` en Supabase y `prefer` por defecto, para que la base de datos local siga funcionando | Claude. Supabase exige SSL; la base local no lo tiene |
| Migraciones de Django | — | No se ejecutó `python manage.py migrate`: las tablas de FluneXy vienen de los scripts y las propias de Django esperan a que se decida la autenticación (ver [pendientes](pendientes.md)) | Claude |
| Las consultas de `bd/consultas/` | — | Las 119 consultas SELECT funcionan en Supabase sin cambios. Los INSERT, UPDATE y DELETE no se ejecutaron, para no alterar los datos de prueba | Claude |

## Autenticación

| Decisión | Regla relacionada | Qué hace la aplicación | Por qué |
|---|---|---|---|
| Diseño de Autenticación | — | Las pantallas de Autenticación se harán como el rediseño de Figma ("Cambios v2 · MOD01 - Autenticación (Rediseño)"), no como el prototipo HTML. En la regresión, esas pantallas dejan de compararse con el prototipo | Decidió Santiago el 2026-11-17 |
| Recuperar contraseña con código | RN01.3.2 a RN01.3.8, RN01.6.1 a RN01.6.4 | Se envía un código de 6 dígitos; el botón dice "Enviar código" y no "Enviar enlace de recuperación" | Decidió Santiago el 2026-11-17. Todas las reglas hablan de código; "enlace" solo aparece en el paso 4 del caso de uso, que se toma como error de la documentación |
| Correo ya registrado | RN02.1.5 | Aviso debajo del campo: "Ya existe una cuenta con este correo" | Decidió Santiago el 2026-11-17, con el rediseño (reemplaza al recuadro de la S8) |
| Error al iniciar sesión | RN01.5.1, RN01.5.4 | Solo el mensaje general, sin decir si falló el correo o la contraseña | Las reglas piden no revelar información de las credenciales |
| Qué se revisa al iniciar sesión | RN01.1.2, RN01.1.3, RN01.1.4 | Sin backend solo se compara el correo con el usuario de prueba y que la cuenta esté activa; si no coincide, sale el error. La contraseña no se revisa | Claude. En la BD la contraseña va cifrada; la revisión real la hará la API |
| Panel de marca solo en escritorio | — | El panel de la izquierda se ve desde 1200 px; en pantallas más chicas se oculta y la página queda como el prototipo, con el logo arriba | Claude. Figma solo diseña escritorio (1440 px), y el panel (600 px) más el formulario (504 px) no caben bien debajo de 1200 px |
| Opciones del panel "correo ya registrado" | RN02.1.5 | "Iniciar sesión" y "Recuperar contraseña" llevan a esas pantallas; "Usar otro correo" vuelve al campo de correo y lo selecciona | Claude. Figma las dibuja con flecha, como enlaces, sin decir a dónde van |

## Pagos

| Decisión | Regla relacionada | Qué hace la aplicación | Por qué |
|---|---|---|---|
| Tope del pago | RN11.1.1, RN08.1.3, RN05.0.1 | No acepta un monto mayor al saldo del pasivo más el interés pendiente de la cuota | El saldo no baja de cero, así que el resto saldría del fondo sin aplicarse a nada |
| Excedente del pago | HU11.1 (tipo "Abono capital"), RN11.6.1 | Lo que supere el valor de la cuota va a capital, y las cuotas siguientes no se recalculan | La documentación no dice qué hacer con el excedente; "Abono capital" es el tipo de pago más cercano |
| Saldo en cero por abonos | RN08.1.3, RN11.1.2 | Si los abonos dejan el saldo en cero, las cuotas restantes quedan como pagadas | Sin deuda no hay cuotas que cobrar |
| Próxima cuota | Regla "RN11.1.2" de HU11.3, RN11.3.3 | "Cuota del siguiente mes" se interpreta como la próxima cuota pendiente; un pago anticipado no puede superar lo que falta de ella | Ver [conflicto 14](conflictos/14-numeracion-rn11-1-2.md) |
| Aporte consistente con el ahorro mensual | RN11.2.2, RN09.1.5 | No se bloquea ningún aporte por este motivo | La regla no define cómo medir "consistente", y el prototipo muestra un aporte de $500.000 en una meta de $1.000.000 al mes |

## Metas

| Decisión | Regla relacionada | Qué hace la aplicación | Por qué |
|---|---|---|---|
| Ahorro mensual requerido | RN09.1.5, RN09.1.6, RN09.3.6 | Lo que falta por ahorrar ÷ meses completos restantes; con 0 meses, todo lo que falta. Se redondea hacia arriba al peso | Decidió Santiago ([conflicto 15](conflictos/resueltos/15-ahorro-mensual-meta.md)). El redondeo hacia arriba lo eligió Claude, para que la suma alcance el objetivo |
| Meta completada | RN09.2.4 | `montoAhorrado >= montoObjetivo` la marca Completada. No cuenta en "Metas activas" ni en "Total ahorrado" ni en "Objetivo total" del resumen, como el prototipo | Decidió Santiago |
| Fechas de prueba | — | Las fechas objetivo de `datos/metas.js` se calculan desde hoy (6, 36 y 3 meses), porque las del prototipo (Dic 2025) ya pasaron | Decidió Santiago |
| Conflictos 10, 11, 17 y 18 | — | Se quedan como el prototipo: sin cuotas de metas, sin descripción, sin categoría (ícono `ph-target` para todas) y la nota del modal sin cambios. Los conflictos 13 y 16 se decidieron después de otra forma: el fondo se cambia en Editar Meta y el aporte sale siempre del fondo de la meta | Decidió Santiago (13 y 16, ver sus archivos en `conflictos/resueltos/`) |
| Meses restantes | RN09.1.5 | Meses completos desde hoy hasta la fecha objetivo: si el día del mes aún no llega, ese mes no cuenta. Nunca es negativo | Claude. La regla habla de "meses completos" sin definir cómo se cuentan |
| Porcentaje de progreso | RN09.2.3 | Se redondea hacia abajo (15 de 80 = 18 %) y nunca pasa de 100 % | Claude, siguiendo el 18 % del prototipo; así una meta no muestra 100 % antes de cumplirse |
| Estados de la meta | RN09.2.4, RN09.1.7 | Límites provisionales que reproducen los 4 ejemplos del prototipo (ver [pendientes](pendientes.md)) | Claude. La documentación no da los límites |
| Nombre repetido | RN09.1.2, RN09.3.3 | Solo se compara con las metas activas; a diferencia de Fondos, Activos y Pasivos, el nombre de una meta inactiva sí se puede reutilizar | Lo dice la regla |
| Listado de metas | RN09.4.4, HU09.4 paso 13 | Con el filtro "Todas" muestra también las inactivas, en gris y al final; "Activas" e "Inactivas" filtran. El estado vacío ("No tienes metas activas") solo sale si no hay ninguna meta, como en Fondos, Activos y Pasivos | Figma "Mis Metas (Filtro de estado abierto)" y "(Filtro: Inactivas)" (aplicado el 2026-11-23). Antes solo mostraba las activas, como el prototipo. Mostrar el vacío solo sin metas lo eligió Claude: así la última meta desactivada sigue visible, como pide HU09.4 paso 13 |
| Íconos de una meta en Figma | RN03.1.1, conflicto 17 | Figma pone un ícono según el tipo de meta (moto, escudo…), pero las metas no tienen categoría en la BD. En el detalle, la vista previa y Editar se sigue usando `ph-target` para todas | Decisión del conflicto 17 (sin categoría). Los íconos de los recuadros del detalle (dinero, banco, gráfica) sí son los de Figma porque no dependen de la categoría |
| Diseño v2 de Metas solo en escritorio | — | El detalle, Nueva y Editar Meta tienen las medidas de Figma desde 1401 px. Debajo de eso se conserva el apilado del prototipo (responsive.css), con los textos y campos nuevos | Claude. Figma solo diseña escritorio (1440 px) |
| Tarjeta de una meta inactiva | HU09.4, conflicto 30 | Como Figma: gris, chip "Pausada", punto "Inactiva" y solo el botón Ver. En lugar de "Desactivada el …" muestra la fecha objetivo | La BD no guarda la fecha de desactivación ([conflicto 30](conflictos/30-fecha-desactivacion-meta.md)) |

## Fondos y Plantillas

| Decisión | Regla relacionada | Qué hace la aplicación | Por qué |
|---|---|---|---|
| Reactivar un fondo | RN04.4.5 | Botón "Reactivar Fondo" solo en el detalle de un fondo inactivo, con el modal de Figma. Al confirmar se queda en el detalle, que ya muestra Editar y Desactivar | Claude, con el diseño de Figma. La regla solo dice que la reactivación es posible. El listado no tiene el botón porque Figma no lo pone ahí |
| Reactivar una plantilla vencida | RN06.0.6 (conflicto 07) | Si la fecha fin ya pasó, "Reactivar" abre Editar Plantilla (`?reactivar=1`) con la fecha fin mínima en hoy; al guardar queda activa. Si no está vencida, se reactiva directo | Claude. El modal de Figma avisa "tendrás que elegir una nueva fecha fin", pero no hay pantalla para eso; reactivarla sin fecha nueva la dejaría inactiva otra vez |
| Actividad y transacciones del fondo | RN04.2.1, RN04.2.3, RN04.1.4, RN04.3.4, RN05.4.5 | "Transacciones" cuenta los movimientos activos del fondo, incluidos "Saldo inicial" y "Ajuste de saldo"; "Actividad reciente" muestra los 3 más recientes, como el prototipo | RN05.4.5: los movimientos inactivos no participan en los cálculos financieros |

## Flujo de Caja

| Decisión | Regla relacionada | Qué hace la aplicación | Por qué |
|---|---|---|---|
| Elegir el periodo | RN12.1.1 | El botón del periodo abre el panel de Figma: año con flechas y los 12 meses. El mes elegido solo se aplica con "Aplicar"; "Cancelar", Escape o un clic afuera lo descartan. El periodo queda en la URL (`/flujo-caja?mes=2027-01`); si falta o no es válido, se usa el mes actual | Claude, con el diseño de Figma ("MOD12 · S1 · Flujo de Caja (Selector de periodo abierto)"). Antes el selector era decorativo |
| Flujo de otro mes | RN12.2.1, RN12.3.1, RN12.4.1, RN12.5.1 | Ingresos y gastos: movimientos activos de ese mes más las ejecuciones de plantillas activas de ese mes que todavía no ocurren. Cuotas: las que vencen ese mes. Ahorro de metas: el ahorro mensual que piden hoy las metas en progreso, porque no hay historial de cómo eran en otro mes | Claude, por revisar. Es la misma regla del mes actual (conflicto 25); la BD solo guarda el estado actual de las metas |
| Montos en cero | — | Un componente en cero se muestra "$0", sin "+" ni "−" | Claude. "−$0" confunde |

## Alertas

| Decisión | Regla relacionada | Qué hace la aplicación | Por qué |
|---|---|---|---|
| Filtro por rango de fechas | RN15.7.3 | Botón "Todas las fechas" junto a "Alertas Generadas" que abre el panel de Figma: atajos, dos meses, Desde/Hasta y Cancelar/Aplicar. El primer clic en un día elige el inicio y el segundo el final (si es anterior, se invierten). El rango queda en la URL (`?desde=…&hasta=…`) | Claude, con el diseño de Figma ("MOD15 · S4 · Historial de Alertas (Filtro por rango de fechas)") |
| Qué abarca cada atajo | RN15.7.3 | Desde el inicio del periodo calendario actual hasta hoy: Hoy, Semana (desde el lunes), Mes (desde el día 1), Trimestre, Semestre y Año (desde el 1 de enero). "Personalizado" se marca solo al elegir días a mano | Claude. Figma muestra los atajos sin decir qué fechas toman |
| Quitar el filtro | — | Con un rango aplicado, el panel muestra "Ver todas las fechas" debajo de los botones. Los números del resumen (Este mes y Total) no cambian con el filtro | Claude. Figma no dibuja cómo volver a ver todo |
| Etiqueta y chip del detalle | RN15.8.2 | La etiqueta dice la categoría del tipo: "Indicador financiero" (Endeudamiento y Liquidez) o "Control de gastos" (Gasto mensual). El chip dice cómo está el valor frente al umbral: "Bajo el umbral" o "Sobre el umbral" en verde si la alerta no se dispara, "Umbral superado" o "Bajo el umbral" en rojo si se cumple su condición, y "Inactiva" en gris | Figma solo muestra Endeudamiento ("Indicador financiero", "Bajo el umbral"); los demás textos los escribió Claude con el mismo estilo |

## Reportes

| Decisión | Regla relacionada | Qué hace la aplicación | Por qué |
|---|---|---|---|
| Menú del tipo de reporte | RN16.2 | El campo "Tipo de Reporte" abre un menú con los tres tipos y un check en el elegido. Elegir uno lo aplica y cierra el menú; Escape o un clic afuera lo cierran sin cambiar. "Otros Tipos Disponibles" sigue funcionando igual | Figma "MOD16 · S1 · Generar Reporte (Selector de tipo abierto)" |
| Periodo del reporte | RN16.3.1, RN16.3.3 | El campo "Periodo del Reporte" abre el mismo panel de mes y año de Flujo de Caja, alineado a la izquierda. El reporte se guarda con ese mes. "Generar este reporte de nuevo" también trae el periodo | Figma "MOD16 · S1 · Generar Reporte (Selector de periodo abierto)". Que traiga el periodo lo decidió Claude: la nota del historial dice que se genera "con el mismo tipo y periodo" |
| Vista previa de Flujo de Caja | RN16.7.4 | Resumen "Saldo proyectado al cierre" con chip Positivo o Negativo; Ingresos, Egresos y Compromisos (cuotas de deuda y aportes a metas). Los valores son los de Flujo de Caja para el mes del reporte | Figma "MOD16 · S2b". El color del chip es el de Flujo de Caja |
| Vista previa de Indicadores | RN16.7.1 | Resumen "Índice de salud financiera"; Liquidez, Endeudamiento (calculado, con su nivel y color) y Ahorro y cobertura | Figma "MOD16 · S2c". El color del endeudamiento cuando es Moderado (ámbar) o Alto (rojo) lo eligió Claude; Figma solo muestra "Bajo" en verde |
| Historial vacío | RN16.6 | Sin reportes, la lista se cambia por una tarjeta con "Aún no has generado reportes" y el botón "Generar mi primer reporte". No sale "Reporte más reciente"; la nota "Sobre el historial" se queda | Figma "MOD16 · S0c". Ninguna pantalla borra reportes; las pruebas vacían el historial con `reiniciarHistorial()` de `datos/reportes.js`, como lo tendría un usuario nuevo |

## Asistente

| Decisión | Regla relacionada | Qué hace la aplicación | Por qué |
|---|---|---|---|
| Respuesta cuando no hay pregunta frecuente parecida | RN17.2.2 | "No tengo una respuesta para eso. Por ahora solo puedo ayudarte con dudas sobre cómo usar FluneXy: movimientos, fondos, metas, reportes y más. Prueba con otra pregunta o elige una de las sugeridas arriba." | Figma "MOD17 · S1b · Asistente Inteligente (Sin respuesta)" |
| Medidas de la conversación | — | En escritorio, columna de 760 px centrada: tres sugerencias del mismo ancho, burbujas del asistente de 480 px, las del usuario de 380 px y el campo a 24 px del borde de abajo. En pantallas más chicas sigue el diseño del prototipo | Figma "MOD17 · S1b". Las sugerencias de la BD son más largas que los ejemplos de Figma ("¿Cómo registro un nuevo movimiento?"), así que algunas ocupan dos líneas dentro del mismo alto de 44 px |

## Otros módulos

| Decisión | Regla relacionada | Qué hace la aplicación | Por qué |
|---|---|---|---|
| Filtros de Mis Movimientos | RN05.5.3 | Pestañas Todos / Ingresos / Gastos que filtran al instante, y el panel de Figma con tipo, fondo, categoría y rango de fechas, que solo se aplica con "Aplicar filtros" (Cancelar, Escape o un clic afuera lo descartan). Las pestañas y el "Tipo" del panel son el mismo filtro. El número del botón cuenta fondo, categoría y fechas (el rango cuenta como uno); el tipo no, porque ya se ve en las pestañas. "Limpiar filtros" vuelve el panel a cero y se aplica con el botón. Los totales de arriba siguen siendo de todos los movimientos activos. Sin resultados sale "No hay movimientos que coincidan con la búsqueda o los filtros." | Claude, con el diseño de Figma. RN05.5.3 solo pide filtrar por tipo; Figma agrega el resto sin decir cómo se comporta |
| Filtro de estado de los listados | — (ninguna regla lo pide; viene de Figma) | Fondos, Activos, Pasivos y Metas tienen el menú de Figma "Todos / Activos / Inactivos". Empieza en "Todos", se combina con la búsqueda y no se guarda al salir de la página. Si nada coincide, la lista queda vacía, igual que con la búsqueda | Claude, con el diseño de Figma. Figma no dibuja el caso sin resultados ni dice si el filtro se recuerda |
| Página no encontrada (404) | — | Cualquier dirección que no existe, también dentro de un módulo (`/fondos/1/no-existe`), muestra la 404 de Figma a pantalla completa, sin barra lateral. "Volver al Inicio" lleva a `/home` | Claude. Figma no dice a dónde va el botón; `/home` es el inicio de la aplicación. Sin login real no se puede saber si la persona inició sesión; con el backend, quien no haya iniciado sesión debería ir a la página de bienvenida (`/`) |
| Mensaje de confirmación: dónde sale | HU04.1, HU04.3, HU04.4, HU05.1, HU06.x, HU07.x, HU08.x, HU09.x, HU02.5, HU02.6 | Al crear, editar o desactivar se muestra el toast de Figma. También al editar un movimiento y en Alertas, aunque la documentación no lo pide ahí, para que todos los módulos se comporten igual | Claude. Los demás casos de uso sí lo piden |
| Mensaje de confirmación: textos | Mismas HU | El título es el de la documentación ("Fondo creado correctamente"). La segunda línea de "Meta creada" es la de Figma; las demás las escribió Claude con el mismo estilo. Todos están en `utilidades/mensajes.js` | Claude. La documentación solo da el título. Revisar |
| Mensaje de confirmación: duración | — | Se cierra solo a los 5 segundos o con la X | Claude. Figma no lo define |
| Desactivar un movimiento desde su detalle | HU05.4 paso 13 | Se queda en el detalle, que pasa a mostrar el movimiento inactivo (chip gris, sin Editar ni Desactivar), con el mensaje | Lo dice HU05.4. Corregido el 2026-11-22; antes volvía al listado, como el prototipo |
| Comparación de nombres | RN04.1.1, RN07.1.2, RN08.1.1 | Ignora mayúsculas, minúsculas y espacios en los extremos, y también compara con registros inactivos | Las reglas hablan de los registros del usuario sin excluir los inactivos |
| Qué dispara el recálculo de la tabla | RN08.3.4, RN08.5.3 | Cambiar saldo, tasa, plazo o amortización recalcula las cuotas pendientes con el saldo y el plazo restantes; las pagadas no cambian por el saldo | Las cuotas ya pagadas son historial |
| Saldo en cero al editar un pasivo | RN08.1.3, RN08.3.4 | Las cuotas restantes quedan como pagadas | Igual que al llegar a cero con pagos |
