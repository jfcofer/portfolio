export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

interface Strings {
  languageName: string;
  switchLanguage: string;
  skipToContent: string;
  home: { title: string; description: string; status: string };
  notFound: { title: string; description: string; back: string };
}

// The type makes a missing translation a build error.
export const strings: Record<Locale, Strings> = {
  en: {
    languageName: "English",
    switchLanguage: "Language",
    skipToContent: "Skip to content",
    home: {
      title: "Juan Francisco Fernández",
      description: "I build software.",
      status:
        "This site is under construction. Until it is ready, find me here:",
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
    home: {
      title: "Juan Francisco Fernández",
      description: "Desarrollo software.",
      status:
        "Este sitio está en construcción. Mientras tanto, puedes encontrarme aquí:",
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

/** Every page is one `[...locale]` route, so no language can lack a page. */
export function localePaths() {
  return locales.map((locale) => ({
    params: { locale: locale === defaultLocale ? undefined : locale },
    props: { locale },
  }));
}
