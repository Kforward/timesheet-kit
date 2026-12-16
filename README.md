<img src="assets/icon-64.png" alt="" width="64" height="64" align="left">

# Timesheet Kit

从项目目录生成 Excel 工时表，分别列出研发任务与测试任务。目前支持蓝湖 Axure 原型。

[Greasy Fork 安装页](https://greasyfork.org/zh-CN/scripts/611140-timesheet-kit) · [GitHub 直接安装](https://raw.githubusercontent.com/Kforward/timesheet-kit/main/dist/timesheet-kit.user.js) · [反馈问题](https://github.com/Kforward/timesheet-kit/issues) · [更新记录](CHANGELOG.md)

## 安装说明

首次使用需要先安装浏览器扩展 **篡改猴（Tampermonkey，俗称油猴）**，再通过它安装 **Timesheet Kit**。已安装油猴的用户可以直接从第 2 步开始。

> **旧版用户** 从 v1.4.2 起，「工时表助手」更名为 Timesheet Kit。请先在油猴管理面板中检查更新。若仍显示旧名称，请从下方链接安装新版。若同时看到多个版本，只保留 Timesheet Kit 启用，停用「工时表助手」或「蓝湖 Axure 工时表导出」，避免菜单重复。

### 1. 安装油猴扩展

| 桌面浏览器 | 官方扩展商店 | 安装操作 |
| --- | --- | --- |
| Microsoft Edge | [安装篡改猴](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd?gl=CN&hl=zh-CN) | 点击「获取」，确认添加扩展 |
| Google Chrome | [安装篡改猴](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo?hl=zh-CN) | 点击「添加至 Chrome」，确认添加扩展程序 |

安装完成后，打开浏览器右上角的「扩展」菜单，将油猴固定到工具栏，方便后续导出。

### 2. 允许油猴运行用户脚本

右键点击油猴图标，选择「管理扩展」或「管理扩展程序」，开启 **允许用户脚本**。

如果没有这个选项，请将对应地址复制到浏览器地址栏并按回车，在扩展管理页面开启「开发人员模式」或「开发者模式」。两种授权方式任选其一即可。可参考 [Tampermonkey 官方图解](https://www.tampermonkey.net/faq.php?ext=dhdg&q=Q209)。

- Edge 使用 `edge://extensions/`
- Chrome 使用 `chrome://extensions/`

### 3. 安装 Timesheet Kit

1. 打开 [Greasy Fork 上的 Timesheet Kit](https://greasyfork.org/zh-CN/scripts/611140-timesheet-kit)，点击绿色的「安装此脚本」。
2. 在油猴确认页核对脚本名称「Timesheet Kit」和作者 `Kforward`，点击「安装」。
3. 回到蓝湖原型页面，按 **F5** 刷新。点击浏览器工具栏中的油猴图标，看到 **导出 Excel 工时表** 即表示脚本已生效。

若 Greasy Fork 无法访问，可通过 [GitHub 备用地址](https://raw.githubusercontent.com/Kforward/timesheet-kit/main/dist/timesheet-kit.user.js) 安装。两个来源任选一个即可。

## 如何使用

1. 打开蓝湖 **Axure 原型**，显示左侧「页面」目录，清空目录搜索，展开需要导出的目录。
2. 点击浏览器工具栏的油猴图标，在「Timesheet Kit」下选择 **导出 Excel 工时表**。
3. 勾选一个或多个顶层目录，核对页数。脚本会跳过概述，默认不勾选草稿。
4. 确认或修改文件名。脚本会尝试识别项目版本号，例如 `示例项目_v1.6.0_工时表.xlsx`。如需撤销修改，点击「恢复默认名称」。
5. 点击 **确认导出**，或在文件名输入框中按回车下载。按 Esc 可取消。

## 功能说明

| 功能 | 说明 |
| --- | --- |
| 目录解析 | 保留页面顺序和分组，支持多目录合并导出，自动合并同组模块单元格 |
| 文件命名 | 识别版本号，支持手动改名和自动补齐 `.xlsx` 后缀。改名不影响表内标题 |
| Excel 工作表 | 同一个文件包含「研发」和「测试」两张工作表，工时及汇总留空，供团队手动填写 |

## 常见问题

**找不到导出菜单怎么办？**

确认当前打开的是蓝湖 Axure 原型，油猴扩展和「Timesheet Kit」均已启用。检查用户脚本权限后刷新页面，再从浏览器工具栏打开油猴菜单。

**提示目录未加载完整怎么办？**

脚本读取当前页面已加载的目录。关闭弹窗，清空左侧搜索框，展开提示中列出的目录，等子页面显示后重新导出。

**更新需要重新安装吗？**

通过安装链接安装后，油猴会根据你的设置定期检查更新。也可以在油猴管理面板中手动检查更新。

**需要注册或付费吗？**

Timesheet Kit 免费使用，无需额外注册账号。查看项目仍需具备相应的蓝湖访问权限。

**项目数据会上传吗？**

脚本在浏览器本地读取目录和标题并生成 Excel 文件，不上传项目内容。反馈问题时请隐去项目名称、客户信息和内部链接。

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
