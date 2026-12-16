# 工时表助手 · Timesheet Kit

从项目目录生成 Excel 工时表，分别列出研发任务与测试任务。目前支持蓝湖 Axure 原型。

[Greasy Fork 安装页](https://greasyfork.org/zh-CN/scripts/611140-工时表助手) · [GitHub 直接安装](https://raw.githubusercontent.com/Kforward/timesheet-kit/main/dist/timesheet-kit.user.js) · [反馈问题](https://github.com/Kforward/timesheet-kit/issues) · [更新记录](CHANGELOG.md)

## 如何使用

1. 在浏览器中启用 [Tampermonkey](https://www.tampermonkey.net/)，点击上方安装链接并确认。若安装过旧版「蓝湖 Axure 工时表导出」，请停用旧版，以免出现两个菜单。
2. 刷新原型页面，显示左侧「页面」目录，清空搜索，展开需要导出的目录。
3. 打开油猴菜单，选择「导出 Excel 工时表」。勾选一个或多个顶层目录，检查页数和文件名。脚本默认不勾选草稿，并跳过概述。
4. 点击「确认导出」或在文件名输入框按回车。按 Esc 取消。修改文件名不会改变表内标题。

表格保留目录顺序和分组，工时及汇总由使用者填写。脚本根据当前页面已加载的目录生成文件。如出现未展开提示，关闭弹窗、展开相应目录后重试。

## 数据与更新

脚本在浏览器内读取目录和标题并生成文件，不上传项目内容。脚本管理器根据用户设置检查更新。可在管理面板手动检查更新。使用一个安装来源即可，请不要同时启用多份脚本。

## 开发

建议使用 Node.js 24 和 pnpm 10。首次运行用 `pnpm install --frozen-lockfile` 安装依赖。

| 命令 | 用途 |
| --- | --- |
| `pnpm dev` | 监听源码变化，重新构建本地脚本。调试时需在油猴重新加载更新后的脚本 |
| `pnpm build` | 生成可读的单文件脚本和版本检查文件 |
| `pnpm test` | 运行单元测试与构建产物检查 |
| `pnpm check` | 先构建再测试 |

### 新增平台

在 `src/adapters/` 添加适配器并注册到 `index.js`。每个适配器提供以下字段。

- `matches` 列出该平台需要匹配的 URL。构建时自动生成相应的油猴权限。
- `supports(hostname)` 判断当前域名是否支持。
- `read({ hash, document })` 返回 `{ project, prototype, roots }`。其中 roots 是树节点数组，节点包含 `title`、`folder`、`expandable` 和 `children`。

目录分组、导出弹窗、文件命名、Excel 和 ZIP 生成由各自模块处理。测试请使用虚构数据，勿提交真实原型或工时表。

### 维护者发布

在 main 分支提交源码改动与更新记录，确认工作区干净并已同步远端，然后按版本变动幅度执行 **一条** 发布命令。

- `pnpm release patch` 发布修复版本。
- `pnpm release minor` 发布功能版本。
- `pnpm release major` 发布不兼容版本。

命令会更新 package.json、构建、测试、提交 dist 和版本文件，打标签并将 main 与标签原子推送到 origin。需要相应仓库的推送权限。GitHub Actions 会重新验证构建产物。仅开发时请用 dev 或 check。Greasy Fork 会定期检查更新。请确保同步源始终指向 main 分支的完整 .user.js 文件。不要填写 .meta.js 或固定提交地址。

自行分发前请修改 vite.config.js 中的仓库、作者和更新来源，避免订阅到上游版本。
