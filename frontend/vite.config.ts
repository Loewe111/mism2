import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { execFileSync } from "child_process";
import { readFileSync } from "fs";

function git(args: string[]): string {
  try {
    return execFileSync("git", args, {
      encoding: "utf8",
    }).trim();
  } catch {
    return "unknown";
  }
}

const pkg = JSON.parse(
  readFileSync("./package.json", "utf8")
);

const buildInfo = {
  version: pkg.version,
  commit: git(["rev-parse", "--short", "HEAD"]),
  branch: git(["branch", "--show-current"]),
  dirty: git(["status", "--porcelain"]).length > 0,
  buildDate: new Date().toISOString(),
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:8000",
        changeOrigin: true,
      },
      "/ws": {
        target: "ws://localhost:8000",
        ws: true,
      },
    },
  },
  define: {
    __BUILD_INFO__: buildInfo,
  },
})
