import React from "react";
import { renderToString } from "react-dom/server";
import { ROUTES, NOT_FOUND_ROUTE } from "./routes.jsx";
import { renderHead } from "./seo.js";
import { POSTS } from "./data/posts.js";

export { ROUTES, NOT_FOUND_ROUTE, POSTS };

export function render(route) {
  return {
    html: renderToString(<React.StrictMode>{route.render(route)}</React.StrictMode>),
    head: renderHead(route),
  };
}
