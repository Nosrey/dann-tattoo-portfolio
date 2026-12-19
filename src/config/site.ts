import type { QuoteFormData, SiteConfig } from "@/types/portfolio";

/**
 * Configuración centralizada del portafolio de Daniela Diaz (@dannhourglass).
 * Los campos marcados con [Pendiente] corresponden a insumos por confirmar con la artista
 * y pueden actualizarse aquí sin modificar ningún componente de la interfaz.
 */
export const siteConfig: SiteConfig = {
  artist: {
    name: "Dann Hourglass",
    brandName: "Dann Hourglass",
    handle: "@dannhourglass",
    instagramUrl: "https://www.instagram.com/dannhourglass/",
    // [Pendiente] Ruta local (ej. "/images/logo.svg") cuando la artista entregue el logotipo
    logoUrl: null,
    // Fotografía principal de portada (ubicada en public/images/)
    heroImageUrl: "/images/main_bg_phone.jpg",
    heroImageAlt: "Dann Hourglass, tatuadora en Tapachula, Chiapas",
    // [Pendiente] Confirmar especialidad exacta y frase de cabecera
    specialty: "Tattoo Artist · Fine Line & Blackwork",
    tagline:
      "Tatuajes de diseño personalizado con trazo limpio y composición pensada para perdurar en tu piel.",
    styles: ["Fine Line", "Blackwork", "Botánico", "Microrealismo"],
    city: "Tapachula",
    state: "Chiapas",
    fullLocation: "Tapachula, Chiapas",
    // [Pendiente] Agregar dirección exacta o zona aproximada cuando se confirme
    exactAddress: null,
    // [Pendiente] Agregar días y horarios de atención
    hours: null,
    // [Pendiente] URL de embed de Google Maps (exacto o por zona)
    mapEmbedUrl: null,
  },
  contact: {
    phoneDisplay: "+52 1 962 114 2182",
    whatsappDigits: "5219621142182",
    defaultWhatsappMessage:
      "Hola, vi tu portafolio web de Dann Hourglass y me gustaría cotizar un tatuaje.",
    email: "diazcdaniela.96@gmail.com",
    // [Pendiente] Agregar TikTok, Facebook u otros canales si aplica
    extraSocials: [],
  },
  navigation: [
    { label: "Galería", href: "#galeria" },
    { label: "Cotizar", href: "#cotizar" },
    { label: "Contacto", href: "#contacto" },
  ],
  notices: ["Solo con cita previa", "Exclusivo mayores de 18 años"],
  gallery: {
    initialVisibleCount: 12,
    loadMoreStep: 12,
    // Sincronización en caché cada 3 horas (rango recomendado en alcance: 1 a 6 h)
    revalidateSeconds: 10800,
    // [Pendiente] Definir si se filtrará por un #hashtag técnico (ej. "portfolio") o null para feed completo
    filterHashtag: null,
    includeReels: true,
    includeCarousels: true,
  },
  features: {
    // Confirmado: omitir sección "Sobre el artista" para mantener el sitio directo
    showAbout: false,
    // Confirmado: incluir mini-formulario que arma el mensaje estructurado de WhatsApp
    showQuoteForm: true,
    // Se activará automáticamente cuando exactAddress o mapEmbedUrl estén cargados
    showMap: false,
  },
  seo: {
    title: "Dann Hourglass | Portafolio de Tatuajes en Tapachula, Chiapas",
    description:
      "Portafolio oficial de Dann Hourglass (@dannhourglass), tatuadora en Tapachula, Chiapas. Explora trabajos recientes sincronizados desde Instagram y solicita tu cotización por WhatsApp.",
    locale: "es_MX",
  },
};

export function buildWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(
    message?.trim() || siteConfig.contact.defaultWhatsappMessage
  );
  return `https://wa.me/${siteConfig.contact.whatsappDigits}?text=${text}`;
}

export function buildQuoteWhatsAppMessage(data: QuoteFormData): string {
  const lines = [
    `Hola, soy ${data.name.trim()}. Vi tu portafolio web de Dann Hourglass y me gustaría cotizar un tatuaje:`,
    "",
    `• Idea / referencia: ${data.idea.trim()}`,
    `• Zona del cuerpo: ${data.placement.trim()}`,
    `• Tamaño aproximado: ${data.sizeCm.trim()}`,
  ];

  if (data.style?.trim()) {
    lines.push(`• Estilo: ${data.style.trim()}`);
  }
  if (data.notes?.trim()) {
    lines.push(`• Notas adicionales: ${data.notes.trim()}`);
  }

  return lines.join("\n");
}
