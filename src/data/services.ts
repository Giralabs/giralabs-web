// One page per service, at /servicios/<slug>. Prices are market ranges taken
// from our own blog posts, never a quote: keep both in step.

export interface Service {
  slug: string;
  n: string;
  /** Short name, for lists and links. */
  title: string;
  tag: string;
  desc: string;
  /** Heading of its page: plain words, then the ones in italics. */
  h1: [string, string];
  seoTitle: string;
  seoDescription: string;
  lead: string;
  intro: string;
  includes: { t: string; b: string }[];
  yes: string[];
  no: string[];
  steps: { t: string; b: string }[];
  faq: { q: string; a: string }[];
  /** Slugs of projects in PROOF and of blog posts. */
  projects: string[];
  posts: string[];
}

export const PROOF: Record<string, { name: string; text: string; img: string }> = {
  bipsy: { name: 'Bipsy', text: 'Dos apps de reservas para iOS y Android, con su web y su panel para negocios.', img: '/img/og/bipsy.jpg' },
  'pera-arcade': { name: 'Pera Arcade', text: 'Juegos de fiesta en tiempo real, con cada móvil como mando.', img: '/img/og/pera-arcade.jpg' },
  fitmingo: { name: 'Fitmingo', text: 'Una app de fitness que convierte el gimnasio en un videojuego. En desarrollo.', img: '/img/og/fitmingo.jpg' },
  'daniel-rayo': { name: 'Daniel Rayo', text: 'El portfolio 3D de un artista, hecho para recorrerlo planeta a planeta.', img: '/img/og/daniel-rayo.jpg' },
};

