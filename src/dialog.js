import { buildDirectory, DRAFT } from "./directory.js";
import { downloadName, validateFilename } from "./filename.js";

function confirmExport(branches, source) {
  const element = (tag, text, css) => {
    const el = document.createElement(tag);
    el.textContent = text;
    el.style.cssText = css;
    return el;
  };
  const dialog = element("dialog", "", "margin:auto;box-sizing:border-box;padding:24px;width:min(480px,94vw);max-height:90vh;overflow:auto;border:0;border-radius:14px;background:white;color:#192a40;box-shadow:0 12px 48px #12284633;font:14px/1.6 system-ui");
  dialog.setAttribute("aria-label", "导出工时表");
  const list = element("div", "", "max-height:35vh;overflow:auto;margin:10px 0 18px");
  const choices = branches.map(({ root, pages, missing }) => {
    const label = element("label", "", "display:flex;align-items:center;gap:10px;padding:10px 0;cursor:pointer;border-bottom:1px solid #edf0f4");
    const box = element("input", "", "width:16px;height:16px;accent-color:#1769df;flex:none");
    box.type = "checkbox";
    box.checked = !DRAFT.test(root.title);
    const count = missing.length ? "待展开" : `${pages.length} 页`;
    label.append(box, element("span", root.title, "flex:1;overflow-wrap:anywhere"),
      element("span", count, "color:#57677e"));
    list.append(label);
    return box;
  });

  const header = element("div", "", "display:flex;align-items:center;justify-content:space-between;margin-bottom:6px");
  const reset = element("button", "恢复默认名称", "font:inherit;font-size:13px;color:#1769df;background:none;border:0;padding:0;cursor:pointer");
  header.append(element("strong", "文件名", "font-weight:600"), reset);
  const input = element("input", "", "display:block;box-sizing:border-box;width:100%;height:40px;padding:8px 10px;background:#fff;color:#192a40;border:1px solid #bac7d8;border-radius:7px;font:inherit;outline-color:#1769df");
  input.type = "text";
  input.autocomplete = "off";
  input.spellcheck = false;
  input.placeholder = "请输入文件名";
  input.setAttribute("aria-label", "文件名");
  const hint = element("div", "", "font-size:13px;white-space:pre-line;overflow-wrap:anywhere;margin:6px 0 18px");
  hint.setAttribute("aria-live", "polite");
  const actions = element("div", "", "display:flex;justify-content:flex-end;gap:10px");
  const button = "font:inherit;border:0;border-radius:7px;padding:7px 16px;cursor:pointer;";
  const cancel = element("button", "取消", button + "background:#eef2f7;color:#354459");
  const submit = element("button", "确认导出", button + "background:#1769df;color:white");
  actions.append(cancel, submit);
  dialog.append(element("strong", "导出工时表", "display:block;font-size:18px;margin-bottom:4px"),
    element("div", branches.length > 1 ? "已跳过概述。可勾选多个目录合并导出。" : "已跳过概述。", "color:#57677e"),
    list, header, input, hint, actions);

  let directory = null;
  let directoryError = "";
  let suggested = "";
  let edited = false;
  let result = null;

  function validate() {
    const { filename, error } = validateFilename(input.value);
    const message = directoryError || error;
    hint.textContent = message || "可直接修改文件名，导出时自动补齐 .xlsx 后缀。";
    hint.style.color = message ? "#bb302b" : "#57677e";
    input.setAttribute("aria-invalid", String(Boolean(error && !directoryError)));
    submit.disabled = Boolean(message);
    submit.style.opacity = message ? "0.45" : "1";
    submit.style.cursor = message ? "not-allowed" : "pointer";
    reset.disabled = !suggested || !edited;
    reset.style.opacity = reset.disabled ? "0.5" : "1";
    return message ? null : filename;
  }

  function refresh() {
    const selected = branches.filter((_, i) => choices[i].checked);
    directory = null;
    suggested = "";
    directoryError = "";
    try {
      if (!selected.length) throw new Error("请至少勾选一个目录。");
      directory = buildDirectory(selected, source);
      suggested = downloadName(directory);
    } catch (error) {
      directoryError = error.message;
    }
    // 目录变化只更新自动生成的名称，保留手动编辑的内容。
    if (!edited) input.value = suggested;
    submit.textContent = directory ? `确认导出（${directory.tasks.length} 页）` : "确认导出";
    validate();
  }

  function selectName() {
    input.focus();
    input.setSelectionRange(0, input.value.replace(/\.xlsx$/i, "").length);
  }

  list.onchange = refresh;
  input.oninput = () => {
    edited = input.value !== suggested;
    validate();
  };
  reset.onclick = () => {
    edited = false;
    input.value = suggested;
    validate();
    selectName();
  };
  submit.onclick = () => {
    const filename = validate();
    if (!filename || !directory) return;
    result = { directory, filename };
    dialog.close();
  };
  cancel.onclick = () => dialog.close();
  dialog.onkeydown = event => {
    event.stopPropagation();
    if (event.target === input && event.key === "Enter" && !event.isComposing && event.keyCode !== 229) {
      event.preventDefault();
      if (!submit.disabled) submit.click();
    }
  };
  refresh();
  document.body.append(dialog);
  return new Promise(resolve => {
    dialog.onclose = () => {
      dialog.remove();
      resolve(result);
    };
    dialog.showModal();
    if (directory) selectName();
  });
}

export { confirmExport };
