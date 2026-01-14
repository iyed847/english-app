import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 3000, // Vite on port 3000
    proxy: {
      '/api': {
        target: 'http://localhost:9090', // Spring Boot on 9090
        changeOrigin: true,
        secure: false,
      },
      // If you have WebSocket endpoints
      '/ws': {
        target: 'ws://localhost:9090', // ← CHANGED from 19090 to 9090
        ws: true,
      }
    }
  },
  plugins: [
    react(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));