import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { build } from "vite";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const bump = process.argv[2];
const index = ["major", "minor", "patch"].indexOf(bump);
if (index < 0) throw new Error("请指定 major、minor 或 patch");
if (git("branch", "--show-current") !== "main" || git("status", "--porcelain")) {
  throw new Error("请在 main 分支上提交或暂存到 stash 后发布。");
}
const before = readFileSync("package.json", "utf8");
const pkg = JSON.parse(before);
const parts = pkg.version.split(".").map(Number);
const version = parts.map((n, i) => i < index ? n : i === index ? n + 1 : 0).join(".");
const tag = "v" + version;
if (git("tag", "--list", tag)) throw new Error("标签已存在 " + tag);
const files = ["package.json", "dist/timesheet-kit.meta.js", "dist/timesheet-kit.user.js"];
const original = files.map(path => readFileSync(path));
try {
  pkg.version = version;
  writeFileSync("package.json", JSON.stringify(pkg, null, 2) + "\n");
  await build();
  execFileSync(process.execPath, ["--test"], { stdio: "inherit" });
} catch (error) {
  files.forEach((path, i) => writeFileSync(path, original[i]));
  throw error;
}
git("add", "--", ...files);
git("commit", "-m", "release: " + tag, "--", ...files);
git("tag", tag);
const refs = ["main", "refs/tags/" + tag];
console.log("正在推送 " + tag + "。如推送失败，在检查远端后执行 git push --atomic origin " + refs.join(" "));
git("push", "--atomic", "origin", ...refs);
console.log("已发布 " + tag);
