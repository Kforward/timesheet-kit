// 文件名使用原型的业务版本，保留原有的工作表标题。
function findVersion(text) {
  const explicit = text?.match(/v\s*(\d{1,4}(?:\.\d{1,4}){1,3})(?!\d|\.\d)/i);
  if (explicit) return explicit[1];
  // 跳过 2026.12.16 这类日期。
  return text?.match(/(?<![\d.])\d{1,3}(?:\.\d{1,4}){1,3}(?!\d|\.\d)/)?.[0] || "";
}

function downloadName({ title, project, prototype, tasks }) {
  const name = title.replace(/[<>:"/\\|?*\u0000-\u001F]/g, "_").slice(0, 120).trim();
  if (findVersion(name)) return `${name}_工时表.xlsx`;

  let version = findVersion(title) || findVersion(project) || findVersion(prototype);
  if (!version) {
    const versions = new Set(tasks.map(task => findVersion(task.module)).filter(Boolean));
    if (versions.size === 1) version = [...versions][0];
  }
  return version ? `${name}_v${version}_工时表.xlsx` : `${name}工时表.xlsx`;
}

function validateFilename(value) {
  const base = value.trim().replace(/(?:\.xlsx)+$/i, "").trim();
  if (!base || /^\.+$/.test(base)) return { error: "请输入文件名。" };
  if (/[<>:"/\\|?*\u0000-\u001F]/.test(base)) {
    return { error: '文件名不能包含以下字符：< > : " / \\ | ? *' };
  }
  if (/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(base)) {
    return { error: "这是 Windows 保留名称，请换一个文件名。" };
  }
  if (base.length > 250) return { error: "文件名过长，请缩短后再导出。" };
  return { filename: `${base}.xlsx` };
}

export { findVersion, downloadName, validateFilename };
