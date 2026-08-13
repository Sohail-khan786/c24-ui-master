import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

export default defineConfig({
  plugins: [
    react(),

    federation({
      name: "c24_ui_master",

      remotes: {
        c24_ui_buy_car: {
          type: "module",
          name: "c24_ui_buy_car",
          entry: "http://localhost:3001/remoteEntry.js",
        },
      },

      shared: {
        react: {
          singleton: true,
        },
        "react/": {
          singleton: true,
        },
        "react-dom": {
          singleton: true,
        },
        "react-dom/": {
          singleton: true,
        },
        "react-router-dom": {
          singleton: true,
        },
      },
    }),
  ],

  server: {
    port: 3000,
    origin: "http://localhost:3000",
  },

  preview: {
    port: 3000,
  },

  build: {
    target: "chrome89",
  },
});
