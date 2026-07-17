import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves the game from /<repo-name>/, not the domain root.
  // Local dev is unaffected (the dev server ignores base for serving).
  base: "/investiture-controversy-game/"
});
