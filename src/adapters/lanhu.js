const ITEM = ".lan-tree-list-item";

function readDirectory({ hash, document }) {
  const [route, query = ""] = hash.split("?");
  const docType = new URLSearchParams(query).get("docType");
  if (route !== "#/item/project/product" || (docType && docType !== "axure")) {
    throw new Error("请先打开蓝湖中的 Axure 原型，并显示左侧「页面」目录。");
  }

  const sidebar = document.querySelector(".prototype-sidebar");
  if (sidebar?.querySelector(".search-page-wrap input")?.value.trim()) {
    throw new Error("请先清空左侧「页面」搜索，避免漏掉未匹配的页面。");
  }
  const container = sidebar?.querySelector(".directory-list") || sidebar || document;
  const roots = [];
  const entries = new Map();
  // DOM 顺序保证父节点先出现。按节点关联，避免同名目录互相覆盖。
  for (const node of container.querySelectorAll(ITEM)) {
    const box = node.querySelector(":scope > .item-box");
    const title = box?.querySelector(".tree-name")?.textContent.trim();
    if (!title) throw new Error("目录项名称读取失败，请等待原型加载完成后重试。");
    const entry = {
      title,
      folder: Boolean(box.querySelector('img[alt="folder"]')),
      expandable: box.classList.contains("has-children"),
      children: [],
    };
    const parent = node.parentElement?.closest(ITEM);
    if (parent && !entries.has(parent)) throw new Error("目录层级不完整，请清空搜索后重试。");
    (parent ? entries.get(parent).children : roots).push(entry);
    entries.set(node, entry);
  }
  if (!roots.length) throw new Error("未找到原型目录，请打开左侧「页面」并等待加载。");
  return {
    roots,
    project: document.title.replace(/\s*[-|｜]\s*蓝湖\s*$/, "").trim(),
    prototype: document.querySelector(".popover-prototype-list-item-wrapper.active .content p")?.textContent?.trim(),
  };
}

export const lanhu = {
  matches: ["https://lanhuapp.com/web/*", "https://*.lanhuapp.com/web/*"],
  supports: host => /(^|\.)lanhuapp\.com$/i.test(host),
  read: readDirectory,
};
