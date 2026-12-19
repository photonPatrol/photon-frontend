/// <reference types="vitest" />
/// <reference types="vite/client" />

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "0.0.0.0",
    port: 5173,
  },
  plugins: [react()],
  test: {
    server: {
      historyApiFallback: true,
    },
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/__test__/setup.js",
    css: true,
    reporters: ["junit", "verbose"],
    outputFile: "./test-results/junit.xml",
  },
});
