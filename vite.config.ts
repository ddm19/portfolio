import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import { resolve } from "path";

export default defineConfig(({ isSsrBuild, isPreview }) => ({
  appType: isPreview ? "mpa" : "spa",
  plugins: [react(), tsconfigPaths()],
  build: {
    outDir: isSsrBuild ? "./build-ssr" : "./build",
    manifest: !isSsrBuild,
    cssCodeSplit: false,
  },
  ssr: {
    noExternal: true,
  },
  resolve: {
    alias: {
      "~": resolve(__dirname, "src"),
      "@sass": resolve(__dirname, "src/styles"),
    },
  },
}));
