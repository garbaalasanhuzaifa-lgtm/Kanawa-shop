import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// KANAWA SHOP — Stage 1 build configuration.
// Kept plain (no PWA plugin dependency yet) so the project runs
// with zero network setup. Stage 1 ships a hand-written manifest
// and service worker file directly in /public — see README.md
// for how this becomes a fully auto-generated PWA build in Stage 2+.
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173
  }
});
