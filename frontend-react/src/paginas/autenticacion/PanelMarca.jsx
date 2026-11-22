import { Link } from 'react-router-dom'
import logo from '../../assets/logo-fluenxy.png'

// Panel de marca de la izquierda en las pantallas de Autenticación. Diseño de
// Figma: "Cambios v2 · MOD01 - Autenticación (Rediseño)", que Santiago eligió
// el 2026-11-17 en lugar del diseño del prototipo HTML.
//
// Todas las variantes comparten la misma base (brillos de color, logo,
// etiqueta, título, texto y "Fluye con tus finanzas" abajo); solo cambian los
// colores y el contenido del centro. Por eso cada variante es un objeto de
// datos y el componente dibuja la base una sola vez.
//
// En pantallas de menos de 1200 px el panel se oculta (Figma solo diseña
// escritorio) y la página queda como el prototipo.

const AZUL = '#818cf8'
const VERDE = '#34d399'
const ROJO = '#f87171'
const VIOLETA = '#a78bfa'
const AMBAR = '#fbbf24'
const GRIS = '#64748b'

// Un recuadro de icono como los de Figma: fondo del color al 14 % y borde al 25 %.
function Icono({ icono, color, tamano = 44 }) {
  return (
    <span className="pm-icono" style={{ '--color': color, width: tamano, height: tamano }}>
      <i className={`ph ${icono}`}></i>
    </span>
  )
}

// Iniciar sesión: tarjetas de ejemplo del panel (balance, movimientos y meta).
function VistaPanel() {
  return (
    <div className="pm-vista-panel" aria-hidden="true">
      <div className="pm-tarjeta-balance">
        <span className="pm-etiqueta-dato">BALANCE TOTAL</span>
        <strong>$2.980.000</strong>
        <span className="pm-chip-verde">3 fondos activos</span>
        <div className="pm-barras">
          {[30, 46, 38, 60, 78].map((alto, i) => <span key={i} style={{ height: alto }}></span>)}
        </div>
      </div>
      <div className="pm-tarjeta-movimientos">
        {[
          ['ph-money', VERDE, 'Salario Junio', 'Ingreso · Bancolombia', '+$2.500.000', 'pm-ingreso'],
          ['ph-shopping-cart', ROJO, 'Mercado Éxito', 'Gasto · Efectivo', '-$180.000', 'pm-gasto'],
        ].map(([icono, color, titulo, detalle, monto, clase]) => (
          <div key={titulo} className="pm-fila-movimiento">
            <Icono icono={icono} color={color} tamano={40} />
            <div><strong>{titulo}</strong><span>{detalle}</span></div>
            <b className={clase}>{monto}</b>
          </div>
        ))}
      </div>
      <div className="pm-tarjeta-meta">
        <Icono icono="ph-motorcycle" color={VIOLETA} tamano={40} />
        <div><strong>Moto Nueva</strong><span>$6.000.000 de $12.000.000</span></div>
        <b>50%</b>
        <span className="pm-barra-meta"><span style={{ width: '50%' }}></span></span>
      </div>
    </div>
  )
}

// Lista de filas con icono, título y detalle (error de acceso, consejos...).
function Lista({ filas, enUnaTarjeta }) {
  const contenido = filas.map(([icono, color, titulo, detalle]) => (
    <div key={titulo} className="pm-fila">
      <Icono icono={icono} color={color} />
      <div><strong>{titulo}</strong><span>{detalle}</span></div>
    </div>
  ))
  if (enUnaTarjeta) return <div className="pm-tarjeta pm-lista-unida">{contenido}</div>
  return <div className="pm-lista">{contenido.map((fila) => <div key={fila.key} className="pm-tarjeta">{fila}</div>)}</div>
}

// Barra de 3 segmentos de la recuperación de contraseña.
function Progreso({ paso }) {
  return (
    <div className="pm-progreso">
      {[1, 2, 3].map((n) => <span key={n} className={n <= paso ? 'activo' : ''}></span>)}
    </div>
  )
}

