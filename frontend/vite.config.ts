import { resolve } from "node:path";
import { defineConfig } from "vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";

/**
 * Builds the Warrior Within frontend as plain website files (HTML, CSS, JavaScript, media)
 * in `dist/`. No server is needed to show the screens; shared demo data comes from the
 * services layer (see src/services/config.ts).
 *
 *   npm run build           → website files for normal hosting (Namecheap now, Azure later)
 *   npm run build:preview   → the same app, wired to Claude's shared storage for the Claude preview
 */
export default defineConfig({
  // Relative paths, so the files work at a domain root, in a sub-folder, or in the Claude preview.
  base: "./",
  resolve: { alias: { "@": resolve(import.meta.dirname, "src") } },
  plugins: [
    // Generates src/routeTree.gen.ts from the files in src/routes.
    tanstackRouter({ target: "react", autoCodeSplitting: false }),
    tailwindcss(),
    viteReact(),
  ],
  server: { host: "0.0.0.0", port: 8080 },
  build: { outDir: "dist", emptyOutDir: true, assetsInlineLimit: 0, chunkSizeWarningLimit: 1200 },
});
