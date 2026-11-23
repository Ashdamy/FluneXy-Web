# 29. Inicio de sesión con Google o Apple

## Qué choca
- `Documentacion_Casos_de_Uso_Financiero_SENA .docx`, MOD01, HU01.1: RN01.1.1.
- `frontend/pages/autenticacion/iniciar-sesion.html`: botones "Continuar con Google" y "Continuar con Apple".
- Figma, "MOD01 · S1 · Iniciar Sesión (Rediseño)" (id 3186:8034): botones "Google" y "Apple" bajo "o continúa con".
- `bd/01_create_tables.sql`: la tabla `usuarios` solo tiene correo y contraseña; no hay dónde guardar una cuenta de Google o Apple.

## Qué dice cada una
- **RN01.1.1:** *"El inicio de sesión se realizará mediante correo electrónico y contraseña."* Ningún documento (casos de uso, IEEE, requerimientos) menciona Google, Apple ni otros proveedores.
- **Prototipo y Figma:** muestran los dos botones.
- **BD:** no tiene columnas para un proveedor externo.

## Qué hace hoy la aplicación
*Antes de aplicar la decisión:* mostraba los botones "Google" y "Apple", como Figma, pero no hacían nada.

*Encontrado el 2026-11-22, al revisar si las decisiones siguen la documentación.*

## Opciones
1. **Quitar los botones** (y el texto "o continúa con") de la aplicación y de Figma. La pantalla cumple RN01.1.1 al pie de la letra.
2. **Dejarlos y agregarlos a la documentación,** como inicio de sesión con proveedor externo. Exige una regla nueva, cambios en la BD (proveedor e identificador externo) y la integración en el backend.
3. **Dejarlos como decoración** hasta el backend, avisando que todavía no funcionan.

**Recomendación (no es una decisión):** opción 1, porque el alcance del proyecto no incluye proveedores externos y botones que no hacen nada confunden al usuario.

## Estado
Decidido por Santiago el 2026-11-22: opción 1 ("quita google y apple"). **Aplicado el 2026-11-22.**

## Cambios aplicados
1. **Aplicación:** `paginas/autenticacion/IniciarSesion.jsx` ya no tiene "o continúa con" ni los botones. Regresión en `casos/01-autenticacion.mjs`.
2. **Figma (pendiente, lo hace el diseñador):** quitar la fila "o continúa con" y los botones de "MOD01 · S1 · Iniciar Sesión (Rediseño)" (3186:8034) y de "MOD01 · S1b · Iniciar Sesión (Cuenta Creada) (Rediseño)" (3186:8159).
3. **Documentación y BD:** ninguno; RN01.1.1 ya dice correo y contraseña.
