import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { App } from "@/App";
import { getBasename, getLocaleFromPath, loadMessages } from "@/i18n/config";
import { findRoute } from "@/routes";
import "@/styles/globals.css";

async function start() {
  const container = document.getElementById("root");
  const fullPath = window.location.pathname.replace(/\/+$/, "") || "/";
  const locale = getLocaleFromPath(fullPath);
  const basename = getBasename(locale);
  const path = locale === "en" ? fullPath.slice(3) || "/" : fullPath;

  document.documentElement.lang = locale;

  const [messages] = await Promise.all([
    loadMessages(locale),
    findRoute(path).route.load(),
  ]);

  const app = (
    <StrictMode>
      <BrowserRouter basename={basename}>
        <App locale={locale} messages={messages} />
      </BrowserRouter>
    </StrictMode>
  );

  // Reuse the prerendered HTML when it is for this exact page. Filters and form
  // defaults in the query string are not in that HTML, so those render fresh.
  const isPrerendered = container.dataset.path === fullPath;
  if (isPrerendered && !window.location.search) {
    hydrateRoot(container, app);
  } else {
    container.replaceChildren();
    createRoot(container).render(app);
  }
}

start();
