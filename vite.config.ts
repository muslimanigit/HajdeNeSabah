import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";
import { fileURLToPath, URL } from "node:url";
import { env } from "node:process";

// https://vitejs.dev/config/
export default defineConfig({
  base: env.GITHUB_ACTIONS === "true" ? "/HajdeNeSabah/" : "/",
  plugins: [
    react(),
    viteSingleFile({ outputFileName: "burrat-e-sabahut.html" }),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ["lucide-react"],
  },
});
