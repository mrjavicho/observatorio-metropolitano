import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Rutas relativas: el sitio funciona en la raíz (dev, preview) y en la subruta de GitHub Pages (/observatorio-metropolitano/).
  base: "./",
  plugins: [
    react(),
    {
      name: "copiar-informe",
      generateBundle() {
        this.emitFile({
          type: "asset",
          fileName: "informe.md",
          source: readFileSync(resolve(__dirname, "research/informe.md"), "utf8"),
        });
        this.emitFile({
          type: "asset",
          fileName: "operadores.md",
          source: readFileSync(resolve(__dirname, "research/operadores.md"), "utf8"),
        });
      },
    },
  ],
});
