import { seo } from "./seo";

export const siteConfig = {
  name: seo.name,
  title: seo.title,
  description: seo.description,
  image: seo.image,
  siteUrl: seo.siteUrl,
  quickLinks: [
    { label: "Inicio", href: "#inicio" },
    { label: "Productos", href: "#productos" },
    { label: "Quiénes somos", href: "#quienes-somos" },
    { label: "Información", href: "#informacion" },
    { label: "Contacto", href: "#contacto" }
  ],
  legalLinks: [
    { label: "Organismo de Control", href: "https://www.argentina.gob.ar/ssn" },
    { label: "Atención al asegurado", href: "tel:08006668400" },
    { label: "Contacto", href: `mailto:${seo.email}` }
  ]
};

export const header = {
  name: siteConfig.name,
  navLinks: siteConfig.quickLinks,
  cta: {
    label: "Consultar",
    href: seo.whatsapp
  }
};

export const hero = {
  headline: "Más de 20 años acompañando familias, empresas y comercios con asesoramiento y respuesta.",
  subheadline: "Estamos presentes en cada momento",
  primaryCta: {
    label: "Consultar",
    href: seo.whatsapp
  },
  secondaryCta: {
    label: "Ver productos",
    href: "#productos"
  },
  image: {
    src: "/logo.svg",
    alt: "UNO Broker de Seguros"
  }
};

export const problem = {
  headline: "Quiénes somos",
  description:
    "Estamos en la industria de seguros y en el mercado financiero desde el año 2004, habiendo transitado el camino corporativo durante los primeros 7 años en compañías de primera línea tales como Zurich, Allianz, Mapfre y New York Life. En el año 2011 comenzamos un proyecto como profesionales independientes en la industria, entendiendo las principales necesidades de atención que tenían los asegurados al momento de contratar un seguro y luego el post venta."
};

export const solution = {
  headline: "Servicio, respuesta y asesoramiento.",
  description:
    "Priorizamos el acompañamiento de nuestros asegurados al contratar una cobertura y durante el post venta."
};

export const features = {
  heading: "Productos",
  description:
    "Coberturas para personas, familias, comercios y actividades productivas.",
  items: [
    {
      icon: "P",
      headline: "Patrimoniales",
      description: "Auto, hogar, incendio y responsabilidad civil."
    },
    {
      icon: "A",
      headline: "ART",
      description: "Coberturas para trabajadores y empresas."
    },
    {
      icon: "V",
      headline: "Vida, Ahorro y Retiro",
      description: "Alternativas para cuidar a quienes más importan."
    }
  ]
};

export const howItWorks = {
  heading: "Cómo trabajamos",
  description: "Un proceso simple para acompañarte antes, durante y después de contratar.",
  items: [
    {
      number: "1",
      headline: "Escuchamos tu necesidad",
      description: "Relevamos tu situación y los riesgos que necesitás cubrir."
    },
    {
      number: "2",
      headline: "Buscamos alternativas",
      description: "Comparamos opciones de compañías de primera línea."
    },
    {
      number: "3",
      headline: "Acompañamos el post venta",
      description: "Estamos presentes ante consultas, cambios o siniestros."
    }
  ]
};

export const testimonials = {
  heading: "Información",
  description: "Documentación útil para asegurados.",
  items: [
    {
      quote: "¿Con qué papeles estoy obligado a conducir?",
      author: "Conducir en la ruta",
      company: "#general",
      avatar: "CR",
      image: "/logo.svg"
    },
    {
      quote: "¿Qué información debo pedir?",
      author: "Me chocaron el auto. ¿Qué hago?",
      company: "#general",
      avatar: "AU",
      image: "/logo.svg"
    },
    {
      quote: "El seguro contra incendio protege tus bienes patrimoniales ante daños derivados de un incendio.",
      author: "Seguro de Incendios",
      company: "#general",
      avatar: "SI",
      image: "/logo.svg"
    }
  ]
};

export const cta = {
  headline: "Estamos cerca, para brindarte una solución a tiempo.",
  description: "Escribinos y te asesoramos sobre la cobertura que necesitás.",
  button: {
    label: "Enviar consulta",
    href: "#contacto"
  },
  disclaimer: "UNO Broker de Seguros"
};

export const faq = {
  heading: "Contacto",
  description: "Canales de atención y datos útiles.",
  items: [
    {
      question: "¿Dónde están ubicados?",
      answer: "Av. Constitución 4940 – Piso 2 – Oficina A."
    },
    {
      question: "¿Cuál es el teléfono de contacto?",
      answer: "+54 223 437-9395."
    },
    {
      question: "¿Cuál es el email?",
      answer: "info@uno-seguros.com."
    },
    {
      question: "¿Cuál es el organismo de control?",
      answer: "Superintendencia de Seguros de la Nación: www.argentina.gob.ar/ssn."
    },
    {
      question: "¿Cuál es la línea de atención al asegurado?",
      answer: "0800-666-8400."
    }
  ]
};

export const footer = {
  sections: {
    quickLinks: {
      title: "Secciones",
      links: siteConfig.quickLinks
    },
    legal: {
      title: "Información",
      links: siteConfig.legalLinks
    }
  },
  copyright: `© ${new Date().getFullYear()} UNO Broker de Seguros. Todos los derechos reservados.`,
  social: [
    { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/unobrokerseguros/" },
    { name: "Facebook", icon: "facebook", url: "https://www.facebook.com/unobrokerseguros" },
    { name: "Email", icon: "email", url: "mailto:info@uno-seguros.com" },
    { name: "SSN", icon: "link", url: "https://www.argentina.gob.ar/ssn" }
  ]
};
