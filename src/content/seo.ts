export const seo = {
  siteUrl: "https://uno-seguros.com",
  name: "UNO Broker de Seguros",
  title: "UNO Broker de Seguros | Seguros en Mar del Plata",
  description:
    "Broker de seguros en Mar del Plata. Cotizá seguros patrimoniales, ART, vida, ahorro y retiro. Asesoramiento personalizado por WhatsApp.",
  keywords: [
    "broker de seguros Mar del Plata",
    "seguros Mar del Plata",
    "seguro auto Mar del Plata",
    "ART Mar del Plata",
    "seguro de vida Mar del Plata",
    "seguro hogar Mar del Plata",
    "UNO Seguros"
  ],
  image: "/logo.svg",
  locale: "es_AR",
  phone: "+542234379395",
  phoneDisplay: "+54 223 437-9395",
  email: "info@uno-seguros.com",
  whatsappMessage: "Hola, me gustaría contactar con UNO – Broker de Seguros",
  whatsapp:
    "https://wa.me/542234379395?text=" +
    encodeURIComponent("Hola, me gustaría contactar con UNO – Broker de Seguros"),
  address: {
    street: "Av. Constitución 4940, Piso 2, Oficina A",
    locality: "Mar del Plata",
    region: "Buenos Aires",
    country: "AR",
    postalCode: "7600"
  },
  social: {
    instagram: "https://www.instagram.com/unobrokerseguros/",
    facebook: "https://www.facebook.com/unobrokerseguros"
  },
  geo: {
    // Coordenadas aproximadas Av. Constitución 4940, Mar del Plata
    latitude: -38.0055,
    longitude: -57.5426
  }
} as const;
