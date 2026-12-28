/* The single place that knows which languages exist.
   To add a language: add its content file (assets/content/<code>.js), copy ar/ to <code>/,
   change lang + dir + the content script in that copy, and add one line below. */
window.SITE_LANGS = [
  { code: "ar", name: "العربية", dir: "rtl" },
  { code: "en", name: "English", dir: "ltr" }
];
