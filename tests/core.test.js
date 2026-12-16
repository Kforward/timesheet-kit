import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { adapters } from "../src/adapters/index.js";
import { buildDirectory, collectBranch, DRAFT } from "../src/directory.js";
import { validateFilename, downloadName, findVersion } from "../src/filename.js";
import { createWorkbook } from "../src/excel.js";

const page = title => ({ title, children: [] });
const folder = (title, ...children) => ({ title, folder: true, expandable: true, children });
const project = { project: "示例 v2.0.1" };
const first = collectBranch(folder("演示", folder("A 概述", page("说明")),
  folder("账户", folder("资料", page("编辑 & 保存"))), page("首页")));
const draft = collectBranch(folder("草稿", page("预览")));

test("目录按原顺序分组，跳过概述，保留独立页面", () => {
  assert.deepEqual(buildDirectory([first], project).tasks, [
    { module: "账户", detail: "资料", title: "编辑 & 保存" },
    { module: "未分组", detail: "", title: "首页" },
  ]);
  assert.equal(DRAFT.test(draft.root.title), true);
  const merged = buildDirectory([first, draft], project);
  assert.equal(merged.tasks.length, 3);
  assert.equal(merged.tasks[0].detail, "账户 / 资料");
  assert.equal(merged.tasks[2].module, "草稿");
});

test("目录不完整时阻止导出", () => {
  assert.throws(() => buildDirectory([collectBranch(folder("未展开"))], project), /未展开/);
  assert.throws(() => buildDirectory([], project), /没有/);
});

test("文件名支持版本回退、去重及 Windows 文件名校验", () => {
  assert.equal(downloadName(buildDirectory([first], project)), "演示_v2.0.1_工时表.xlsx");
  assert.equal(downloadName(buildDirectory([first, draft], project)), "示例 v2.0.1_工时表.xlsx");
  assert.equal(findVersion("2026.01.23"), "");
  assert.equal(validateFilename(" 测试.XLSX.xlsx ").filename, "测试.xlsx");
  for (const name of ["", ".xlsx", "a:b", "a/b", "CON", "NUL.xlsx"]) assert.ok(validateFilename(name).error);
});

test("适配器拒绝无关域名和非原型页面", () => {
  const adapter = adapters.find(a => a.supports("lanhuapp.com"));
  assert.ok(adapter.supports("www.lanhuapp.com"));
  assert.ok(!adapter.supports("otherlanhuapp.com"));
  assert.throws(() => adapter.read({ hash: "#/other" }), /Axure/);
});

test("Excel 双表对文本进行转义，保留手填汇总", async () => {
  const blob = createWorkbook(buildDirectory([first], project));
  const raw = await blob.text();
  assert.ok(raw.startsWith("PK"));
  assert.match(raw, /name="研发"/);
  assert.match(raw, /name="测试"/);
  assert.equal(raw.match(/编辑 &amp; 保存/g).length, 2);
  assert.doesNotMatch(raw, /<f[ >]/);
});

test("发布脚本能加载，安装文件与更新头一致", () => {
  const read = path => readFileSync(path, "utf8");
  const meta = read("dist/timesheet-kit.meta.js");
  const code = read("dist/timesheet-kit.user.js");
  assert.ok(code.startsWith(meta));
  assert.match(meta, /^\/\/ @name[ \t]+Timesheet Kit$/m);
  assert.equal(meta.match(/@version\s+(\S+)/)[1], JSON.parse(read("package.json")).version);
  for (const adapter of adapters) for (const match of adapter.matches) assert.ok(meta.includes(match));
  assert.match(meta, /@updateURL\s+https:.*\/timesheet-kit\.meta\.js/);
  assert.match(meta, /@downloadURL\s+https:.*\/timesheet-kit\.user\.js/);
  let command;
  vm.runInNewContext(code, { GM_registerMenuCommand: (label, fn) => { command = fn; } });
  assert.equal(typeof command, "function");
});

test("脚本头内嵌两种尺寸的 PNG 图标", () => {
  const meta = readFileSync("dist/timesheet-kit.meta.js", "utf8");
  for (const [key, size] of [["icon", 32], ["icon64", 64]]) {
    const line = meta.split("\n").find(row => row.startsWith("// @" + key + " "));
    assert.ok(line, "缺少 @" + key);
    const [, data] = line.match(/data:image\/png;base64,([A-Za-z0-9+/=]+)$/);
    const png = Buffer.from(data, "base64");
    assert.deepEqual(png, readFileSync(`assets/icon-${size}.png`));
    assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
    assert.equal(png.readUInt32BE(16), size);
    assert.equal(png.readUInt32BE(20), size);
  }
});
