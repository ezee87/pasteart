// ============================================================================
// PASTEART BAKERY · Retiro, Madrid
// De dónde sale cada dato:
//   - Ficha de Google Maps (12/12/2026): dirección, horario, nota y reseñas.
//   - Instagram @_pasteart: destacada «cómo pedir» (bizcochos, rellenos, tamaños,
//     datos del pedido), publicaciones (antelación, reserva, entrega, tres leches,
//     pan de jamón) y enlace de WhatsApp.
// Lo marcado con CONFIRMAR hay que verificarlo con la dueña (Yolenny) antes de entregar.
// Las rutas img/… ya están decididas (ver prompts/pasteart.md).
// ============================================================================

window.NEGOCIO = {
  nombre: "PasteArt",
  nombreCorto: "PasteArt",
  firma: "Bakery",
  rubro: "Tartas artísticas por encargo",
  ciudad: "Retiro, Madrid",
  lugar: "Tartas artísticas de autor · Retiro, Madrid",
  lema: "Tartas de autor para bodas y celebraciones, hechas en nuestro obrador del Retiro.",

  seo: {
    titulo: "PasteArt Bakery | Tartas personalizadas y de boda en Madrid",
    descripcion: "Tartas de autor para bodas y celebraciones, tres leches y pan de jamón en el Retiro, Madrid. Arma tu pedido y envíalo por WhatsApp."
  },

  contacto: {
    whatsapp: "+34 643 97 76 82",
    telefono: "+34 643 97 76 82",
    mensajeWhatsapp: "¡Hola PasteArt! Quería preguntaros por una tarta.",
    instagram: "_pasteart",
    email: "",
    direccion: "Calle de Fernán González, 68, bajo · Retiro, 28009 Madrid",
    mapa: "PasteArt, Calle de Fernán González 68, Madrid",
    enlaceMapa: "https://www.google.com/maps/place/?q=place_id:ChIJjf0kagApQg0RrRuirPuVmpE",
    titulo: "Ven al\nobrador",
    intro: "Recoge tu pedido o pásate por la vitrina.\nPara encargar, lo más rápido es WhatsApp.",
    foto: "img/yolenny.webp",
    fotoAlt: "Yolenny modelando flores de azúcar en el obrador de PasteArt",
    fotoPie: ""
  },

  logo: "img/logo.png",                 // su logo, con el rosa original y fondo transparente

  valoracion: { nota: 5.0, cantidad: 244 },    // Google Maps, 12/12/2026

  // ---------- Identidad visual (rosa de su logo, frambuesa de sus publicaciones) ----------
  tema: {
    portada: "#FFFFFF",      // portada y galería en blanco: luminoso, como un taller
    fondo: "#FBEEEE",        // rubor (el goteo blanco de la portada cae sobre él como fondant)
    tono: "#FFF9F7",         // porcelana
    superficie: "#FFFFFF",
    tinta: "#3A1D26",
    suave: "#76575F",
    primario: "#C81F52",
    sobrePrimario: "#FFFFFF",
    acento: "#EF9DAB",       // rosa exacto del logo
    sobreAcento: "#3A1D26",
    dorado: "#B8914F",
    oscuro: "#3A1D26",
    sobreOscuro: "#FFF3F4",
    radio: "18px"
  },
  tipografias: {
    // Las mismas que Sweets & Cakes (Lianna), a pedido
    titulos: { familia: "Fraunces", google: "Fraunces:ital,opsz,wght,SOFT@0,9..144,300..700,0..100;1,9..144,300..700,0..100", peso: 520, espaciado: "-0.025em", variacion: "\"SOFT\" 100" },
    texto:   { familia: "Figtree", google: "Figtree:wght@400..700" },
    acento:  { familia: "Satisfy", google: "Satisfy", respaldo: "cursive" }
  },

  // ---------- 1. Portada ----------
  portada: {
    titulo: "Arte\nconvertido\n*en dulce*",
    subtitulo: "Tartas de autor para bodas y celebraciones en el Retiro, Madrid.",
    boton: "Encarga tu tarta",
    foto: "img/p-boda.webp",
    fotoAlt: "Tarta de boda de cuatro pisos con rosas y frutos rojos",
    video: "img/v-boda.mp4",
    videoDesde: 0,
    videoHasta: 5,
    pegatinas: [
      { src: "img/boda-petalos.webp", alt: "Tarta blanca con una gran flor de pétalos ribeteados en granate" },
      { src: "img/roja-35.webp", alt: "Tarta roja de estilo vintage con lazos negros y el número 35" }
    ],
    sello: "Tartas de autor · Retiro, Madrid · "
  },

  // ---------- 2. Especialidades ----------
  especialidades: {
    titulo: "Lo que sale\ndel obrador",
    intro: "Ideas para empezar.\nToca la flecha y tu pedido arranca con esa opción.",
    items: [
      { nombre: "Tartas de boda", frase: "Varios pisos, flores y un diseño pensado con vosotros.", foto: "img/boda-flores-frutas.webp", alt: "Tarta de boda de varios pisos con rosas y frutos rojos", elige: { producto: "boda" } },
      { nombre: "Personalizadas", frase: "Figuras de azúcar, nombres y temáticas para cumpleaños y celebraciones.", foto: "img/amaya.webp", alt: "Tarta rosa con una conejita de azúcar para el primer año de Amaya", elige: { producto: "personalizada" } },
      { nombre: "Estilo vintage", frase: "Manga, lazos y cerezas, en el color que quieras.", foto: "img/corazon-21.webp", alt: "Tarta rosa de corazón con lazos negros y el número 21", elige: { producto: "personalizada" } },
      { nombre: "Pan de jamón", frase: "La receta venezolana de temporada: 1.100 g y 37 cm.", foto: "img/pan-de-jamon.webp", alt: "Panes de jamón recién horneados", elige: { producto: "pan" } }
    ]
  },

  // ---------- 3. La tarta por dentro ----------
  porDentro: {
    titulo: "Bonita por fuera,\nrica por dentro",
    intro: "Cuatro capas, y en todas decides tú.",
    capas: [
      { nombre: "Bizcocho", texto: "Vainilla, chocolate, red velvet, zanahoria o marmoleado.", color: "#D9A866" },
      { nombre: "Relleno", texto: "Hasta dos: queso crema, dulce de leche y queso, Nutella, Kinder Bueno, caramelo salado o cítricos.", color: "#8A5433" },
      { nombre: "Cobertura", texto: "El acabado que pida tu diseño, liso o trabajado a manga.", color: "#FBEFE4" },
      { nombre: "Decoración", texto: "Flores, figuras, nombres y detalles hechos a mano.", color: "#EF9DAB" }
    ],
    boton: "Ahora, ármala tú"
  },

  // ---------- 4. Arma tu pedido ----------
  armador: {
    titulo: "Arma tu\npedido",
    intro: "Elige paso a paso.\nAl final se abre WhatsApp con el pedido ya escrito: solo tienes que enviarlo.",
    antelacionDias: null,               // recomiendan 15 días, pero valoran encargos con menos: no se bloquea el calendario
    fechasCerradas: [],
    textos: {
      sinPrecio: "Te enviamos la propuesta y el precio por WhatsApp",
      aviso: "La fecha se reserva con el 50 % por enlace de pago y el resto se abona en la entrega. Si tienes una imagen de referencia, mándala en el mismo chat.",
      saludo: "¡Hola PasteArt! Quiero hacer un encargo:"
    },
    pasos: [
      {
        id: "producto", etiqueta: "Producto", titulo: "¿Qué te preparamos?", tipo: "unica", obligatorio: true,
        opciones: [
          { id: "personalizada", nombre: "Tarta personalizada", corto: "tarta personalizada", detalle: "Cumpleaños y celebraciones." },
          { id: "boda", nombre: "Tarta de boda", corto: "tarta de boda", detalle: "Diseñada para vuestro día." },
          { id: "tresleches", nombre: "Tarta tres leches", corto: "tarta tres leches", detalle: "De 6 o 10 porciones.", saltar: ["bizcocho", "relleno", "idea"] },
          { id: "pan", nombre: "Pan de jamón", corto: "pan de jamón", detalle: "1.100 g · 37 cm, en temporada.", saltar: ["bizcocho", "relleno", "idea"] }
        ]
      },
      {
        id: "tamano", etiqueta: "Tamaño", titulo: "¿Para cuántos?", tipo: "unica", obligatorio: true,
        ayuda: "El precio depende del tamaño, el diseño y los acabados.",
        opciones: [
          { id: "mini", nombre: "Mini, 2 a 4 porciones", corto: "mini (2-4 porciones)", detalle: "Personal, 10 cm de diámetro.", solo: ["personalizada"] },
          { id: "p8", nombre: "6 a 8 porciones", corto: "6-8 porciones", solo: ["personalizada"] },
          { id: "p15", nombre: "12 a 15 porciones", corto: "12-15 porciones", solo: ["personalizada", "boda"] },
          { id: "p24", nombre: "18 a 24 porciones", corto: "18-24 porciones", solo: ["personalizada", "boda"] },
          { id: "mas", nombre: "Más porciones o varios pisos", corto: "más porciones o varios pisos", detalle: "Se presupuesta según cantidad y diseño.", solo: ["personalizada", "boda"] },
          { id: "tl6", nombre: "6 porciones", corto: "6 porciones", solo: ["tresleches"] },
          { id: "tl10", nombre: "10 porciones", corto: "10 porciones", solo: ["tresleches"] },
          { id: "pan1", nombre: "1 pan", corto: "1 pan", solo: ["pan"] },
          { id: "pan2", nombre: "2 panes", corto: "2 panes", solo: ["pan"] },
          { id: "pan3", nombre: "3 o más", corto: "3 panes o más", solo: ["pan"] }
        ]
      },
      {
        id: "bizcocho", etiqueta: "Bizcocho", titulo: "Elige tu base", tipo: "unica", obligatorio: true, capa: "bizcocho",
        opciones: [
          { id: "vainilla", nombre: "Vainilla", corto: "vainilla", color: "#F1D9A6" },
          { id: "chocolate", nombre: "Chocolate", corto: "chocolate", color: "#6B3F2A" },
          { id: "redvelvet", nombre: "Red velvet", corto: "red velvet", color: "#A52A3A" },
          { id: "zanahoria", nombre: "Zanahoria", corto: "zanahoria", color: "#D98B45" },
          { id: "marmoleado", nombre: "Marmoleado", corto: "marmoleado", color: "#B98A62" }
        ]
      },
      {
        id: "relleno", etiqueta: "Relleno", titulo: "Hasta dos rellenos", tipo: "multiple", max: 2, obligatorio: true, capa: "relleno",
        opciones: [
          { id: "queso", nombre: "Frosting de queso crema", corto: "queso crema", color: "#FBF1DC" },
          { id: "dulcequeso", nombre: "Fusión de dulce de leche y queso", corto: "dulce de leche y queso", color: "#D8A25E" },
          { id: "nutella", nombre: "Boom Nutella", corto: "Boom Nutella", color: "#5C3321" },
          { id: "kinder", nombre: "Kinder Bueno", corto: "Kinder Bueno", color: "#C99B6B" },
          { id: "caramelo", nombre: "Mousse de caramelo salado", corto: "mousse de caramelo salado", color: "#C47F35" },
          { id: "citricos", nombre: "Frosting de cítricos", corto: "frosting de cítricos", color: "#F6D66A" }
        ]
      },
      {
        id: "idea", etiqueta: "Tu idea", titulo: "¿Cómo la imaginas?", tipo: "texto", obligatorio: true, max: 500,
        ayuda: "Tipo de evento, estilo, colores, nombre y edad. Las referencias sirven de inspiración: no copiamos diseños de forma exacta.",
        placeholder: "Por ejemplo: boda en septiembre, blanca, con flores naturales"
      },
      {
        id: "alergias", etiqueta: "Alergias", titulo: "¿Alguna alergia o algo que debamos saber?", tipo: "texto", max: 300,
        placeholder: "Por ejemplo: alergia a los frutos secos"
      },
      {
        id: "fecha", etiqueta: "Fecha", titulo: "¿Para qué día?", tipo: "fecha", obligatorio: true,
        nota: "Recomendamos pedir con 15 días de antelación. Si tienes menos, escríbenos y vemos la disponibilidad."
      },
      {
        id: "entrega", etiqueta: "Entrega", titulo: "Entrega y tus datos", tipo: "unica", obligatorio: true, porDefecto: "recogida",
        opciones: [
          { id: "recogida", nombre: "Recogida en el obrador", corto: "recogida", detalle: "Calle de Fernán González, 68 · Retiro" },
          { id: "envio", nombre: "Entrega en fin de semana", corto: "entrega en fin de semana", detalle: "Con presupuesto aparte." }
        ],
        campos: [
          { id: "nombre", etiqueta: "Tu nombre", placeholder: "Nombre y apellido", obligatorio: true, autocompletar: "name", max: 60 },
          { id: "lugar", etiqueta: "Lugar de celebración", placeholder: "Si es una boda o necesitas entrega", max: 120 },
          { id: "invitados", etiqueta: "Invitados", placeholder: "Número aproximado", max: 20 }
        ]
      }
    ],
    mensaje: {
      lineas: [
        { etiqueta: "Producto", de: ["producto"] },
        { etiqueta: "Tamaño", de: ["tamano"] },
        { etiqueta: "Bizcocho", de: ["bizcocho"] },
        { etiqueta: "Relleno", de: ["relleno"] },
        { etiqueta: "Mi idea", de: ["idea"] },
        { etiqueta: "Alergias o notas", de: ["alergias"], vacio: "ninguna" },
        { etiqueta: "Fecha", de: ["fecha", "entrega"] },
        { etiqueta: "Lugar", de: ["entrega.lugar"] },
        { etiqueta: "Invitados", de: ["entrega.invitados"] },
        { etiqueta: "Nombre", de: ["entrega.nombre"] }
      ]
    }
  },

  // ---------- 5. Galería ----------
  // `desde`–`hasta` (segundos): portada y rejilla reproducen solo ese tramo; el visor, el vídeo entero desde 0.
  galeria: {
    titulo: "Galería\ndel obrador",
    intro: "Lo terminado y cómo se hace.\nToca para verlo en grande.",
    visibles: 9,
    botonMas: "Ver más",
    items: [
      { src: "img/boda-petalos.webp", alt: "Tarta blanca con una gran flor de pétalos ribeteados en granate" },
      { video: "img/v-corazon.mp4", poster: "img/p-corazon.webp", desde: 0, hasta: 19, alt: "Tarta de corazón rosa con lazos negros" },
      { video: "img/v-coronas.mp4", poster: "img/p-coronas.webp", desde: 0, hasta: 9, alt: "Tarta vintage marfil con coronas doradas" },
      { video: "img/v-orquideas.mp4", poster: "img/p-orquideas.webp", desde: 22, hasta: 30, alt: "Colocando orquídeas de azúcar en una tarta de tres pisos" },
      { src: "img/amaya.webp", alt: "Tarta rosa con una conejita de azúcar para Amaya" },
      { video: "img/v-vintage.mp4", poster: "img/p-vintage.webp", desde: 108, hasta: 126, alt: "Tarta de corazón rosa fuerte con cerezas" },
      { src: "img/boda-flores-frutas.webp", alt: "Tarta de boda con rosas y frutos rojos" },
      { video: "img/v-rosa.mp4", poster: "img/p-rosa.webp", desde: 17, hasta: 28, alt: "Decorando una tarta rosa con piedras de caramelo" },
      { src: "img/hello-40.webp", alt: "Tarta de corazón mitad negra y mitad rosa: «RIP Thirties, Hello 40»" },
      { video: "img/v-navidad.mp4", poster: "img/p-navidad.webp", desde: 6, hasta: 11, alt: "Tarta navideña con un elfo, para Abril" },
      { video: "img/v-roja.mp4", poster: "img/p-roja.webp", desde: 0, hasta: 9, alt: "Tarta roja vintage con lazos negros" },
      { video: "img/v-conejo.mp4", poster: "img/p-conejo.webp", desde: 0, hasta: 5, alt: "Tarta de la conejita para el primer año de Amaya" },
      { video: "img/v-pan-relleno.mp4", poster: "img/p-pan-relleno.webp", desde: 0, hasta: 12, alt: "El relleno del pan de jamón al corte" }
    ]
  },

  // ---------- 6. Cómo encargar ----------
  comoEncargar: {
    titulo: "Cómo\nencargar",
    intro: "De tu idea a la mesa, en cuatro pasos.",
    pasos: [
      { titulo: "Cuéntanos", texto: "Fecha, tipo de evento, número de personas y una imagen de referencia.", foto: "img/yolenny.webp", alt: "Yolenny modelando en el obrador" },
      { titulo: "Elige el sabor", texto: "El bizcocho y hasta dos rellenos de nuestra carta.", foto: "img/p-rosa.webp", alt: "Decorando a mano una tarta rosa" },
      { titulo: "Reserva tu fecha", texto: "Con el 50 % mediante enlace de pago. El resto, el día de la entrega.", foto: "img/boda-petalos.webp", alt: "Tarta blanca de pétalos" },
      { titulo: "Recoge", texto: "En el obrador, o pide entrega de fin de semana con presupuesto aparte.", foto: "img/roja-35.webp", alt: "Tarta roja lista para entregar" }
    ],
    boton: "Empieza tu pedido"
  },

  // ---------- 7. Opiniones ----------
  // `capturas`: tarjetas que comparte PasteArt (foto de la tarta + reseña). `items`: otras reseñas de Google,
  // textuales y recortadas con «…». No reescribir ni repetir las de las tarjetas.
  resenas: {
    titulo: "Lo que dicen\nquienes\nlas probaron",
    intro: "Cada tarta, con las palabras de quien la encargó.",
    itemsTitulo: "Y en Google",
    itemsIntro: "Algunas reseñas, tal cual las escribieron.",
    capturas: [
      { src: "img/opinion-1.webp", alt: "Reseña de Virginia junto a su tarta de boda de varios pisos con frutos rojos" },
      { src: "img/opinion-6.webp", alt: "Reseña de Nidya sobre su tarta de boda, junto a la tarta blanca de pétalos" },
      { src: "img/opinion-2.webp", alt: "Reseña de Estefania junto a su tarta de boda de dos pisos con flores naranjas" },
      { src: "img/opinion-4.webp", alt: "Reseña de Andrea junto a su tarta de boda con un castillo" },
      { src: "img/opinion-3.webp", alt: "Reseña de Jessica junto a su tarta de dos pisos con flores blancas" },
      { src: "img/opinion-5.webp", alt: "Reseña de Claudia junto a su tarta de chocolate y cupcakes con frutos rojos" }
    ],
    items: [
      { autor: "Marta Aguado", texto: "Fuimos a su tienda a hacer una degustación y nos preparó diferentes sabores… Y no solo era bonita: estaba riquísima. De verdad, una de las mejores tartas que hemos probado." },
      { autor: "Corina Ficano", texto: "Les encargamos la tarta para un baby shower con temática marina y el resultado superó nuestras expectativas. Captaron a la perfección el diseño y los colores que teníamos en mente." },
      { autor: "Elsa Flores Téllez", texto: "La atención fue increíble, la comunicación es muy cercana y rápida. La tarta quedó exactamente como le había pedido y cuidó cada detalle." },
      { autor: "Catherine Chiquito", texto: "La tarta fue exactamente como la quería. El nivel de cuidado en los detalles se nota un montón. Luego además, la tarta estaba buenísima." }
    ]
  },

  // ---------- 8. Preguntas ----------
  preguntas: {
    titulo: "Preguntas\nantes de encargar",
    intro: "¿Te queda otra duda?\nEscríbenos por WhatsApp.",
    items: [
      { pregunta: "¿Con cuánta antelación tengo que pedir?", respuesta: "Recomendamos 15 días. Podemos valorar pedidos con menos tiempo según disponibilidad." },
      { pregunta: "¿Cuánto cuesta una tarta?", respuesta: "Depende del tamaño, el diseño y los acabados. Te enviamos la propuesta con el precio por WhatsApp." },
      { pregunta: "¿Cómo reservo la fecha?", respuesta: "Con el 50 % mediante enlace de pago. El otro 50 % se abona el día de la entrega." },
      { pregunta: "¿Podéis copiar una foto?", respuesta: "Las referencias sirven de inspiración. No hacemos copias exactas y puede haber pequeñas variaciones." },
      { pregunta: "¿Hacéis entregas?", respuesta: "La recogida es en el obrador. La entrega de fin de semana se presupuesta aparte." },
      { pregunta: "¿Qué más hay en la vitrina?", respuesta: "Tres leches en porciones individuales, quesillo, tartaletas, milhojas y profiteroles. Pregunta por WhatsApp qué hay disponible." }
    ]
  },

  // ---------- Horario ----------
  horario: [
    { texto: "Lunes a sábado", horas: "11:00 – 20:30", dias: [1, 2, 3, 4, 5, 6], tramos: [["11:00", "20:30"]] },
    { texto: "Domingo", horas: "Cerrado", dias: [0], tramos: [] }
  ],

  // ---------- 10. Cierre y pie ----------
  cierre: {
    titulo: "¿Qué vas a\ncelebrar?",
    texto: "Cuéntanoslo.\nNosotros lo convertimos en tarta.",
    boton: "Encarga tu tarta",
    botonWhatsapp: "Pregúntanos por WhatsApp"
  },
  cinta: ["Tartas de boda", "Personalizadas", "Vintage", "Tres leches", "Pan de jamón", "Retiro, Madrid"],

  credito: { texto: "", url: "" }
};
