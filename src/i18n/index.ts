import { stories } from "../content/stories.ts";

export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

interface Strings {
  languageName: string;
  switchLanguage: string;
  skipToContent: string;
  homeLink: string;
  home: { title: string; cross: string; toNight: string; toDay: string };
  story: { source: string; back: string };
  strings: {
    name: string;
    /** From the lowest string to the highest. */
    notes: [string, string, string, string, string, string];
    string: string;
    hint: string;
  };
  sketchpad: { name: string; hint: string; clear: string };
  write: string;
  cv: {
    title: string;
    description: string;
    download: string;
    experience: string;
    projects: string;
    competitions: string;
    education: string;
    tools: string;
    present: string;
    expected: string;
  };
  notFound: { title: string; description: string; back: string };
}

// The type makes a missing translation a build error.
export const strings: Record<Locale, Strings> = {
  en: {
    languageName: "English",
    switchLanguage: "Language",
    skipToContent: "Skip to content",
    homeLink: "Home",
    home: {
      title: "Juan Francisco Fernández",
      cross: "A cross in the light of a lamp",
      toNight: "Switch to night",
      toDay: "Switch to day",
    },
    story: { source: "code on GitHub", back: "Back to the desk" },
    strings: {
      name: "Guitar strings",
      notes: ["E", "A", "D", "G", "B", "E"],
      string: "string",
      hint: "Pluck them. They stay silent until I record my guitar.",
    },
    sketchpad: {
      name: "A page to draw on",
      hint: "Draw the little house without lifting the pen or repeating a line. Nothing is saved or sent.",
      clear: "Clear the page",
    },
    write: "Write to me",
    cv: {
      title: "CV",
      description:
        "Experience, projects and studies of Juan Francisco Fernández.",
      download: "Download as PDF",
      experience: "Experience",
      projects: "Projects",
      competitions: "Competitions",
      education: "Education",
      tools: "Tools I use",
      present: "today",
      expected: "expected",
    },
    notFound: {
      title: "Page not found",
      description: "There is nothing at this address.",
      back: "Go to the home page",
    },
  },
  es: {
    languageName: "Español",
    switchLanguage: "Idioma",
    skipToContent: "Saltar al contenido",
    homeLink: "Inicio",
    home: {
      title: "Juan Francisco Fernández",
      cross: "Una cruz a la luz de una lámpara",
      toNight: "Cambiar a noche",
      toDay: "Cambiar a día",
    },
    story: { source: "código en GitHub", back: "Volver al escritorio" },
    strings: {
      name: "Cuerdas de guitarra",
      notes: ["Mi", "La", "Re", "Sol", "Si", "Mi"],
      string: "cuerda",
      hint: "Púlsalas. Estarán en silencio hasta que grabe mi guitarra.",
    },
    sketchpad: {
      name: "Una página para dibujar",
      hint: "Dibuja la casita sin levantar el lápiz ni repetir una línea. Nada se guarda ni se envía.",
      clear: "Limpiar la página",
    },
    write: "Escríbeme",
    cv: {
      title: "CV",
      description:
        "Experiencia, proyectos y estudios de Juan Francisco Fernández.",
      download: "Descargar en PDF",
      experience: "Experiencia",
      projects: "Proyectos",
      competitions: "Concursos",
      education: "Educación",
      tools: "Herramientas que uso",
      present: "hoy",
      expected: "previsto",
    },
    notFound: {
      title: "Página no encontrada",
      description: "No hay nada en esta dirección.",
      back: "Ir a la página de inicio",
    },
  },
};

/** Site-relative URL of a page in a language: path("es", "music") is "/es/musica". */
export function path(locale: Locale, page = ""): string {
  const slug = Object.entries(stories).find(([story]) => story === page)?.[1];
  const parts = [
    locale === defaultLocale ? "" : locale,
    slug?.[locale] ?? page,
  ].filter(Boolean);
  return `/${parts.join("/")}`;
}

/** A month such as "2025-02", written for people: "Feb 2025". */
export function monthName(locale: Locale, month: string): string {
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${month}-01T00:00:00Z`));
}

/** Every page is one `[...locale]` route, so no language can lack a page. */
export function localePaths() {
  return locales.map((locale) => ({
    params: { locale: locale === defaultLocale ? undefined : locale },
    props: { locale },
  }));
}
