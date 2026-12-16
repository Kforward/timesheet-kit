const OVERVIEW = /^(?:[A-Za-z][\s.、-]*)?概述$/;
const DRAFT = /^(?:草稿(?:箱)?|drafts?)$/i;

function collectBranch(root) {
  const pages = [];
  const missing = [];
  function visit(node, path) {
    if (path.length <= 2 && OVERVIEW.test(node.title)) return;
    if (node.expandable && !node.children.length) missing.push(path.join(" / "));
    if (!node.folder) pages.push(path);
    for (const child of node.children) visit(child, [...path, child.title]);
  }
  visit(root, [root.title]);
  return { root, pages, missing };
}

function buildDirectory(selected, { project, prototype }) {
  const missing = selected.flatMap(branch => branch.missing);
  if (missing.length) {
    throw new Error(`请在左侧展开未加载的目录后重试：\n${missing.slice(0, 5).join("\n")}`);
  }
  const single = selected.length === 1 && selected[0].root.folder;
  const tasks = selected.flatMap(({ pages }) => pages.map(fullPath => {
    const path = single ? fullPath.slice(1) : fullPath;
    return {
      module: path.length > 1 ? path[0] : "未分组",
      detail: path.slice(1, -1).join(" / "),
      title: path.at(-1),
    };
  }));
  if (!tasks.length) throw new Error("所选目录里没有可导出的业务页面。");
  const title = single ? selected[0].root.title : project || "项目";
  return { title, project, prototype, tasks };
}

export { collectBranch, buildDirectory, OVERVIEW, DRAFT };
