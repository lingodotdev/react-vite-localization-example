import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { LingoProvider, type Messages } from "@lingo.dev/react";
import App from "./App";
import { getMessages } from "./i18n/messages";
import { defaultLocale, locales, type Locale } from "./i18n/locales";

function Root() {
  const [locale, setLocale] = useState<Locale>(defaultLocale);
  const [messages, setMessages] = useState<Messages>({});

  useEffect(() => {
    let active = true;
    getMessages(locale).then((m) => {
      if (active) setMessages(m);
    });
    return () => {
      active = false;
    };
  }, [locale]);

  return (
    <LingoProvider locale={locale} messages={messages}>
      <App locale={locale} locales={locales} onLocaleChange={setLocale} />
    </LingoProvider>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
