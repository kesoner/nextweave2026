import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    {
      name: "finals-announcement",
      transformIndexHtml: {
        order: "pre",
        handler(html) {
          const marker = "<!-- finals-announcement -->";
          if (!html.includes(marker)) return html;
          const article = readFileSync(new URL("./src/content/finals-announcement.html", import.meta.url), "utf8");
          // Preserve the existing #rules bookmark on the standalone announcement.
          return html.replace(marker, () => article.replace('id="finals-rules"', 'id="rules"'));
        },
      },
    },
  ],
  build: {
    rollupOptions: {
      input: ["index.html", "announcements/2026-12-03-finals.html"],
    },
  },
  // dev 用 / ，build 才加 /nextweave2026/；GitHub Actions 會依 repo 名稱傳入 BASE_PATH（fork 改名也能正常運作）
  base: command === "build" ? process.env.BASE_PATH ?? "/nextweave2026/" : "/",
}));
