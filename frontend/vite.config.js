import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const repoName = "ahang-demo";

export default defineConfig({
  plugins: [react()],
  base: `/${repoName}/`,
  build: {
    outDir: "dist"
  },
  server: {
    host: "0.0.0.0",
    port: 5173
  }
});