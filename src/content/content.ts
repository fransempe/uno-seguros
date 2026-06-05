export const siteConfig = {
  name: "UNO Broker de Seguros",
  title: "UNO Broker de Seguros",
  description:
    "Broker de seguros en Mar del Plata. Asesoramiento, servicio y respuesta para hogares, comercios, automotores, agro, vida y ART.",
  image: "/logo.svg",
  quickLinks: [
    { label: "Inicio", href: "#inicio" },
    { label: "Productos", href: "#productos" },
    { label: "Novedades", href: "#novedades" },
    { label: "Contacto", href: "#contacto" }
  ],
  legalLinks: [
    { label: "Organismo de Control", href: "https://www.argentina.gob.ar/ssn" },
    { label: "Atención al asegurado", href: "tel:08006668400" },
    { label: "Contacto", href: "mailto:info@unoseguros.com.ar" }
  ]
};

export const header = {
  name: siteConfig.name,
  navLinks: siteConfig.quickLinks,
  cta: {
    label: "Consultar",
    href: "https://wa.me/542234644595"
  }
};

export const hero = {
  headline: "Estamos presentes en cada momento",
  subheadline:
    "Broker de seguros con experiencia, asesoramiento y respuesta para cada etapa.",
  primaryCta: {
    label: "Consultar",
    href: "https://wa.me/542234644595"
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
  headline: "Quiénes somos.",
  description:
    "Estamos en la industria de seguros y en el mercado financiero desde el año 2004, con trayectoria corporativa en compañías de primera línea."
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
      icon: "H",
      headline: "Hogar",
      description: "Protección para tu casa y tus bienes."
    },
    {
      icon: "A",
      headline: "Art",
      description: "Coberturas para trabajadores y empresas."
    },
    {
      icon: "C",
      headline: "Comercio",
      description: "Soluciones para locales, oficinas y actividades comerciales."
    },
    {
      icon: "V",
      headline: "Vida",
      description: "Alternativas para cuidar a quienes más importan."
    },
    {
      icon: "AU",
      headline: "Automotores",
      description: "Seguros para circular con respaldo."
    },
    {
      icon: "AG",
      headline: "Agro",
      description: "Coberturas pensadas para el campo y la producción."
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
  heading: "Novedades",
  description: "Información útil para asegurados.",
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
      answer: "Manuela Pedraza 1010, Piso 1, oficina 103, Mar del Plata, Provincia de Buenos Aires."
    },
    {
      question: "¿Cuál es el teléfono de contacto?",
      answer: "+54 223 4644595."
    },
    {
      question: "¿Cuál es el email?",
      answer: "info@unoseguros.com.ar."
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
    { name: "Email", icon: "email", url: "mailto:info@unoseguros.com.ar" },
    { name: "SSN", icon: "link", url: "https://www.argentina.gob.ar/ssn" }
  ]
};
