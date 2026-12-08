import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { markdownPlugin } from "./scripts/markdown.mjs";

export default defineConfig({
  plugins: [markdownPlugin(), react()],
  define: {
    // Same value in the client and server bundles, so the footer year never causes a hydration mismatch.
    __BUILD_YEAR__: JSON.stringify(String(new Date().getFullYear())),
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
