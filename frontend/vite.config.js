import { defineConfig } from "vite";
import path from "node:path";

export default defineConfig({
  base: "/",
  build: {
    outDir: path.resolve(__dirname, "../backend/static"),
    emptyOutDir: true,
    sourcemap: false,
    chunkSizeWarningLimit: 1000
  },
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://127.0.0.1:8000",
        changeOrigin: true
      }
    }
  }
});
