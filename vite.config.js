import { defineConfig } from "vite";
import { readFileSync } from "node:fs";
import { adapters } from "./src/adapters/index.js";

const { name, version } = JSON.parse(readFileSync("package.json", "utf8"));
const repo = "Kforward/timesheet-kit";
const home = "https://github.com/" + repo;
const raw = "https://raw.githubusercontent.com/" + repo + "/main/dist/" + name;
const matches = [...new Set(adapters.flatMap(adapter => adapter.matches))];
// 随脚本分发图标，避免安装后依赖外部图片服务。
const icon = size => "data:image/png;base64," + readFileSync(`assets/icon-${size}.png`, "base64");
const header = [
  "// ==UserScript==",
  "// @name         Timesheet Kit",
  "// @namespace    " + home,
  "// @version      " + version,
  "// @description  从项目目录生成研发和测试 Excel 工时表，支持蓝湖 Axure、多目录选择和文件名编辑。",
  "// @author       Kforward",
  "// @icon         " + icon(32),
  "// @icon64       " + icon(64),
  "// @homepageURL  " + home,
  "// @supportURL   " + home + "/issues",
  "// @updateURL    " + raw + ".meta.js",
  "// @downloadURL  " + raw + ".user.js",
  ...matches.map(match => "// @match        " + match),
  "// @run-at       document-idle",
  "// @noframes",
  "// @grant        GM_registerMenuCommand",
  "// ==/UserScript==",
].join("\n");

export default defineConfig({
  build: {
    target: "es2022",
    minify: false,
    lib: { entry: "src/main.js", name: "TimesheetKit", formats: ["iife"], fileName: () => name + ".user.js" },
    rolldownOptions: { output: { banner: header } },
  },
  plugins: [{
    name: "userscript-metadata",
    generateBundle() {
      this.emitFile({ type: "asset", fileName: name + ".meta.js", source: header + "\n" });
    },
  }],
});
