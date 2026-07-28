import type { Messages } from "@lingo.dev/react";
import { getActiveEntries, readLocaleFile } from "@lingo.dev/spec";
import lingoConfig from "../../.lingo/config.json";

type LocaleModule = { default: string };

// Vite inlines every locale file as a raw string; the matching one is fetched on demand.
const localeFiles = import.meta.glob<LocaleModule>("./messages/**/*.jsonc", {
  query: "?raw",
});

function modulePathForLocale(locale: string): string | undefined {
  const path = `./messages/${locale}.jsonc`;
  return path in localeFiles ? path : undefined;
}

function parseMessages(content: string): Messages {
  const file = readLocaleFile(content);
  return getActiveEntries(file.entries).reduce<Messages>((messages, entry) => {
    messages[entry.key] = entry.value;
    return messages;
  }, {});
}

/** Load the hash-keyed translations for a locale, falling back to the source locale. */
export async function getMessages(locale: string): Promise<Messages> {
  const path = modulePathForLocale(locale) ?? modulePathForLocale(lingoConfig.sourceLocale);
  const loadLocale = path ? localeFiles[path] : undefined;
  if (!loadLocale) return {};
  const module = await loadLocale();
  return parseMessages(module.default);
}
