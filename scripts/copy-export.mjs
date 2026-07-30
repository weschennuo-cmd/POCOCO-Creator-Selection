import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";

if (existsSync("dist")) rmSync("dist", { recursive: true, force: true });
mkdirSync("dist/assets", { recursive: true });
cpSync("out", "dist/assets", { recursive: true });

mkdirSync("dist/server", { recursive: true });
mkdirSync("dist/.openai", { recursive: true });

writeFileSync(
  "dist/server/index.js",
  "export default { async fetch(request, env) { return env.ASSETS.fetch(request); } };\n"
);
cpSync(".openai/hosting.json", "dist/.openai/hosting.json");


