import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "path";

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: path.resolve(__dirname, "src/main-widget.js"), // we’ll create this
      name: "EcommerceChatWidget",
      formats: ["iife"], // single browser-ready bundle
      fileName: () => "ecommerce-chat-widget.js",
    },
    rollupOptions: {
      external: ["vue"],
      output: {
        globals: {
          vue: "Vue",
        },
      },
    },
  },
});
