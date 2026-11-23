# Conflictos de documentación

Registro de los puntos en los que los documentos del proyecto, la base de datos o el prototipo dicen cosas distintas. Aquí no se corrigen los documentos originales ni se toma una decisión: cada archivo describe el choque, lo que hace hoy la aplicación y una recomendación, y queda abierto hasta que el equipo decida.

No se registra aquí el trabajo pendiente, es decir, lo que la documentación pide con claridad y la aplicación simplemente aún no hace.

| # | Conflicto | Reglas involucradas | Módulo | Estado |
|---|---|---|---|---|
| [01](01-fecha-inicio-pasivo.md) | Fecha de inicio de un pasivo ya amortizado | RN08.1.7, RN08.1.11 | Pasivos | Abierto |
| [02](02-fecha-al-editar-pasivo.md) | Editar un pasivo antiguo obliga a cambiar su fecha | RN08.3.7, RN08.3.3 | Pasivos | Abierto |
| [04](04-movimientos-automaticos-fondo.md) | Movimientos de saldo inicial y de ajuste frente a la BD | RN04.1.4, RN04.3.4, `ck_monto_movimiento` | Fondos, Movimientos | Abierto |
| [09](09-descripcion-plantilla.md) | Descripción de plantillas sin campo en el prototipo | RN06.1.7, `plantillas.descripcion` | Plantillas | Abierto |
| [10](10-cuotas-para-metas.md) | Cuotas para metas | CU10.2, HU10.1, HU10.3, `cuotas.id_pasivo` | Cuotas, Metas | Decidido (opción 1), falta corregir la documentación |
| [11](11-descripcion-meta.md) | Descripción de una meta | IEEE, HU09.1, tabla `metas` | Metas | Decidido (opción 1, derivado), solo documentación |
| [12](12-decimales-en-pesos.md) | Pesos con o sin decimales | IEEE 3.13.2, RN04.1.3, `DECIMAL(12,2)` | Todos | Decidido (opción 1, derivado), solo documentación |
| [14](14-numeracion-rn11-1-2.md) | Código RN11.1.2 repetido | RN11.1.2 | Pagos | Abierto |
| [17](17-categoria-meta.md) | Categoría de una meta | RN03.1.1, RN03.2.2, `categorias.aplica_a` | Metas | Decidido (opción 1, derivado), solo documentación |
| [18](18-ahorrado-al-desactivar-meta.md) | Dónde queda lo ahorrado al desactivar una meta | RN05.0.1, RN09.4.6 | Metas, Pagos | Abierto |
| [20](20-fecha-al-editar-meta.md) | Editar una meta vencida obliga a cambiar su fecha | RN09.3.5, RN09.3.2 | Metas | Abierto |
| [21](21-formula-liquidez.md) | Fórmula de la liquidez | RN13.5.1, HU13.5 | Balance, Indicadores | Abierto |
| [22](22-fecha-de-corte-balance.md) | Balance a una fecha de corte | RN13.1.1, RN13.1.2, RN13.2.1 | Balance | Decidido (opción 1, derivado), solo documentación |
| [23](23-indicadores-almacenados.md) | Indicadores calculados o almacenados | RN14.2.2, RN14.3.2 | Indicadores | Decidido (opción 1, derivado), solo documentación |
| [24](24-indicadores-sin-definir.md) | Indicadores sin definición | RN14.1.1, RN13.6.1 | Indicadores | Abierto |
| [25](25-que-se-proyecta-en-el-flujo.md) | Qué se proyecta en el flujo de caja | RN12.2.1, RN12.3.1, RN12.5.1 | Flujo de caja | Decidido (opción 1, derivado); una parte depende del 04 |
| [27](27-tipos-de-alerta.md) | Tipos de alerta | RN15.2.1, RN15.3.2, `tipo_alerta` | Alertas | Abierto |
| [28](28-asistente-ia-o-preguntas.md) | Asistente con IA o con preguntas registradas | OE08 (IEEE), RN17.3.4, RN17.4.1 | Asistente | Abierto |
| [30](30-fecha-desactivacion-meta.md) | Fecha de desactivación de una meta | Figma S1e, tabla `metas`, HU09.4 | Metas | Abierto |

## Resueltos
Conflictos ya decididos y aplicados en la aplicación. Se guardan en [resueltos/](resueltos/) como registro de la decisión.

| # | Conflicto | Decisión | Qué queda |
|---|---|---|---|
| [03](resueltos/03-registro-verificacion-codigo.md) | Registro con verificación de código | Registro sin código de verificación; correo repetido no pasa | — (texto del correo, aviso de correo repetido y mensaje de cuenta creada aplicados el 2026-11-22) |
| [05](resueltos/05-saldo-fondo-calculado.md) | Saldo del fondo calculado o almacenado | Saldo guardado; datos de ejemplo cuadrados; consulta de control | Transacción en el backend |
| [06](resueltos/06-texto-requisitos-contrasena.md) | Texto de requisitos de la contraseña | La pantalla dice lo que se valida (regla completa) | — |
| [29](resueltos/29-inicio-con-google-apple.md) | Inicio de sesión con Google o Apple | Se quitan: solo correo y contraseña (RN01.1.1) | Quitarlos también en Figma (diseñador) |
| [07](resueltos/07-plantilla-vencida.md) | Plantilla vencida o inactiva | Queda inactiva en los datos y se muestra "Vencida" | Aclaración opcional en MOD06 (documentación) |
| [08](resueltos/08-tipo-al-editar.md) | Cambiar el tipo al editar un movimiento o una plantilla | El tipo se cambia al editar movimientos y plantillas | — |
| [13](resueltos/13-fondo-del-aporte.md) | Fondo de un aporte | El aporte sale siempre del fondo de la meta (decidido por Claude, por revisar) | — |
| [15](resueltos/15-ahorro-mensual-meta.md) | Cálculo del ahorro mensual de una meta | Ahorro mensual = lo que falta ÷ meses restantes | Corregir RN09.1.5 y la consulta 03_11_metas.sql (documentación) |
| [16](resueltos/16-editar-fondo-meta.md) | Cambiar el fondo al editar una meta | El fondo de la meta se cambia en Editar Meta | — |
| [19](resueltos/19-ajuste-fondo-inactivo.md) | Ajuste de saldo en un fondo inactivo | Un fondo inactivo no se edita | Agregar "el fondo debe estar activo" a HU04.3 (documentación) |
| [26](resueltos/26-activar-alerta.md) | Activar una alerta inactiva | Una alerta inactiva se edita para reactivarla | — |
