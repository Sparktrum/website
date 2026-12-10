import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { matchRoute } from "./routes.jsx";
// Self-hosted fonts (bundled into /assets; unicode-range means only the needed subsets download)
import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/newsreader/opsz-italic.css";
import "@fontsource-variable/manrope/wght.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "./styles/global.css";

const container = document.getElementById("root");
// Hydrate the route the HTML was rendered for (e.g. 404.html served at any unknown URL).
const route = matchRoute(container.dataset.route || window.location.pathname);
const app = <React.StrictMode>{route.render(route)}</React.StrictMode>;

// Production pages arrive pre-rendered (hydrate); `npm run dev` serves an empty shell (render).
if (container.firstElementChild) hydrateRoot(container, app);
else createRoot(container).render(app);
