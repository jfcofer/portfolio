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
  write: string;
  cv: {
    title: string;
    description: string;
    download: string;
    experience: string;
    projects: string;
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
    story: { source: "Source code on GitHub", back: "Back to the desk" },
    write: "Write to me",
    cv: {
      title: "CV",
      description:
        "Experience, projects and studies of Juan Francisco Fernández.",
      download: "Download as PDF",
      experience: "Experience",
      projects: "Projects",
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
    story: { source: "Código fuente en GitHub", back: "Volver al escritorio" },
    write: "Escríbeme",
    cv: {
      title: "CV",
      description:
        "Experiencia, proyectos y estudios de Juan Francisco Fernández.",
      download: "Descargar en PDF",
      experience: "Experiencia",
      projects: "Proyectos",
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

/** Site-relative URL of a page in a language: path("es", "cv") is "/es/cv". */
export function path(locale: Locale, page = ""): string {
  const parts = [locale === defaultLocale ? "" : locale, page].filter(Boolean);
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
