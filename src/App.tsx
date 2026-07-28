import { useLingo } from "@lingo.dev/react";
import type { Locale } from "./i18n/locales";

type Props = {
  locale: Locale;
  locales: readonly Locale[];
  onLocaleChange: (locale: Locale) => void;
};

export default function App({ locale, locales, onLocaleChange }: Props) {
  const l = useLingo();

  return (
    <main style={{ fontFamily: "system-ui, sans-serif", maxWidth: 640, margin: "3rem auto", padding: "0 1rem" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>{l.text("Ledger", { context: "App name shown in the header" })}</h1>
        <select
          value={locale}
          onChange={(e) => onLocaleChange(e.target.value as Locale)}
          aria-label={l.text("Change language", { context: "Accessible label for the language switcher" })}
        >
          {locales.map((loc) => (
            <option key={loc} value={loc}>
              {loc.toUpperCase()}
            </option>
          ))}
        </select>
      </header>

      <p>{l.text("Track every expense, in every currency.", { context: "Hero tagline under the app title" })}</p>
      <button>{l.text("Get started", { context: "Primary call-to-action button" })}</button>

      <section>
        <h2>{l.text("Why Ledger", { context: "Heading for the features section" })}</h2>
        <ul>
          <li>{l.text("One dashboard for every account.", { context: "Feature bullet" })}</li>
          <li>{l.text("Automatic currency conversion.", { context: "Feature bullet" })}</li>
        </ul>
      </section>

      <p>
        {l.text("Signed in as {name}", {
          context: "Footer note showing the current user",
          values: { name: "Sam" },
        })}
      </p>
    </main>
  );
}
