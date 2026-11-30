export const services = [
  {
    title: "Instalación de letras corpóreas 3D",
    description: "Instalación de letras volumétricas, logotipos y elementos luminosos en fachadas y espacios comerciales.",
    image: "/images/servicios/letras-corporeas-3d-clean.webp",
  },
  {
    title: "Montaje de paneles y tótems publicitarios",
    description: "Montaje de paneles, tótems, cajas de luz y estructuras para publicidad exterior.",
    image: "/images/servicios/paneles-totems-publicitarios-clean.webp",
  },
  {
    title: "Mantenimiento de fachadas y edificios",
    description: "Limpieza, reparación y mantenimiento de fachadas y superficies exteriores.",
    image: "/images/servicios/mantenimiento-fachadas-clean.webp",
  },
  {
    title: "Montaje de estructuras metálicas",
    description: "Montaje e instalación de estructuras, coberturas, techos y soportes metálicos.",
    image: "/images/servicios/estructuras-metalicas-clean.webp",
  },
  {
    title: "Instalaciones eléctricas e iluminación",
    description: "Instalación y mantenimiento de luminarias, reflectores, cableado y sistemas de iluminación.",
    image: "/images/servicios/instalaciones-electricas-clean.webp",
  },
  {
    title: "Instalación de cámaras de seguridad",
    description: "Instalación y cableado de sistemas de videovigilancia para espacios comerciales e industriales.",
    image: "/images/servicios/camaras-seguridad-clean.webp",
  },
] as const;

export const faqs = [
  {
    question: "¿Cómo consulto la disponibilidad?",
    answer: "Envíanos la fecha, la ubicación y el tipo de trabajo. Revisaremos la disponibilidad y las condiciones aplicables a tu solicitud.",
  },
  {
    question: "¿Cómo solicito una cotización?",
    answer: "Completa el formulario o escríbenos por WhatsApp. Para orientar la cotización, incluye la ubicación, la fecha y una descripción del trabajo.",
  },
  {
    question: "¿El transporte del equipo está incluido?",
    answer: "El transporte y sus condiciones dependen de la ubicación y de la unidad considerada. Se detallan al preparar la cotización.",
  },
  {
    question: "¿El servicio incluye operador?",
    answer: "La disponibilidad de operador y sus condiciones dependen de la unidad y del trabajo solicitado. Consúltalo al pedir la cotización.",
  },
] as const;

const whatsappMessage =
  "Hola, quisiera consultar la disponibilidad de una plataforma elevadora en Arequipa. Tipo de trabajo: __. Ubicación: __. Fecha requerida: __. Altura aproximada: __.";
const whatsappUrl = `https://wa.me/51927483349?text=${encodeURIComponent(whatsappMessage)}`;

export const whatsappLinks = {
  header: whatsappUrl,
  mobile: whatsappUrl,
  project: whatsappUrl,
  footer: whatsappUrl,
} as const;
