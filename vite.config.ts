import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Set DEV_API_PROXY in .env to use a deployed API locally (e.g. when you have no S3 or AI keys).
  const apiTarget = loadEnv(mode, process.cwd(), "").DEV_API_PROXY || "http://localhost:3001";
  return {
  server: {
    host: "localhost",
    port: 8080,
    hmr: {
      overlay: false,
    },
    proxy: {
      "/api": { target: apiTarget, changeOrigin: true },
      "/health": { target: apiTarget, changeOrigin: true },
      // Socket.IO: WebSocket + long-polling to same backend as REST API
      "/socket.io": {
        target: "http://localhost:3001",
        ws: true,
      },
    },
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
};
});
