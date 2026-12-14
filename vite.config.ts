import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

// BASE_PATH permite publicar em um subdiretório (ex.: GitHub Pages em /capitaldesco/).
// Em domínio próprio ou na raiz, deixe vazio para usar "/".
export default defineConfig({
  base: process.env["BASE_PATH"] || "/",
  plugins: [react(), tailwindcss(), tsconfigPaths()],
  resolve: {
    dedupe: ["react", "react-dom"],
  },
});