export const SERVICES: Service[] = [
  {
    slug: 'aplicaciones-moviles',
    n: '01',
    title: 'Apps móviles',
    tag: 'iOS · Android · Flutter',
    desc: 'Diseñamos y programamos apps para iOS y Android, pensadas para que la gente las use a diario sin complicarse.',
    h1: ['Desarrollo de', 'apps móviles'],
    seoTitle: 'Desarrollo de apps móviles en Sevilla',
    seoDescription: 'Diseñamos y programamos tu app para iOS y Android en Sevilla, de la idea a las tiendas. Presupuesto cerrado y el código es tuyo.',
    lead: 'De la idea al App Store y Google Play, con un solo equipo y un precio cerrado.',
    intro: 'Una app se queda en el móvil si resuelve algo y se entiende a la primera. Por eso empezamos por decidir qué tiene que hacer, y qué puede esperar a la siguiente versión.',
    includes: [
      { t: 'Diseño de la app', b: 'Prototipos que puedes tocar antes de programar nada, con los pasos justos.' },
      { t: 'iOS y Android a la vez', b: 'Una sola base de código en Flutter para los dos sistemas, así no pagas la app dos veces.' },
      { t: 'Todo lo que no se ve', b: 'Servidor, base de datos, pagos, notificaciones y un panel para gestionarla.' },
      { t: 'Publicación en las tiendas', b: 'Preparamos las fichas y pasamos las revisiones de Apple y Google.' },
    ],
    yes: [
      'Tus clientes o tu equipo la van a usar a menudo.',
      'Necesitas notificaciones, cámara, ubicación o que funcione sin conexión.',
      'Quieres validar una idea con una primera versión pequeña y bien hecha.',
    ],
    no: [
      'Se va a abrir una vez al año: una web es más barata y no hay que instalarla.',
      'Aún no has hablado con nadie que tenga el problema que resuelve.',
    ],
    steps: [
      { t: 'Descubrimiento', b: 'Dos semanas para fijar el alcance y cerrar el precio.' },
      { t: 'Diseño', b: 'Tres o cuatro semanas, con prototipos interactivos.' },
      { t: 'Desarrollo', b: 'De ocho a diez semanas. Ves el avance cada semana.' },
      { t: 'Lanzamiento', b: 'Pruebas, publicación y mejoras con datos reales de uso.' },
    ],
    faq: [
      { q: '¿Cuánto cuesta desarrollar una app?', a: 'Como referencia del mercado español en 2026, una primera versión bien acotada suele moverse entre 25.000 € y 45.000 €, y un producto completo entre 45.000 € y 90.000 €. Tu precio lo cerramos después de una fase corta de descubrimiento, cuando sabemos qué tiene que hacer.' },
      { q: '¿Cuánto se tarda?', a: 'Una primera versión suele estar lista en unas 16 semanas, desde el descubrimiento hasta la publicación en las tiendas.' },
      { q: '¿De quién es el código?', a: 'Tuyo, con acceso al repositorio. También recomendamos que las cuentas de Apple y Google estén a nombre de tu empresa.' },
      { q: '¿Y después de publicarla?', a: 'iOS y Android cambian cada año, así que una app necesita mantenimiento. Lo contamos desde el primer presupuesto para que decidas con todos los números delante.' },
    ],
    projects: ['bipsy', 'pera-arcade', 'fitmingo'],
    posts: ['cuanto-cuesta-desarrollar-app-movil-espana-2026', 'app-nativa-multiplataforma-o-web-cual-elegir', 'que-es-un-mvp-y-como-definir-el-alcance'],
  },
  {
    slug: 'paginas-web',
    n: '02',
    title: 'Páginas web',
    tag: 'Astro · Angular · SEO',
    desc: 'Webs a medida que cargan rápido, se ven bien en cualquier pantalla y están preparadas para Google.',
    h1: ['Diseño de', 'páginas web'],
    seoTitle: 'Diseño de páginas web en Sevilla',
    seoDescription: 'Diseño y desarrollo de páginas web en Sevilla: rápidas, sin plantillas y preparadas para Google. Cuéntanos qué necesita tu empresa.',
    lead: 'Webs con diseño propio, rápidas y fáciles de encontrar.',
    intro: 'Tu web es lo primero que mira un cliente antes de llamarte. Tiene que cargar al momento, explicar lo que haces sin rodeos y parecerse a ti, no a una plantilla que ya ha visto.',
    includes: [
      { t: 'Diseño propio', b: 'Partimos de tu marca y de lo que buscan tus clientes, no de una plantilla.' },
      { t: 'Velocidad', b: 'Páginas ligeras que van bien también en un móvil normal con mala cobertura.' },
      { t: 'SEO técnico', b: 'Estructura, títulos, datos para Google y sitemap desde el primer día.' },
      { t: 'Redirecciones', b: 'Si ya tienes web, las direcciones antiguas llevan a las nuevas para no perder visitas.' },
    ],
    yes: [
      'Quieres que la web te traiga consultas, y no solo que exista.',
      'La que tienes va lenta, se ve anticuada o cuesta cambiarla.',
      'Necesitas algo más que páginas: reservas, área de clientes o varios idiomas.',
    ],
    no: [
      'Solo necesitas una presencia mínima y no esperas visitas desde Google: una plantilla te vale.',
      'Vas a vender productos: entonces mira nuestras tiendas online.',
    ],
    steps: [
      { t: 'Objetivo', b: 'Qué tiene que conseguir la web y qué buscan quienes llegan a ella.' },
      { t: 'Diseño', b: 'La ves y la pruebas en el móvil antes de programarla.' },
      { t: 'Desarrollo', b: 'Código ligero, con el SEO y la accesibilidad dentro.' },
      { t: 'Publicación', b: 'La ponemos en marcha y revisamos que Google la lea bien.' },
    ],
    faq: [
      { q: '¿Cuánto cuesta una página web para una empresa?', a: 'Como referencia del mercado, una web corporativa con diseño propio suele estar entre 2.500 € y 6.000 €, y entre 6.000 € y 15.000 € si incluye funciones como reservas o área de clientes. El presupuesto exacto depende de lo que necesites.' },
      { q: '¿Saldré el primero en Google?', a: 'Nadie puede garantizarlo. Lo que sí hacemos es dejar la base técnica bien puesta, que es lo que permite a tus contenidos competir.' },
      { q: '¿Podré cambiar los textos yo?', a: 'Sí, si lo necesitas añadimos un gestor de contenidos. Si casi nunca vas a tocarla, te ahorras esa parte y los cambios los hacemos nosotros.' },
      { q: '¿Trabajáis con WordPress?', a: 'Preferimos tecnologías como Astro o Angular: cargan más rápido y necesitan menos mantenimiento que una web llena de plugins.' },
    ],
    projects: ['daniel-rayo', 'bipsy', 'pera-arcade'],
    posts: ['cuanto-cuesta-una-pagina-web-para-empresa-2026', 'web-con-animaciones-que-va-fluida'],
  },
  {
    slug: 'software-a-medida',
    n: '03',
    title: 'Software a medida',
    tag: 'APIs · Cloud · Paneles',
    desc: 'Herramientas internas, APIs y plataformas que se adaptan a tu forma de trabajar, y no al revés.',
    h1: ['Software', 'a medida'],
    seoTitle: 'Software a medida para empresas en Sevilla',
    seoDescription: 'Desarrollamos software a medida para empresas en Sevilla y toda España: paneles, herramientas internas y APIs que encajan con tu forma de trabajar.',
    lead: 'Herramientas que siguen tu forma de trabajar, y no al revés.',
    intro: 'Si tu equipo lleva hojas de cálculo paralelas al programa que comprasteis, el programa no encaja. Construimos solo la parte que te hace distinto y la conectamos con lo que ya usas.',
    includes: [
      { t: 'Paneles de gestión', b: 'Lo importante de tu negocio en una pantalla, con los permisos de cada persona.' },
      { t: 'Herramientas internas', b: 'Pedidos, turnos, rutas, presupuestos: el proceso que hoy vive en un Excel.' },
      { t: 'APIs e integraciones', b: 'Conectamos tu facturación, tu ERP o tu CRM para no teclear dos veces.' },
      { t: 'Seguridad desde el diseño', b: 'Permisos, cifrado y copias pensados antes de programar, no después.' },
    ],
    yes: [
      'Hacéis algo de una forma distinta a la competencia, y eso os da ventaja.',
      'Las licencias por usuario crecen más rápido que vuestro negocio.',
      'Tenéis varios programas que no se hablan entre ellos.',
    ],
    no: [
      'Es contabilidad, nóminas o correo: ya existe, y comprarlo sale más barato.',
      'El proceso todavía cambia cada semana. Primero hay que ordenarlo.',
    ],
    steps: [
      { t: 'Entender el proceso', b: 'Hablamos con quien lo hace cada día, no solo con dirección.' },
      { t: 'Decidir qué construir', b: 'Separamos lo que conviene comprar de lo que merece hacerse a medida.' },
      { t: 'Desarrollo por partes', b: 'Empezamos por lo más útil y lo ponéis en marcha cuanto antes.' },
      { t: 'Evolución', b: 'Soporte y mejoras a partir del uso real.' },
    ],
    faq: [
      { q: '¿Cuándo compensa un software a medida?', a: 'Cuando el proceso que quieres cubrir es una ventaja tuya y las herramientas genéricas te obligan a cambiarlo. Para lo que hace igual todo el mundo, conviene comprar algo ya hecho.' },
      { q: '¿Cuánto cuesta mantenerlo?', a: 'Como referencia, cuenta cada año entre un 15% y un 20% de lo que costó desarrollarlo. Es mejor tenerlo previsto desde el principio.' },
      { q: '¿Y si dejamos de trabajar juntos?', a: 'El código es tuyo, está en tu repositorio y va documentado, para que otro equipo pueda seguir.' },
      { q: '¿Podéis conectarlo con lo que ya usamos?', a: 'Sí, siempre que el programa lo permita. Es de lo primero que comprobamos en el descubrimiento.' },
    ],
    projects: ['bipsy', 'pera-arcade'],
    posts: ['software-a-medida-o-estandar-como-elegir', 'desarrollo-software-sevilla-como-elegir-proveedor', 'ciberseguridad-secure-by-design-pymes-2026'],
  },
  {
    slug: 'digitalizacion-empresas',
    n: '04',
    title: 'Digitalización',
    tag: 'Procesos · Automatización',
    desc: 'Quitamos el papel y las hojas de cálculo sueltas: conectamos tus herramientas y automatizamos lo repetitivo.',
    h1: ['Digitalización', 'de empresas'],
    seoTitle: 'Digitalización de empresas en Sevilla',
    seoDescription: 'Ayudamos a pymes de Sevilla y toda España a dejar el papel y el Excel: ordenamos procesos, conectamos herramientas y automatizamos lo repetitivo.',
    lead: 'Menos papel, menos Excel suelto y menos copiar y pegar.',
    intro: 'Digitalizar un proceso malo te da un proceso malo más caro. Primero miramos cómo trabajáis y quitamos pasos. Después elegimos las herramientas, y a veces ya las tenéis.',
    includes: [
      { t: 'Revisión de procesos', b: 'Dónde se va el tiempo, qué se hace dos veces y qué se puede quitar.' },
      { t: 'Automatizaciones', b: 'Avisos, informes, facturas y tareas que hoy alguien repite a mano.' },
      { t: 'Programas conectados', b: 'Un dato se escribe una vez y llega a donde hace falta.' },
      { t: 'Acompañar al equipo', b: 'Lo explicamos sin tecnicismos a quienes lo van a usar.' },
    ],
    yes: [
      'La agenda, los pedidos o el stock viven en papel o en la cabeza de alguien.',
      'Copiáis los mismos datos de un programa a otro.',
      'Te cuesta responder a preguntas básicas sobre tu propio negocio.',
    ],
    no: [
      'Sois pocos y el papel os funciona: no hace falta cambiarlo por moda.',
      'Buscas un programa que arregle un proceso que nadie ha ordenado todavía.',
    ],
    steps: [
      { t: 'Cómo trabajáis hoy', b: 'Seguimos un pedido o una cita de principio a fin.' },
      { t: 'Qué cambiar primero', b: 'Elegimos lo que más tiempo ahorra con menos lío.' },
      { t: 'Puesta en marcha', b: 'Configuramos, conectamos o programamos lo que haga falta.' },
      { t: 'Ajustes', b: 'Vemos cómo se usa de verdad y corregimos.' },
    ],
    faq: [
      { q: '¿Por dónde se empieza?', a: 'Por un solo proceso: el que más horas se lleva y más fácil sea de medir. Cuando funciona, seguimos con el siguiente.' },
      { q: '¿Hay que cambiar todos los programas?', a: 'No. Muchas veces basta con conectar bien los que ya tenéis.' },
      { q: '¿Nos afecta la factura electrónica?', a: 'Los cambios en facturación afectan a la mayoría de empresas, con plazos según el caso. Lo mejor es confirmar los tuyos con tu gestoría; nosotros nos ocupamos de la parte técnica.' },
      { q: '¿Trabajáis con negocios pequeños?', a: 'Sí. Bipsy, nuestro propio producto, nació para barberías, peluquerías y centros de estética que gestionaban las citas por teléfono y en papel.' },
    ],
    projects: ['bipsy'],
    posts: ['digitalizar-gestion-citas-barberia-peluqueria', 'facturacion-electronica-obligatoria-pymes-2026'],
  },
  {
    slug: 'tiendas-online',
    n: '05',
    title: 'Tiendas online',
    tag: 'E-commerce · Pagos',
    desc: 'Tiendas con pagos seguros, control de stock y un proceso de compra corto y claro.',
    h1: ['Tiendas', 'online'],
    seoTitle: 'Creación de tiendas online en Sevilla',
    seoDescription: 'Creamos tiendas online en Sevilla: rápidas, con pagos seguros y control de stock. Te ayudamos a elegir entre plataforma y desarrollo a medida.',
    lead: 'Comprar en pocos pasos, y que a ti te cuadre el stock.',
    intro: 'No hace falta programar lo que ya está resuelto. Si tu forma de vender es la habitual, te recomendaremos una plataforma. Si no lo es, construimos a medida justo esa parte.',
    includes: [
      { t: 'Compra sin rodeos', b: 'Pocos pasos, sin obligar a crear una cuenta y pensada primero para el móvil.' },
      { t: 'Pagos seguros', b: 'Pasarelas conocidas: los datos de la tarjeta no pasan por tu servidor.' },
      { t: 'Stock y pedidos', b: 'Conectados con tu almacén, tu tienda física o tu programa de gestión.' },
      { t: 'Fichas para Google', b: 'Productos bien estructurados, con precio y disponibilidad legibles.' },
    ],
    yes: [
      'Vendes con precios por cliente, productos configurables o presupuestos.',
      'Repartes el stock entre tienda, almacén y proveedor.',
      'Tu marca importa y la plantilla se te ha quedado pequeña.',
    ],
    no: [
      'Tienes un catálogo pequeño y prisa: una plataforma estándar te pone a vender en días.',
      'Todavía no sabes si el producto se vende. Pruébalo antes de invertir.',
    ],
    steps: [
      { t: 'Cómo vendes', b: 'Catálogo, envíos, devoluciones y casos raros.' },
      { t: 'Plataforma o a medida', b: 'Elegimos con números, también los de mantenerla.' },
      { t: 'Diseño y desarrollo', b: 'La compra completa, probada en móviles de verdad.' },
      { t: 'Apertura', b: 'Pedidos de prueba, lanzamiento y mejoras con datos de venta.' },
    ],
    faq: [
      { q: '¿Plataforma o tienda a medida?', a: 'Si vendes productos con precio fijo y envío normal, una plataforma. A medida compensa cuando tu operativa es particular. También hay un punto medio: la plataforma como motor y un diseño propio por delante.' },
      { q: '¿Cuánto cuesta una tienda online?', a: 'Como referencia del mercado, una plataforma cerrada parte de unos 30 o 40 € al mes más el diseño, y un desarrollo a medida serio, de unos 15.000 a 20.000 €.' },
      { q: '¿Qué gastos se suelen olvidar?', a: 'Las fotos y los textos de producto, la comisión de la pasarela de pago, los envíos y las devoluciones, y cumplir con la parte legal.' },
      { q: '¿Podéis pasar mi tienda actual a otra?', a: 'Lo estudiamos contigo: productos, clientes, pedidos y redirecciones, para no perder lo que ya tienes en Google.' },
    ],
    projects: [],
    posts: ['tienda-online-a-medida-o-plataforma', 'cuanto-cuesta-una-pagina-web-para-empresa-2026'],
  },
  {
    slug: 'integracion-ia',
    n: '06',
    title: 'Inteligencia artificial',
    tag: 'LLMs · Agentes · RAG',
    desc: 'IA donde de verdad ahorra tiempo: asistentes que conocen tu negocio y agentes que hacen tareas por ti.',
    h1: ['Inteligencia artificial', 'para empresas'],
    seoTitle: 'Inteligencia artificial para empresas y pymes',
    seoDescription: 'Integramos IA en empresas donde ahorra horas de verdad: leer documentos, responder dudas con tu información y automatizar tareas repetitivas.',
    lead: 'IA donde ahorra horas, y un «no» sincero donde no las ahorra.',
    intro: 'La pregunta no es dónde meter IA, sino qué tarea repetitiva os come horas leyendo o escribiendo texto. Ahí es donde funciona bien hoy, y donde el ahorro se puede medir.',
    includes: [
      { t: 'Leer documentos', b: 'Facturas, albaranes o contratos: la IA propone los datos y una persona confirma lo dudoso.' },
      { t: 'Asistente interno', b: 'Responde con vuestros manuales y procedimientos, y dice de dónde lo ha sacado.' },
      { t: 'Atención al cliente', b: 'Resuelve las preguntas de siempre y pasa el resto a una persona sin dar vueltas.' },
      { t: 'Clasificar y repartir', b: 'Correos, incidencias y pedidos, cada uno a quien le toca.' },
    ],
    yes: [
      'Alguien dedica horas a leer papeles y teclear datos.',
      'Tu equipo pregunta lo mismo una y otra vez.',
      'Puedes medir cuánto tiempo se va hoy en esa tarea.',
    ],
    no: [
      'Quieres un chatbot en la web porque lo tienen los demás.',
      'El proceso siempre es igual: una automatización normal es más barata y más fiable.',
    ],
    steps: [
      { t: 'Una sola tarea', b: 'La más repetitiva, y medimos lo que cuesta hoy.' },
      { t: 'Prueba pequeña', b: 'Unas semanas con datos y personas reales.' },
      { t: 'Comparar', b: 'Si no ahorra, paramos ahí y pruebas otro caso.' },
      { t: 'Integrar', b: 'Lo conectamos con vuestros programas, con límites de gasto y supervisión.' },
    ],
    faq: [
      { q: '¿Cuánto cuesta integrar IA en una pyme?', a: 'Hay dos partes: el desarrollo, desde unos pocos miles de euros si la tarea está acotada, y el consumo, que para el volumen de una pyme suele ser de decenas de euros al mes.' },
      { q: '¿Qué pasa con nuestros datos?', a: 'Antes de empezar miramos dónde se procesan, si se usan para entrenar modelos y qué exige la protección de datos en tu caso.' },
      { q: '¿Y si la IA se equivoca?', a: 'Pasará alguna vez, y lo diseñamos contando con ello: una persona revisa lo dudoso y las respuestas citan su fuente.' },
      { q: '¿Se puede añadir a un programa que ya tenemos?', a: 'Sí, tanto en apps nuevas como en las que ya tienes, siempre que permitan conectarse.' },
    ],
    projects: [],
    posts: ['integrar-ia-en-una-pyme-por-donde-empezar', 'ingenieria-agentic-desarrollo-software-2026'],
  },
];
