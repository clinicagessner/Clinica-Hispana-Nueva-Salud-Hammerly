import localFont from "next/font/local";

// Fuentes alojadas en el repositorio (src/fonts, licencia SIL OFL): la compilación no
// depende de Google Fonts. Son los archivos variables del subconjunto latino que servía
// Google; next/font exige valores literales, por eso el rango Unicode se repite.
// Las fuentes provisionales ("… Fallback") están en globals.css: las medidas que calcula
// next/font/local son otras y provocarían saltos al cargar.

// Bricolage Grotesque → titulares (variable --font-heading). Grotesca display
// con carácter (ink traps, contraste): moderna y atrevida sin perder calidez.
// Archivo variable: pesos 200–800 y los ejes óptico (opsz) y de anchura (wdth,
// declarado con font-stretch) para titulares con presencia.
export const bricolage = localFont({
  src: "../fonts/bricolage-grotesque-latin-variable.woff2",
  weight: "200 800",
  style: "normal",
  variable: "--font-bricolage",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
  fallback: ["Bricolage Grotesque Fallback"],
  declarations: [
    { prop: "font-stretch", value: "75% 100%" },
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

// Plus Jakarta Sans → cuerpo (variable --font-sans). Humanista moderna,
// muy legible y amable para una clínica. Archivo variable: pesos 300–800.
export const jakarta = localFont({
  src: "../fonts/plus-jakarta-sans-latin-variable.woff2",
  weight: "300 800",
  style: "normal",
  variable: "--font-jakarta",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
  fallback: ["Plus Jakarta Sans Fallback"],
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

// Clase combinada para aplicar en <html>
export const fontVariables = `${bricolage.variable} ${jakarta.variable}`;
