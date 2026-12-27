/** Facts about the owner, each written once. Only the owner supplies or changes them. */
import type { Locale } from "../i18n/index.ts";
import type { Story } from "./stories.ts";

type Localized = Record<Locale, string>;

/** Year and month, such as "2025-02". */
type Month = `${number}-${number}`;

interface Role {
  title: Localized;
  place: string;
  /** The story that tells more. */
  story: Story;
  start: Month;
  /** Leave out while it is current. */
  end?: Month;
  summary: Localized;
}

export const email = "hello@jfcofer.com";

export const profiles = {
  GitHub: "https://github.com/jfcofer",
  LinkedIn: "https://www.linkedin.com/in/juan-fern%C3%A1ndez-804b16276",
};

/** For the desk: the whole person. */
export const introduction: Localized = {
  en: "I study computer science in Guayaquil, play the guitar in my Christian community, teach by listening and build software for the people who have to use it.",
  es: "Estudio Ciencias de la Computación en Guayaquil, toco la guitarra en mi comunidad cristiana, enseño escuchando y hago software para quienes tienen que usarlo.",
};

/** For the CV: the work. */
export const summary: Localized = {
  en: "I study computer science in Guayaquil, Ecuador, and build software for the people who have to use it: on a phone, at a desk or on a production floor.",
  es: "Estudio Ciencias de la Computación en Guayaquil, Ecuador, y hago software para quienes tienen que usarlo: en un teléfono, en un escritorio o en una planta de producción.",
};

export const roles: Role[] = [
  {
    title: { en: "Software developer", es: "Desarrollador de software" },
    place: "ITSC",
    story: "software",
    start: "2025-02",
    summary: {
      en: "I work on the company's ERP, automate processes with n8n, and build mobile apps with Expo and desktop apps for weighing on the production floor.",
      es: "Trabajo en el ERP de la empresa, automatizo procesos con n8n y desarrollo aplicaciones móviles con Expo y aplicaciones de escritorio para el pesaje en producción.",
    },
  },
  {
    title: { en: "Teaching assistant", es: "Ayudante de docencia" },
    place: "ESPOL",
    story: "teaching",
    start: "2024-10",
    summary: {
      en: "Two years in discrete mathematics, now in artificial intelligence. I give review classes and tutoring to students who need extra guidance.",
      es: "Dos años en matemáticas discretas y ahora en inteligencia artificial. Doy clases de refuerzo y tutorías a estudiantes que necesitan orientación adicional.",
    },
  },
  {
    title: { en: "Research assistant", es: "Ayudante de investigación" },
    place: "ESPOL",
    story: "studies",
    start: "2024-05",
    end: "2025-01",
    summary: {
      en: "I designed and maintained simulations of farm sensor networks, to detect faults and attacks.",
      es: "Diseñé y mantuve simulaciones de redes de sensores agrícolas para detectar fallas y ataques.",
    },
  },
];

export const projects = [
  {
    name: "Diapasón",
    story: "music",
    url: "https://github.com/jfcofer/diapason-tuner-app",
    summary: {
      en: "An instrument tuner and metronome for Android, with the sound engine in Rust and the interface in Flutter. In development.",
      es: "Un afinador y metrónomo para Android, con el motor de audio en Rust y la interfaz en Flutter. En desarrollo.",
    },
  },
  {
    name: "Inkwell",
    story: "teaching",
    summary: {
      en: "An endless notebook for Linux, for teaching, ideas and drawing. Planned.",
      es: "Un cuaderno sin fin para Linux, para enseñar, anotar ideas y dibujar. Planificado.",
    },
  },
  {
    name: "SmartStock",
    story: "software",
    summary: {
      en: "A prototype for finding and moving products in a warehouse with QR codes. Finalist in a competition organized by i3lab, at ESPOL.",
      es: "Un prototipo para encontrar y mover productos en una bodega con códigos QR. Finalista en un concurso organizado por i3lab, en la ESPOL.",
    },
  },
  {
    name: "jfcofer.com",
    story: "software",
    url: "https://github.com/jfcofer/portfolio",
    summary: {
      en: "This site: static, drawn in vectors and usable without JavaScript.",
      es: "Este sitio: estático, dibujado en vectores y utilizable sin JavaScript.",
    },
  },
] satisfies {
  name: string;
  story: Story;
  url?: string;
  summary: Localized;
}[];

export const education = {
  title: {
    en: "BSc in Computer Science",
    es: "Ingeniería en Ciencias de la Computación",
  },
  place: "Escuela Superior Politécnica del Litoral (ESPOL)",
  start: 2023,
  expectedEnd: 2027,
};

export const tools = [
  "TypeScript",
  "Python",
  "Rust",
  "Dart",
  "Flutter",
  "Expo",
  "n8n",
  "Astro",
  "Git",
  "Linux",
];
