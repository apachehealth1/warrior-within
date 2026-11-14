import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const here = import.meta.dirname;
const app = resolve(here, "..");

function previewAdapters(): Plugin {
  return {
    name: "preview-adapters",
    enforce: "pre",
    async resolveId(id, importer) {
      if (id === "./routes/__root" && importer?.includes("routeTree.gen")) return resolve(here, "root.tsx");
      return null;
    },
    transform(code, id) {
      // Media files sit next to the page, so point "/media/..." at "./media/...".
      if (id.includes("/src/") && code.includes('"/media/')) return code.replaceAll('"/media/', '"./media/');
      return null;
    },
  };
}

export default defineConfig({
  root: here,
  base: "./",
  publicDir: false,
  resolve: { alias: { "@": resolve(app, "src") } },
  plugins: [previewAdapters(), tailwindcss(), viteReact()],
  build: { outDir: resolve(here, "dist"), emptyOutDir: true, assetsInlineLimit: 0 },
});