const VARIANTES = {
  inicio: {
    brillos: [AZUL, VERDE], acento: AZUL, etiqueta: 'TU PANEL TE ESPERA',
    titulo: 'Tu dinero, justo donde lo dejaste.',
    texto: 'Entra y revisa cómo van tus fondos, tus movimientos y tus metas.',
    contenido: () => <VistaPanel />,
  },
  error: {
    brillos: [AZUL, ROJO], acento: ROJO, etiqueta: 'NO PUDIMOS ENTRAR',
    titulo: 'Revisemos tus datos con calma.',
    texto: 'Suele ser un detalle pequeño. Mira estos tres puntos antes de intentarlo otra vez.',
    contenido: () => (
      <>
        <Lista
          enUnaTarjeta
          filas={[
            ['ph-envelope', AZUL, 'Escribe el correo completo', 'Con el @ y sin espacios al inicio o al final.'],
            ['ph-key', AZUL, 'Mayúsculas y minúsculas', 'La contraseña distingue entre unas y otras.'],
            ['ph-lock', AZUL, '¿La olvidaste?', 'Puedes recuperarla con un código en tu correo.'],
          ]}
        />
        <div className="pm-nota-verde">
          <i className="ph ph-shield-check"></i>
          Tu cuenta sigue protegida mientras lo intentas.
        </div>
      </>
    ),
  },
  cuentaCreada: {
    brillos: [VERDE, AZUL], acento: VERDE, etiqueta: 'CUENTA CREADA',
    titulo: '¡Ya eres parte de FluneXy!',
    texto: 'Inicia sesión y deja tu panel listo con estos primeros pasos.',
    contenido: () => (
      <ol className="pm-pasos">
        {[
          ['ph-check', 'Cuenta creada', 'Listo, este paso ya quedó.'],
          ['ph-wallet', 'Crea tu primer fondo', 'Bancolombia, Nequi, efectivo… donde tengas tu plata.'],
          ['ph-arrows-left-right', 'Registra un movimiento', 'Tus ingresos y gastos, en pesos.'],
          ['ph-target', 'Define una meta', 'Y te decimos cuánto apartar cada mes.'],
        ].map(([icono, titulo, detalle], i) => (
          <li key={titulo} className={i === 0 ? 'hecho' : ''}>
            <span className="pm-circulo"><i className={`ph ${icono}`}></i></span>
            <div><strong>{titulo}</strong><span>{detalle}</span></div>
          </li>
        ))}
      </ol>
    ),
  },
  registro: {
    brillos: [AZUL, VIOLETA], acento: AZUL, etiqueta: 'CREA TU CUENTA',
    titulo: 'Empieza a ordenar tu plata hoy.',
    texto: 'Es gratis y toma menos de un minuto. Esto es lo que vas a poder hacer:',
    contenido: () => (
      <div className="pm-funciones">
        {[
          ['ph-wallet', AZUL, 'Fondos', 'Todas tus cuentas y tu efectivo en un solo lugar.'],
          ['ph-arrows-clockwise', VIOLETA, 'Plantillas', 'Arriendo y servicios registrados en automático.'],
          ['ph-target', VERDE, 'Metas', 'Un plan mensual para lo que quieres lograr.'],
          ['ph-bell', AMBAR, 'Alertas', 'Avisos antes de que te pases del límite.'],
        ].map(([icono, color, titulo, detalle]) => (
          <div key={titulo} className="pm-tarjeta pm-funcion">
            <Icono icono={icono} color={color} tamano={40} />
            <strong>{titulo}</strong>
            <span>{detalle}</span>
          </div>
        ))}
      </div>
    ),
  },
  correoRegistrado: {
    brillos: [AZUL, AMBAR], acento: AMBAR, etiqueta: 'CORREO YA REGISTRADO',
    titulo: 'Parece que ya tienes una cuenta.',
    texto: 'Ese correo ya está en FluneXy. Puedes seguir por uno de estos caminos:',
    // Aqui las opciones si llevan a algun lado: son enlaces o un boton.
    contenido: ({ onUsarOtroCorreo }) => (
      <div className="pm-lista">
        <Link className="pm-tarjeta pm-opcion" to="/autenticacion/iniciar-sesion">
          <Icono icono="ph-door-open" color={AZUL} />
          <div><strong>Iniciar sesión</strong><span>Entra con tu correo y tu contraseña.</span></div>
          <i className="ph ph-caret-right"></i>
        </Link>
        <Link className="pm-tarjeta pm-opcion" to="/autenticacion/recuperar-contrasena">
          <Icono icono="ph-key" color={VIOLETA} />
          <div><strong>Recuperar contraseña</strong><span>Te enviamos un código para crear una nueva.</span></div>
          <i className="ph ph-caret-right"></i>
        </Link>
        <button type="button" className="pm-tarjeta pm-opcion" onClick={onUsarOtroCorreo}>
          <Icono icono="ph-envelope" color={VERDE} />
          <div><strong>Usar otro correo</strong><span>Corrige el campo y sigue con el registro.</span></div>
          <i className="ph ph-caret-right"></i>
        </button>
      </div>
    ),
  },
  paso1: {
    brillos: [VIOLETA, AZUL], acento: VIOLETA, etiqueta: 'PASO 1 DE 3',
    titulo: 'Recupera tu acceso sin enredos.',
    texto: 'Escribe tu correo y te enviamos un código para crear una contraseña nueva.',
    contenido: () => (
      <>
        <Progreso paso={1} />
        <div className="pm-lista">
          {[
            ['ph-envelope', 'Tu correo', 'Nos dices a dónde enviarlo.'],
            ['ph-shield-check', 'El código', 'Seis dígitos para confirmar que eres tú.'],
            ['ph-key', 'Nueva contraseña', 'La creas y vuelves a entrar.'],
          ].map(([icono, titulo, detalle], i) => (
            <div key={titulo} className={i === 0 ? 'pm-tarjeta pm-paso actual' : 'pm-tarjeta pm-paso'}>
              <Icono icono={icono} color={i === 0 ? VIOLETA : GRIS} />
              <div><strong>{titulo}</strong><span>{detalle}</span></div>
              <b>{i + 1}</b>
            </div>
          ))}
        </div>
      </>
    ),
  },
  paso2: {
    brillos: [VIOLETA, AZUL], acento: VIOLETA, etiqueta: 'PASO 2 DE 3',
    titulo: 'Revisa tu bandeja de entrada.',
    texto: 'Te enviamos un código de 6 dígitos. Si no lo ves, mira en correo no deseado.',
    // RN01.3.3: el codigo solo llega al correo. Las casillas van vacias a proposito.
    contenido: () => (
      <>
        <Progreso paso={2} />
        <div className="pm-correo-ejemplo" aria-hidden="true">
          <div className="pm-correo-cabecera">
            <Icono icono="ph-envelope" color={VIOLETA} />
            <div><strong>FluneXy</strong><span>Tu código de verificación</span></div>
            <small>Ahora</small>
          </div>
          <p>Tu código de 6 dígitos está en este correo.</p>
          <div className="pm-digitos">
            {Array.from({ length: 6 }, (_, i) => <span key={i}>•</span>)}
          </div>
          <small className="pm-nota-gris">Por seguridad, el código solo llega a tu correo. Nunca lo mostramos en FluneXy.</small>
        </div>
      </>
    ),
  },
  paso3: {
    brillos: [VIOLETA, VERDE], acento: VIOLETA, etiqueta: 'PASO 3 DE 3',
    titulo: 'Una buena contraseña cuida tu plata.',
    texto: 'Ya casi terminas. Ten en cuenta estos consejos al crearla:',
    contenido: () => (
      <>
        <Progreso paso={3} />
        <Lista
          filas={[
            ['ph-shield-check', VERDE, 'Que sea solo para FluneXy', 'No repitas la de tu correo ni la de otras apps.'],
            ['ph-calendar', AMBAR, 'Evita fechas y nombres', 'Cumpleaños y apodos son fáciles de adivinar.'],
            ['ph-lock', AZUL, 'Guárdala en un lugar seguro', 'Así no tendrás que recuperarla de nuevo.'],
          ]}
        />
      </>
    ),
  },
  cierre: {
    brillos: [VERDE, AZUL], acento: VERDE, etiqueta: 'SESIÓN CERRADA',
    titulo: 'Hasta pronto.',
    texto: 'Todo quedó guardado. Cuando vuelvas, tu panel estará tal como lo dejaste.',
    contenido: () => (
      <div className="pm-resumen-seguridad">
        <div className="pm-resumen-cabecera">
          <Icono icono="ph-shield-check" color={VERDE} tamano={56} />
          <div><strong>Tu información está a salvo</strong><span>Nadie más puede ver tus datos desde aquí.</span></div>
        </div>
        <ul>
          {['Cerraste la sesión en este dispositivo', 'Tus fondos, metas y movimientos siguen guardados', 'Vuelve a entrar con tu correo cuando quieras'].map((texto) => (
            <li key={texto}><span><i className="ph ph-check"></i></span>{texto}</li>
          ))}
        </ul>
      </div>
    ),
  },
}

export default function PanelMarca({ variante, ...props }) {
  const datos = VARIANTES[variante]
  // Los colores de la variante viajan como variables de CSS (--brillo-1, --acento...).
  const colores = { '--brillo-1': datos.brillos[0], '--brillo-2': datos.brillos[1], '--acento': datos.acento }

  return (
    <aside className={`panel-marca panel-${variante}`} style={colores}>
      <span className="pm-brillo uno" aria-hidden="true"></span>
      <span className="pm-brillo dos" aria-hidden="true"></span>
      <img className="pm-logo" src={logo} alt="Logo de FluneXy" />
      <span className="pm-etiqueta">{datos.etiqueta}</span>
      <h2 className="pm-titulo">{datos.titulo}</h2>
      <p className="pm-texto">{datos.texto}</p>
      <div className="pm-contenido">{datos.contenido(props)}</div>
      <p className="pm-pie">Fluye con tus finanzas</p>
    </aside>
  )
}
