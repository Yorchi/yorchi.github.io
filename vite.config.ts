import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { portfolioContent } from "./app/lib/content/vite-content.ts";

export default defineConfig({
  base: "/",
  plugins: [portfolioContent(), tailwindcss(), reactRouter()],
});
