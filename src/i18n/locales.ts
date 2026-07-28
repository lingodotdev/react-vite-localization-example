export const locales = ["en", "es", "fr", "de"] as const;
export const defaultLocale = "en";
export type Locale = (typeof locales)[number];
