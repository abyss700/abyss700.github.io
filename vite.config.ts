import { resolve } from "node:path";
import { defineConfig } from "vite";
const pages = [
  "index.html",
  "404.html",
  "home/index.html",
  "main/index.html",
  "about/index.html",
  "bots/index.html",
  "team/index.html",
  "team/plythonic/index.html",
  "servers/index.html",
  "bots/abyssbot/index.html",
  "bots/abyssbot/commands/index.html",
  "bots/abyssbot/invite/index.html",
  "bots/abyssbot/support/index.html",
  "bots/abyss-was-here/index.html",
  "bots/abyss-ai/index.html",
  "bots/abyss-me/index.html",
  "bots/abyss-guard/index.html",
  "bots/abyss-systems/index.html",
  "bots/winera/index.html"
];
export default defineConfig({
  base: "/",
  plugins: [{
    name: "preload-site-css",
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        return html.replace(
          "</head>",
          '<style>html,body{background:#050608}#app{visibility:hidden}</style><link rel="stylesheet" href="/src/site.css"></head>'
        );
      }
    }
  }],
  build: {
    outDir: "dist",
    rollupOptions: {
      input: Object.fromEntries(pages.map(path => [path.replace(/[^a-z0-9]+/gi, "-"), resolve(process.cwd(), path)]))
    }
  }
});
