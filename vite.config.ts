import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(() => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // Split large, rarely-changing dependencies into their own chunks so the
    // browser can cache them across deploys and load them in parallel instead
    // of shipping one monolithic ~400 kB main bundle.
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom", "react-router-dom"],
          "query-vendor": ["@tanstack/react-query"],
          "markdown-vendor": ["marked", "dompurify"],
        },
      },
    },
    chunkSizeWarningLimit: 900,
  },
}));
