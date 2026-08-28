export const site = {
  nombre: "Unión Nacional de Trabajadores del Poder Judicial",
  siglas: "UNTPJ",
  lema: "Dignidad, carrera judicial y transparencia",
  correo: "contacto@untpj.com",
  telefono: "55 0000 0000",
  direccion: "Ciudad de México, México",
};

export const navegacion = [
  { to: "/promociones", label: "Promociones" },
  { to: "/capacitacion", label: "Capacitación" },
  { to: "/directiva", label: "Directiva" },
  { to: "/eventos", label: "Eventos" },
  { to: "/talento", label: "Talento" },
  { to: "/afiliacion", label: "Afiliación" },
  { to: "/contacto", label: "Contacto" },
] as const;

export const cifras = [
  { valor: "4,800+", etiqueta: "Personas afiliadas" },
  { valor: "24", etiqueta: "Entidades con representación" },
  { valor: "120", etiqueta: "Cursos y foros impartidos" },
  { valor: "100%", etiqueta: "Cuentas públicas transparentes" },
];

export const promociones = [
  {
    titulo: "Asesoría jurídica laboral",
    resumen:
      "Acompañamiento gratuito en procedimientos administrativos, defensa de la estabilidad en el empleo y revisión de nombramientos.",
    etiqueta: "Servicio permanente",
  },
  {
    titulo: "Convenio de salud y bienestar",
    resumen:
      "Consultas médicas, salud mental y estudios de laboratorio con tarifas preferentes para la persona afiliada y su familia.",
    etiqueta: "Convenio 2026",
  },
  {
    titulo: "Fondo de apoyo educativo",
    resumen:
      "Becas parciales en maestrías y especialidades en derecho, además de descuentos en certificaciones profesionales.",
    etiqueta: "Convocatoria abierta",
  },
  {
    titulo: "Descuentos en servicios",
    resumen:
      "Red de comercios afiliados: librerías jurídicas, transporte, hospedaje en comisiones y servicios digitales.",
    etiqueta: "Vigente todo el año",
  },
];

export type Actividad = {
  titulo: string;
  tipo: "Curso" | "Foro" | "Clase" | "Certificación";
  modalidad: "En línea" | "Presencial" | "Híbrida";
  fecha: string;
  duracion: string;
  imparte: string;
  resumen: string;
};

export const actividades: Actividad[] = [
  {
    titulo: "Reforma judicial: implicaciones laborales",
    tipo: "Foro",
    modalidad: "Híbrida",
    fecha: "12 de septiembre",
    duracion: "3 horas",
    imparte: "Comisión de Estudios Jurídicos",
    resumen:
      "Análisis de los efectos de la reforma en la carrera judicial, derechos adquiridos y rutas de defensa colectiva.",
  },
  {
    titulo: "Redacción de acuerdos y proyectos de sentencia",
    tipo: "Curso",
    modalidad: "En línea",
    fecha: "23 de septiembre",
    duracion: "20 horas",
    imparte: "Mtra. Lucía Ferrer",
    resumen:
      "Técnica jurídica aplicada a la práctica diaria del juzgado: estructura, claridad y lenguaje ciudadano.",
  },
  {
    titulo: "Certificación en protección de datos judiciales",
    tipo: "Certificación",
    modalidad: "En línea",
    fecha: "7 de octubre",
    duracion: "40 horas",
    imparte: "UNTPJ + institución certificadora",
    resumen:
      "Programa con evaluación y constancia verificable sobre tratamiento de datos personales en expedientes.",
  },
  {
    titulo: "Herramientas digitales para el expediente electrónico",
    tipo: "Clase",
    modalidad: "Presencial",
    fecha: "18 de octubre",
    duracion: "6 horas",
    imparte: "Comisión de Innovación",
    resumen:
      "Firma electrónica, gestión documental y buenas prácticas de seguridad de la información.",
  },
  {
    titulo: "Igualdad de género y ambiente laboral libre de violencia",
    tipo: "Curso",
    modalidad: "Híbrida",
    fecha: "5 de noviembre",
    duracion: "12 horas",
    imparte: "Comisión de Igualdad",
    resumen:
      "Protocolos de atención, prevención del hostigamiento y acompañamiento a víctimas dentro del Poder Judicial.",
  },
  {
    titulo: "Amparo en materia laboral burocrática",
    tipo: "Foro",
    modalidad: "En línea",
    fecha: "26 de noviembre",
    duracion: "4 horas",
    imparte: "Dr. Emilio Sandoval",
    resumen:
      "Criterios recientes y estrategia procesal para la defensa de derechos de las personas trabajadoras.",
  },
];

