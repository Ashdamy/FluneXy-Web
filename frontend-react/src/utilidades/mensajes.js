// Textos del mensaje de confirmacion (componente MensajeConfirmacion).
//
// El titulo es el que pide la documentacion en cada caso de uso, por
// ejemplo HU04.1 paso 13: "el fondo fue creado correctamente". El texto de
// la segunda linea no esta en la documentacion: el de "Meta creada" es el de
// Figma y los demas siguen ese mismo estilo.
const GUARDADO = 'Los cambios quedaron guardados.'
const DESACTIVADO = 'Su información se conserva, pero ya no está activa.'

export const MENSAJES = {
  fondoCreado: { titulo: 'Fondo creado correctamente', texto: 'Ya aparece en tu lista de fondos.' },
  fondoActualizado: { titulo: 'Fondo actualizado correctamente', texto: GUARDADO },
  fondoDesactivado: { titulo: 'Fondo desactivado correctamente', texto: DESACTIVADO },
  fondoReactivado: { titulo: 'Fondo reactivado correctamente', texto: 'Ya puedes usarlo en tus movimientos, metas y pagos.' },

  movimientoRegistrado: { titulo: 'Movimiento registrado correctamente', texto: 'El saldo del fondo ya se actualizó.' },
  movimientoActualizado: { titulo: 'Movimiento actualizado correctamente', texto: GUARDADO },
  movimientoDesactivado: { titulo: 'Movimiento desactivado correctamente', texto: DESACTIVADO },

  plantillaCreada: { titulo: 'Plantilla creada correctamente', texto: 'Ya aparece en tu lista de plantillas.' },
  plantillaActualizada: { titulo: 'Plantilla actualizada correctamente', texto: GUARDADO },
  plantillaDesactivada: { titulo: 'Plantilla desactivada correctamente', texto: DESACTIVADO },
  plantillaReactivada: { titulo: 'Plantilla reactivada correctamente', texto: 'Volverá a generar movimientos según su recurrencia.' },

  activoRegistrado: { titulo: 'Activo registrado correctamente', texto: 'Ya aparece en tu lista de activos.' },
  activoActualizado: { titulo: 'Activo actualizado correctamente', texto: GUARDADO },
  activoDesactivado: { titulo: 'Activo desactivado correctamente', texto: DESACTIVADO },

  pasivoRegistrado: { titulo: 'Pasivo registrado correctamente', texto: 'Ya aparece en tu lista de pasivos.' },
  pasivoActualizado: { titulo: 'Pasivo actualizado correctamente', texto: GUARDADO },
  pasivoDesactivado: { titulo: 'Pasivo desactivado correctamente', texto: DESACTIVADO },

  metaCreada: { titulo: 'Meta creada correctamente', texto: 'La verás en tus objetivos en progreso.' },
  metaActualizada: { titulo: 'Meta actualizada correctamente', texto: GUARDADO },
  metaDesactivada: { titulo: 'Meta desactivada correctamente', texto: DESACTIVADO },

  alertaCreada: { titulo: 'Alerta creada correctamente', texto: 'Ya aparece en tu lista de alertas.' },
  alertaActualizada: { titulo: 'Alerta actualizada correctamente', texto: GUARDADO },
  alertaDesactivada: { titulo: 'Alerta desactivada correctamente', texto: DESACTIVADO },

  // Pagos y aportes: la segunda linea cuenta el impacto (HU11.1, HU11.2, HU11.3 y HU11.6).
  pagoRegistrado: (anticipado, detalle) => ({
    titulo: anticipado ? 'Pago anticipado registrado correctamente' : 'Pago registrado correctamente',
    texto: detalle,
  }),
  aporteRegistrado: (detalle) => ({ titulo: 'Aporte registrado correctamente', texto: detalle }),

  // Autenticacion. "¡Cuenta creada!" es el texto de Figma (HU02.1 paso 13).
  cuentaCreada: { titulo: '¡Cuenta creada!', texto: 'Ya puedes iniciar sesión con tu correo.' },

  perfilActualizado: { titulo: 'Información actualizada correctamente', texto: GUARDADO },
  contrasenaActualizada: { titulo: 'Contraseña actualizada correctamente', texto: 'Úsala la próxima vez que inicies sesión.' },
}
