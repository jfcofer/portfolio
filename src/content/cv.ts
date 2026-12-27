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

export const summary: Localized = {
  en: "I study computer science in Guayaquil, Ecuador, and build software for the people who have to use it: on a phone, at a desk or on a production floor.",
  es: "Estudio Ciencias de la Computación en Guayaquil, Ecuador, y hago software para quienes tienen que usarlo: en un teléfono, en un escritorio o en una planta de producción.",
};

export const roles: Role[] = [
  {
    title: { en: "Software developer", es: "Desarrollador de software" },
    place: "ITSC",
    story: "itsc",
    start: "2025-02",
    summary: {
      en: "I work on the company's ERP, automate processes with n8n, and build mobile apps with Expo and desktop apps for weighing on the production floor.",
      es: "Trabajo en el ERP de la empresa, automatizo procesos con n8n y desarrollo aplicaciones móviles con Expo y aplicaciones de escritorio para el pesaje en producción.",
    },
  },
  {
    title: { en: "Teaching assistant", es: "Ayudante de docencia" },
    place: "ESPOL",
    story: "espol",
    start: "2024-10",
    summary: {
      en: "I give review classes and tutoring to students who need extra guidance.",
      es: "Doy clases de refuerzo y tutorías a estudiantes que necesitan orientación adicional.",
    },
  },
  {
    title: { en: "Research assistant", es: "Ayudante de investigación" },
    place: "ESPOL",
    story: "espol",
    start: "2024-05",
    end: "2025-01",
    summary: {
      en: "I designed and maintained data network simulations, used to analyze traffic and improve networks.",
      es: "Diseñé y mantuve simulaciones de redes de datos para analizar el tráfico y optimizar las redes.",
    },
  },
];

export const projects = [
  {
    name: "Diapasón",
    story: "diapason",
    url: "https://github.com/jfcofer/diapason-tuner-app",
    summary: {
      en: "An instrument tuner and metronome for Android, with the sound engine in Rust and the interface in Flutter. In development.",
      es: "Un afinador y metrónomo para Android, con el motor de audio en Rust y la interfaz en Flutter. En desarrollo.",
    },
  },
  {
    name: "Inkwell",
    story: "inkwell",
    summary: {
      en: "An infinite sketchbook for Linux, for pen and keyboard. Planned.",
      es: "Un cuaderno de dibujo infinito para Linux, para lápiz y teclado. Planificado.",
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