export const directiva = [
  {
    nombre: "María Elena Rivas Cordero",
    cargo: "Secretaria General",
    adscripcion: "Poder Judicial de la Federación",
    semblanza:
      "Veinte años en juzgados de distrito. Impulsó el primer registro público de convenios del sindicato.",
    iniciales: "MR",
  },
  {
    nombre: "Jorge Alberto Nieto Lara",
    cargo: "Secretario de Organización",
    adscripcion: "Tribunales Colegiados de Circuito",
    semblanza:
      "Coordina la representación en entidades y el proceso de ampliación a poderes judiciales locales.",
    iniciales: "JN",
  },
  {
    nombre: "Adriana Pérez Villalobos",
    cargo: "Secretaria de Finanzas",
    adscripcion: "Consejo de la Judicatura Federal",
    semblanza:
      "Responsable de la publicación trimestral del estado de cuentas y del fondo de apoyo educativo.",
    iniciales: "AP",
  },
  {
    nombre: "Ricardo Montes Aguilar",
    cargo: "Secretario de Capacitación",
    adscripcion: "Juzgados de Distrito, Occidente",
    semblanza:
      "Diseñó el programa de certificaciones verificables y la red de personas instructoras afiliadas.",
    iniciales: "RM",
  },
  {
    nombre: "Karla Domínguez Ruiz",
    cargo: "Secretaria de Igualdad",
    adscripcion: "Centro de Justicia Penal Federal",
    semblanza:
      "Autora del protocolo interno de atención a violencia laboral y acompañamiento psicológico.",
    iniciales: "KD",
  },
  {
    nombre: "Fernando Ávila Sosa",
    cargo: "Secretario de Transparencia",
    adscripcion: "Poder Judicial de la Federación",
    semblanza:
      "Mantiene el micrositio de rendición de cuentas y la respuesta a solicitudes de información.",
    iniciales: "FA",
  },
];

export const perfiles = [
  {
    nombre: "Diana Solís",
    edad: 26,
    puesto: "Actuaria judicial",
    sede: "Nuevo León",
    certificaciones: ["Oralidad penal", "Protección de datos"],
  },
  {
    nombre: "Iván Rodríguez",
    edad: 29,
    puesto: "Secretario de acuerdos",
    sede: "Ciudad de México",
    certificaciones: ["Amparo indirecto", "Expediente electrónico"],
  },
  {
    nombre: "Paola Márquez",
    edad: 24,
    puesto: "Oficial administrativo",
    sede: "Jalisco",
    certificaciones: ["Gestión documental", "Lenguaje ciudadano"],
  },
  {
    nombre: "Ángel Cervantes",
    edad: 31,
    puesto: "Analista jurídico",
    sede: "Yucatán",
    certificaciones: ["Derechos humanos", "Igualdad de género"],
  },
];

export const requisitos = [
  "Ser persona trabajadora en activo de un órgano del Poder Judicial Federal o local.",
  "Nombramiento vigente o contrato con al menos tres meses de antigüedad.",
  "Identificación oficial y credencial institucional.",
  "Carta de solicitud dirigida a la Secretaría General (formato descargable).",
  "No pertenecer simultáneamente a otra organización sindical del mismo centro de trabajo.",
];

export const beneficios = [
  "Defensa jurídica individual y colectiva sin costo.",
  "Acceso completo al programa de capacitación y certificaciones.",
  "Convenios de salud, educación y servicios con tarifa preferente.",
  "Voz y voto en asambleas y consultas del sindicato.",
  "Perfil público en el directorio de talento con tus certificaciones.",
];
