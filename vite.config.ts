import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Static build for Cloudflare Pages. The 3D scene (three.js) is code-split
// behind a dynamic import so the initial payload stays small on 4G.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: "es2020",
    chunkSizeWarningLimit: 1200,
  },
});
