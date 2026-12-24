import type { PortfolioPost } from "@/types/portfolio";

const IG_PROFILE = "https://www.instagram.com/dannhourglass/";

export const MOCK_INSTAGRAM_POSTS: PortfolioPost[] = [
  {
    id: "mock-01",
    mediaType: "IMAGE",
    mediaUrl: "/mock/piece-01.svg",
    permalink: IG_PROFILE,
    caption:
      "Rama botánica en trazo fine line sobre antebrazo. Diseño personalizado creado en sesión única en Tapachula. #fineline #botanico #tapachula #tattoo",
    timestamp: "2026-12-14T18:30:00.000Z",
    hashtags: ["job", "fineline", "botanico", "tapachula", "tattoo"],
  },
  {
    id: "mock-02",
    mediaType: "CAROUSEL_ALBUM",
    mediaUrl: "/mock/piece-02.svg",
    permalink: IG_PROFILE,
    caption:
      "Reloj de arena en blackwork y puntillismo de arrastre. Desliza para ver el detalle de línea y su proceso de cicatrización. #blackwork #hourglass #fineline #tapachula",
    timestamp: "2026-12-11T17:15:00.000Z",
    hashtags: ["blackwork", "hourglass", "fineline", "tapachula"],
    children: [
      { id: "mock-02-1", mediaType: "IMAGE", mediaUrl: "/mock/piece-02.svg" },
      { id: "mock-02-2", mediaType: "IMAGE", mediaUrl: "/mock/piece-02-b.svg" },
      { id: "mock-02-3", mediaType: "IMAGE", mediaUrl: "/mock/piece-02-c.svg" },
    ],
  },
  {
    id: "mock-03",
    mediaType: "IMAGE",
    mediaUrl: "/mock/piece-03.svg",
    permalink: IG_PROFILE,
    caption:
      "Fases lunares alineadas en espalda alta. Contraste limpio y sombreado delicado. Agenda abierta por WhatsApp. #fineline #lunar #minimalisttattoo",
    timestamp: "2026-12-08T20:00:00.000Z",
    hashtags: ["fineline", "lunar", "minimalisttattoo"],
  },
  {
    id: "mock-04",
    mediaType: "IMAGE",
    mediaUrl: "/mock/piece-04.svg",
    permalink: IG_PROFILE,
    caption:
      "Polilla nocturna con simetría ornamental en blackwork ligero. Gracias por la confianza para tu primer tatuaje. #blackwork #moth #tattooart",
    timestamp: "2026-12-05T19:45:00.000Z",
    hashtags: ["blackwork", "moth", "tattooart"],
  },
  {
    id: "mock-05",
    mediaType: "IMAGE",
    mediaUrl: "/mock/piece-05.svg",
    permalink: IG_PROFILE,
    caption:
      "Serpiente estilizada siguiendo el flujo natural del brazo. Trazo continuo y sombreado sutil. #fineline #serpent #tapachula",
    timestamp: "2026-12-02T16:20:00.000Z",
    hashtags: ["fineline", "serpent", "tapachula"],
  },
  {
    id: "mock-06",
    mediaType: "CAROUSEL_ALBUM",
    mediaUrl: "/mock/piece-06.svg",
    permalink: IG_PROFILE,
    caption:
      "Daga y flor en composición vertical. Incluye vista del stencil previo a sesión. #blackwork #dagger #botanico",
    timestamp: "2026-11-28T18:10:00.000Z",
    hashtags: ["blackwork", "dagger", "botanico"],
    children: [
      { id: "mock-06-1", mediaType: "IMAGE", mediaUrl: "/mock/piece-06.svg" },
      { id: "mock-06-2", mediaType: "IMAGE", mediaUrl: "/mock/piece-06-b.svg" },
    ],
  },
  {
    id: "mock-07",
    mediaType: "IMAGE",
    mediaUrl: "/mock/piece-07.svg",
    permalink: IG_PROFILE,
    caption:
      "Geometría solar de líneas precisas en hombro. Ideal para piezas medianas con gran definición. #geometria #fineline #blackwork",
    timestamp: "2026-11-24T21:05:00.000Z",
    hashtags: ["geometria", "fineline", "blackwork"],
  },
  {
    id: "mock-08",
    mediaType: "VIDEO",
    mediaUrl: "/mock/piece-08.svg",
    thumbnailUrl: "/mock/piece-08.svg",
    permalink: IG_PROFILE,
    caption:
      "Reel del proceso en estudio: preparación de aguja fine line, stencil y resultado final con luz natural. #reel #procesotattoo #tapachula",
    timestamp: "2026-11-20T19:00:00.000Z",
    hashtags: ["reel", "procesotattoo", "tapachula"],
  },
  {
    id: "mock-09",
    mediaType: "IMAGE",
    mediaUrl: "/mock/piece-09.svg",
    permalink: IG_PROFILE,
    caption:
      "Lirio silvestre en línea fina sobre clavícula. Pieza orgánica diseñada a medida. #botanico #fineline #floral",
    timestamp: "2026-11-16T17:40:00.000Z",
    hashtags: ["botanico", "fineline", "floral"],
  },
  {
    id: "mock-10",
    mediaType: "CAROUSEL_ALBUM",
    mediaUrl: "/mock/piece-10.svg",
    permalink: IG_PROFILE,
    caption:
      "Detalle de microrealismo en blanco y negro. Desliza para ver el acercamiento de texturas y sombras. #microrealismo #blackwork #detalles",
    timestamp: "2026-11-12T18:55:00.000Z",
    hashtags: ["microrealismo", "blackwork", "detalles"],
    children: [
      { id: "mock-10-1", mediaType: "IMAGE", mediaUrl: "/mock/piece-10.svg" },
      { id: "mock-10-2", mediaType: "IMAGE", mediaUrl: "/mock/piece-10-b.svg" },
    ],
  },
  {
    id: "mock-11",
    mediaType: "IMAGE",
    mediaUrl: "/mock/piece-11.svg",
    permalink: IG_PROFILE,
    caption:
      "Constelación minimalista con estrellas finas en muñeca interna. Cotizaciones abiertas por WhatsApp. #fineline #constelacion #minimal",
    timestamp: "2026-11-08T16:10:00.000Z",
    hashtags: ["fineline", "constelacion", "minimal"],
  },
  {
    id: "mock-12",
    mediaType: "IMAGE",
    mediaUrl: "/mock/piece-12.svg",
    permalink: IG_PROFILE,
    caption:
      "Composición ornamental vertical sobre columna. Geometría simétrica en negro sólido y líneas delgadas. #ornamental #blackwork #spine",
    timestamp: "2026-11-03T20:25:00.000Z",
    hashtags: ["ornamental", "blackwork", "spine"],
  },
  {
    id: "mock-13",
    mediaType: "IMAGE",
    mediaUrl: "/mock/piece-13.svg",
    permalink: IG_PROFILE,
    caption:
      "Golondrina en estilo contemporáneo de trazo fino. Movimiento ligero sobre costado. #fineline #swallow #tattoo",
    timestamp: "2026-10-29T18:00:00.000Z",
    hashtags: ["fineline", "swallow", "tattoo"],
  },
  {
    id: "mock-14",
    mediaType: "VIDEO",
    mediaUrl: "/mock/piece-14.svg",
    thumbnailUrl: "/mock/piece-14.svg",
    permalink: IG_PROFILE,
    caption:
      "Acercamiento en video al trabajo de línea fina recién terminado. Recuerda que toda sesión es solo con cita previa. #reel #fineline #dannhourglass",
    timestamp: "2026-10-24T19:30:00.000Z",
    hashtags: ["reel", "fineline", "dannhourglass"],
  },
  {
    id: "mock-15",
    mediaType: "IMAGE",
    mediaUrl: "/mock/piece-15.svg",
    permalink: IG_PROFILE,
    caption:
      "Arco arquitectónico minimalista con detalles celestiales en bíceps interno. #geometria #blackwork #fineline",
    timestamp: "2026-10-19T17:15:00.000Z",
    hashtags: ["geometria", "blackwork", "fineline"],
  },
  {
    id: "mock-16",
    mediaType: "IMAGE",
    mediaUrl: "/mock/piece-16.svg",
    permalink: IG_PROFILE,
    caption:
      "Caligrafía personalizada de trazo fluido. Cada palabra se adapta a la anatomía de la zona elegida. #lettering #fineline #tapachula",
    timestamp: "2026-10-14T16:45:00.000Z",
    hashtags: ["lettering", "fineline", "tapachula"],
  },
];
