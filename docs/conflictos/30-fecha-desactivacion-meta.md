# 30. Fecha de desactivación de una meta

## Qué choca
- Figma, "Cambios v2 · MOD09 - Metas", pantalla "MOD09 · S1e · Mis Metas (Filtro: Inactivas)".
- `bd/01_create_tables.sql`, tabla `metas`.
- `Documentacion_Casos_de_Uso_Financiero_SENA .docx`, MOD09, HU09.4, paso 9 ("Registra el cambio realizado").

## Qué dice cada una
- **Figma:** cada tarjeta de una meta inactiva dice cuándo se desactivó, por ejemplo "Desactivada el 14 Mar 2025".
- **Base de datos:** la tabla `metas` solo guarda `estado` (activa o inactiva). No hay ninguna columna con la fecha de desactivación, ni una fecha de actualización.
- **HU09.4:** el paso 9 dice que se registra el cambio, pero no dice dónde ni qué se guarda.

## Qué hace hoy la aplicación
La tarjeta inactiva muestra la fecha objetivo, "Meta: Jul 2027", en el lugar donde Figma pone la fecha de desactivación. El resto de la tarjeta sigue el diseño de Figma.

## Opciones
1. **Agregar la fecha a la BD:** una columna `fecha_desactivacion DATE NULL` en `metas`, que se llena al desactivar y se borra si algún día se reactiva. La tarjeta mostraría "Desactivada el …" como en Figma. Obliga a cambiar `01_create_tables.sql`, el diccionario de datos y la consulta de HU09.4.
2. **Dejarlo como está hoy:** mostrar la fecha objetivo y pedir al diseñador que cambie el texto de Figma.

**Recomendación (no es una decisión):** opción 1 si el equipo quiere mostrar esa información, porque es la única forma de saber cuándo se desactivó. Si se elige, convendría hacer lo mismo en las demás tablas con estado (fondos, activos, pasivos, plantillas), para que todas se comporten igual.

## Estado
Abierto hasta que el equipo decida.
