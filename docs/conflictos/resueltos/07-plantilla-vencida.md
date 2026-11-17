# 07. Plantilla vencida o inactiva

## Qué choca
- `Documentacion_Casos_de_Uso_Financiero_SENA .docx`, MOD06: RN06.0.6.
- `frontend/pages/plantillas/mis-plantillas.html`: tarjeta con estado "Vencida" y etiqueta "Vigencia vencida".

## Qué dice cada una
- **RN06.0.6:** cuando pasa la fecha fin, la plantilla cambia a Inactiva y deja de generar movimientos.
- **Prototipo:** tiene un estado propio, "Vencida", distinto de una plantilla desactivada.
- **BD:** `plantillas.estado` es un booleano, así que solo distingue activa e inactiva.

## Qué hace hoy la aplicación
Sigue la opción 2 por indicación del equipo: al pasar la fecha fin, la plantilla cuenta como inactiva (sin Editar ni Desactivar) y se muestra con el aspecto "Vencida" del prototipo.

## Opciones
1. **Mostrar "Inactiva"** al vencer, como dice RN06.0.6. Se pierde la distinción entre vencida y desactivada por el usuario.
2. **Guardar Inactiva y mostrar "Vencida"** cuando la fecha fin ya pasó. Cumple la regla en los datos y conserva el diseño, y se distingue sin una columna nueva.

**Recomendación (no es una decisión):** opción 2.

## Estado
Decidido por Santiago el 2026-11-17: opción 2 (lo anotó en este archivo como "#solucion opcion 2"). Ya estaba aplicado: es lo que hace la aplicación.

## Solución decidida
Al pasar la fecha fin, la plantilla **queda inactiva** en los datos (RN06.0.6), y en pantalla se muestra **"Vencida"**, como el prototipo, para distinguirla de una desactivada por el usuario. No hace falta una columna nueva en la BD: "Vencida" es una plantilla inactiva con la fecha fin pasada.

Una plantilla vencida se puede reactivar desde su detalle eligiendo una fecha fin nueva (ver [decisiones](../../decisiones-implementacion.md)).

## Cambios aplicados
1. **Aplicación:** ninguno nuevo.
2. **BD:** ninguno.
3. **Documentación (opcional):** aclarar en MOD06 que "Vencida" es como se muestra una plantilla inactiva por fecha fin.
