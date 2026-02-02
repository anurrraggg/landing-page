import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],

  // 🔴 IMPORTANT FOR GITHUB PAGES
  // repo name = landing-page
  base: "/landing-page/",
}); 