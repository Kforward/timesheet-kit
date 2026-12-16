import { adapters } from "./adapters/index.js";
import { collectBranch, OVERVIEW } from "./directory.js";
import { confirmExport } from "./dialog.js";
import { createWorkbook } from "./excel.js";

async function exportTimesheet() {
  try {
    const adapter = adapters.find(item => item.supports(location.hostname));
    if (!adapter) throw new Error("当前站点尚未支持。");
    const source = adapter.read({ hash: location.hash, document });
    const branches = source.roots.filter(root => !OVERVIEW.test(root.title)).map(collectBranch);
    if (!branches.length) throw new Error("当前目录只有概述，没有可导出的业务页面。");
    const confirmed = await confirmExport(branches, source);
    if (!confirmed) return;
    const { directory, filename } = confirmed;
    const blob = createWorkbook(directory);
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.append(link);
    try {
      link.click();
    } finally {
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 3000);
    }
  } catch (error) {
    alert(`导出工时表失败：${error.message}`);
  }
}

GM_registerMenuCommand("导出 Excel 工时表", exportTimesheet);
