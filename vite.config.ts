import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { crx } from "@crxjs/vite-plugin";
import manifest from "./src/extension/manifest.json" assert { type: "json" };

export default defineConfig({
  plugins: [
    react(),
    crx({
      manifest,
      contentScripts: {
        injectCss: true,
      },
    }),
  ],
  build: {
    rollupOptions: {
      input: {
        viewer: "./src/viewer/index.html",
      },
    },
  },
});
