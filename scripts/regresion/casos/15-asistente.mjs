export default [
  {
    nombre: 'Asistente', ruta: '/asistente', titulo: 'Asistente', body: 'mod-asistente', h1: 'Asistente Inteligente',
    js: `const burbujas = () => $$('.mensajes-area .burbuja-mensaje p').map((p) => p.textContent)
ok('menú marca Asistente', txt('.navegacion-barra a.activo') === 'Asistente inteligente')
ok('3 sugerencias de la BD (RN17.4.1)', $$('.chip').length === 3 && txt('.chip') === '¿Cómo registro un nuevo movimiento?')
ok('empieza con el saludo', burbujas().length === 1)
clic($$('.chip')[1]); await pausa(50)
ok('la sugerencia pregunta y responde', burbujas().length === 3 && $$('.mensajes-area > div')[1].className === 'mensaje-usuario' && /módulo Metas/.test(burbujas()[2]), burbujas()[2])
escribir('.entrada-chat input', '¿cómo exporto un reporte a excel?'); clic('.boton-enviar'); await pausa(50)
ok('busca la pregunta frecuente parecida (RN17.3.4)', /Reportes/.test(burbujas()[4]), burbujas()[4])
ok('limpia el campo', $('.entrada-chat input').value === '')
escribir('.entrada-chat input', 'xyz abc'); $('.entrada-chat').requestSubmit(); await pausa(50)
ok('sin respuesta lo dice (RN17.2.2)', /^No tengo una respuesta/.test(burbujas()[6]), burbujas()[6])
escribir('.entrada-chat input', '   '); clic('.boton-enviar'); await pausa(50)
ok('consulta vacía no se envía (RN17.1.1)', burbujas().length === 7)`,
  },
  {
    // Figma "MOD17 · S1b · Asistente Inteligente (Sin respuesta)".
    nombre: 'Asistente: sin respuesta con las medidas de Figma', ruta: '/asistente', h1: 'Asistente Inteligente',
    js: `const caja = (s, i = 0) => { const b = $$(s)[i].getBoundingClientRect(); return [Math.round(b.left - 260), Math.round(b.top + scrollY), Math.round(b.width), Math.round(b.height)] }
escribir('.entrada-chat input', '¿A cuánto está el dólar hoy?'); $('.entrada-chat').requestSubmit(); await pausa(50)
ok('texto de Figma', txt('.mensaje-asistente:last-child .burbuja-mensaje p') === 'No tengo una respuesta para eso. Por ahora solo puedo ayudarte con dudas sobre cómo usar FluneXy: movimientos, fondos, metas, reportes y más. Prueba con otra pregunta o elige una de las sugeridas arriba.')
ok('tres sugerencias de 243 px desde x 210, y 108', $$('.chip').every((c, i) => { const [x, y, w, h] = caja('.chip', i); return Math.abs(x - (210 + i * 259)) <= 1 && y === 108 && Math.abs(w - 243) <= 1 && h === 44 }), $$('.chip').map((c, i) => caja('.chip', i).join(' ')).join(' | '))
ok('saludo de 480 px en 210, 180', caja('.mensaje-asistente .burbuja-mensaje').slice(0, 3).join() === '210,180,480', caja('.mensaje-asistente .burbuja-mensaje').join())
ok('pregunta del usuario de 380 px alineada a la derecha (x 590)', caja('.mensaje-usuario .burbuja-mensaje').join() === '590,265,380,48', caja('.mensaje-usuario .burbuja-mensaje').join())
ok('campo de 688 px y botón de 56 en y 820', caja('.entrada-chat input').join() === '210,820,688,56' && caja('.boton-enviar').join() === '914,820,56,56', caja('.entrada-chat input').join() + ' / ' + caja('.boton-enviar').join())`,
  },
]
