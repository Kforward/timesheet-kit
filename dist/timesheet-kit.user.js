// ==UserScript==
// @name         Timesheet Kit
// @namespace    https://github.com/Kforward/timesheet-kit
// @version      1.4.2
// @description  从项目目录生成研发和测试 Excel 工时表，支持蓝湖 Axure、多目录选择和文件名编辑。
// @author       Kforward
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAABC1BMVEUBe4gAWGsBxsIBfooBqqwBY3gAU2sDqq0Cwr8CvLoBtLQCrK4CpqoBo6cCnaMCmJ8ClZwBhpMBb4IAl54CxcECjZYBvbsCg48CeIkCfIwCc4UEi5cBaYBOq7OPzNCq1NiXyc5vqbMWipYBa34AP1bZ6Ov+/v7t9PV3tr662NwomKEsjptQl6QSd4gBZHsyrrLJ298NanwDY3dHt7vH3+Lm8PKLs7wBWm8ASmPj7e8BbYL1+Pgndod8vcNdl6QBUmcBXHQdnaQBVGvJ5Oa84OICk50ATGaWvcUARFsAQ1pNiJgAP1c8d4gBTGMARl0BWXJlkZ4AQ1oBVWoXW3EBcYcAQFkAQFgCw8ACl6Bk7INDAAAAV3RSTlMAOFySnKpG0/79/Pz8/Pz8/PzOCK78+fv8/Pz9p/39/f39/Px8/f39/f39/Pz8/Pz9/Pz9/f39+7L9/P38/f37/Pz8/f3U/P38/P37/fyp/f2PqP33/cfO1shvAAACdElEQVQ4y1WTfV+aUBzFMadOS0VN5eJEFLlEFhpLCXRCtEw0slYt3/8r2bkXetjxP7/n93Q+XEHgyhxks9lv78rlctmDjPCpfOF7sVgslUqHh0dH5XKlUq2KYq2eT3Hj+C2hYKB7EWo2a1A2MRy/lVotXl3m1SlvtyXCHQf/8X2VYc6JJEuY0igUW7w/H864KHY6nMNQR4NiqfWFV0UwQNIGhzLCj3T7dPlmp6v0emp/IDODpg2FQvGDY/9mV6dcxonMuJYTCsBsAJ/fVCk1u6ejM9Wg5rmmWRY3pMdj9x7Vx0Q7UTVt0KOTC8tmhsPy+CdXd6zQy4HUli6n6G6pdObY9pVQOBrTDxkjqU1k05U9T7vQ5wuHGcrjeYrn9JfcJswArjlL2vcD1mF/zXWKsSMJ8Wimy9azL+am77AOFfGnqiiKqkx1wo+fuLZt2baju2EIQ0W8NtIZN4x751NqLsLADidTbsCFys1v0zR7hsvS9awzk85ntuO4Nz4Mt3uxifhr2F6lIw/pWYEzmlBztaB3a2ZA/LXBpavjR1VLZuvZYdjvRzO6ifzEQLrvQWwCDzwIHH97TydxHD8Itx18W6R7AvXvqItsuCFeuPQ+iteJAfM9dvquT6fLIPRXcbg06OM2XsNQh4EQwvfXdvhfny2XM50aG/Bo/ST8QT3PB/Gix+KOB2/Mnll9tB4K+doXjvhWz5vl4/3zFvMjKCM06in3wIPdbuczsmbl0BU++yF5SeutINiFkI/zEh7x95eTXpL+qAderVK+3UbD5Gnl0IDFw7i/+ix/HX483rqXDHjvwByvf7+870b+CU/+6lMPD08p/gcluJRHdGgPmgAAAABJRU5ErkJggg==
// @icon64       data:image/png;base64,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
// @homepageURL  https://github.com/Kforward/timesheet-kit
// @supportURL   https://github.com/Kforward/timesheet-kit/issues
// @updateURL    https://raw.githubusercontent.com/Kforward/timesheet-kit/main/dist/timesheet-kit.meta.js
// @downloadURL  https://raw.githubusercontent.com/Kforward/timesheet-kit/main/dist/timesheet-kit.user.js
// @match        https://lanhuapp.com/web/*
// @match        https://*.lanhuapp.com/web/*
// @run-at       document-idle
// @noframes
// @grant        GM_registerMenuCommand
// ==/UserScript==
(function() {
	// src/adapters/lanhu.js
	var ITEM = ".lan-tree-list-item";
	function readDirectory({ hash, document }) {
		const [route, query = ""] = hash.split("?");
		const docType = new URLSearchParams(query).get("docType");
		if (route !== "#/item/project/product" || docType && docType !== "axure") throw new Error("请先打开蓝湖中的 Axure 原型，并显示左侧「页面」目录。");
		const sidebar = document.querySelector(".prototype-sidebar");
		if (sidebar?.querySelector(".search-page-wrap input")?.value.trim()) throw new Error("请先清空左侧「页面」搜索，避免漏掉未匹配的页面。");
		const container = sidebar?.querySelector(".directory-list") || sidebar || document;
		const roots = [];
		const entries = /* @__PURE__ */ new Map();
		for (const node of container.querySelectorAll(ITEM)) {
			const box = node.querySelector(":scope > .item-box");
			const title = box?.querySelector(".tree-name")?.textContent.trim();
			if (!title) throw new Error("目录项名称读取失败，请等待原型加载完成后重试。");
			const entry = {
				title,
				folder: Boolean(box.querySelector("img[alt=\"folder\"]")),
				expandable: box.classList.contains("has-children"),
				children: []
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
			prototype: document.querySelector(".popover-prototype-list-item-wrapper.active .content p")?.textContent?.trim()
		};
	}
	// src/adapters/index.js
	var adapters = [{
		matches: ["https://lanhuapp.com/web/*", "https://*.lanhuapp.com/web/*"],
		supports: (host) => /(^|\.)lanhuapp\.com$/i.test(host),
		read: readDirectory
	}];
	// src/directory.js
	var OVERVIEW = /^(?:[A-Za-z][\s.、-]*)?概述$/;
	var DRAFT = /^(?:草稿(?:箱)?|drafts?)$/i;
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
		return {
			root,
			pages,
			missing
		};
	}
	function buildDirectory(selected, { project, prototype }) {
		const missing = selected.flatMap((branch) => branch.missing);
		if (missing.length) throw new Error(`请在左侧展开未加载的目录后重试：\n${missing.slice(0, 5).join("\n")}`);
		const single = selected.length === 1 && selected[0].root.folder;
		const tasks = selected.flatMap(({ pages }) => pages.map((fullPath) => {
			const path = single ? fullPath.slice(1) : fullPath;
			return {
				module: path.length > 1 ? path[0] : "未分组",
				detail: path.slice(1, -1).join(" / "),
				title: path.at(-1)
			};
		}));
		if (!tasks.length) throw new Error("所选目录里没有可导出的业务页面。");
		return {
			title: single ? selected[0].root.title : project || "项目",
			project,
			prototype,
			tasks
		};
	}
	// src/filename.js
	function findVersion(text) {
		const explicit = text?.match(/v\s*(\d{1,4}(?:\.\d{1,4}){1,3})(?!\d|\.\d)/i);
		if (explicit) return explicit[1];
		return text?.match(/(?<![\d.])\d{1,3}(?:\.\d{1,4}){1,3}(?!\d|\.\d)/)?.[0] || "";
	}
	function downloadName({ title, project, prototype, tasks }) {
		const name = title.replace(/[<>:"/\\|?*\u0000-\u001F]/g, "_").slice(0, 120).trim();
		if (findVersion(name)) return `${name}_工时表.xlsx`;
		let version = findVersion(title) || findVersion(project) || findVersion(prototype);
		if (!version) {
			const versions = new Set(tasks.map((task) => findVersion(task.module)).filter(Boolean));
			if (versions.size === 1) version = [...versions][0];
		}
		return version ? `${name}_v${version}_工时表.xlsx` : `${name}工时表.xlsx`;
	}
	function validateFilename(value) {
		const base = value.trim().replace(/(?:\.xlsx)+$/i, "").trim();
		if (!base || /^\.+$/.test(base)) return { error: "请输入文件名。" };
		if (/[<>:"/\\|?*\u0000-\u001F]/.test(base)) return { error: "文件名不能包含以下字符：< > : \" / \\ | ? *" };
		if (/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(base)) return { error: "这是 Windows 保留名称，请换一个文件名。" };
		if (base.length > 250) return { error: "文件名过长，请缩短后再导出。" };
		return { filename: `${base}.xlsx` };
	}
	// src/dialog.js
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
			label.append(box, element("span", root.title, "flex:1;overflow-wrap:anywhere"), element("span", count, "color:#57677e"));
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
		dialog.append(element("strong", "导出工时表", "display:block;font-size:18px;margin-bottom:4px"), element("div", branches.length > 1 ? "已跳过概述。可勾选多个目录合并导出。" : "已跳过概述。", "color:#57677e"), list, header, input, hint, actions);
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
			result = {
				directory,
				filename
			};
			dialog.close();
		};
		cancel.onclick = () => dialog.close();
		dialog.onkeydown = (event) => {
			event.stopPropagation();
			if (event.target === input && event.key === "Enter" && !event.isComposing && event.keyCode !== 229) {
				event.preventDefault();
				if (!submit.disabled) submit.click();
			}
		};
		refresh();
		document.body.append(dialog);
		return new Promise((resolve) => {
			dialog.onclose = () => {
				dialog.remove();
				resolve(result);
			};
			dialog.showModal();
			if (directory) selectName();
		});
	}
	// src/zip.js
	var XLSX_TYPE = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
	function crc32(data) {
		let crc = 0xffffffff;
		for (const byte of data) {
			crc ^= byte;
			for (let bit = 0; bit < 8; bit++) crc = crc >>> 1 ^ (crc & 1 ? 0xedb88320 : 0);
		}
		return (crc ^ 0xffffffff) >>> 0;
	}
	function zip(parts) {
		const encoder = new TextEncoder();
		const local = [];
		const central = [];
		let localLength = 0;
		let centralLength = 0;
		for (const [path, content] of Object.entries(parts)) {
			const name = encoder.encode(path);
			const data = encoder.encode(content);
			const checksum = crc32(data);
			const file = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(30));
			file.setUint32(0, 67324752, true);
			file.setUint16(4, 20, true);
			file.setUint16(12, 33, true);
			file.setUint32(14, checksum, true);
			file.setUint32(18, data.length, true);
			file.setUint32(22, data.length, true);
			file.setUint16(26, name.length, true);
			local.push(file.buffer, name, data);
			const entry = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(46));
			entry.setUint32(0, 33639248, true);
			entry.setUint16(4, 20, true);
			entry.setUint16(6, 20, true);
			entry.setUint16(14, 33, true);
			entry.setUint32(16, checksum, true);
			entry.setUint32(20, data.length, true);
			entry.setUint32(24, data.length, true);
			entry.setUint16(28, name.length, true);
			entry.setUint32(42, localLength, true);
			central.push(entry.buffer, name);
			centralLength += entry.byteLength + name.length;
			localLength += file.byteLength + name.length + data.length;
		}
		const end = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(22));
		const count = central.length / 2;
		end.setUint32(0, 0x6054b50, true);
		end.setUint16(8, count, true);
		end.setUint16(10, count, true);
		end.setUint32(12, centralLength, true);
		end.setUint32(16, localLength, true);
		return new Blob([
			...local,
			...central,
			end.buffer
		], { type: XLSX_TYPE });
	}
	// src/excel.js
	var FIRST_TASK_ROW = 4;
	var DEV_SUMMARY_COLUMNS = "BCDEFGKLM";
	var QA_SUMMARY_COLUMNS = "BCDEFGHIJ";
	var XML_DECLARATION = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>";
	var SHEET_NS = "http://schemas.openxmlformats.org/spreadsheetml/2006/main";
	var REL_NS = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
	var PACKAGE_REL_NS = "http://schemas.openxmlformats.org/package/2006/relationships";
	var STYLE = {
		body: 1,
		page: 2,
		hours: 3,
		title: 4,
		section: 5
	};
	function* groups(items, key) {
		let start = 0;
		while (start < items.length) {
			const name = key(items[start]);
			let end = start + 1;
			while (end < items.length && key(items[end]) === name) end++;
			yield [name, items.slice(start, end)];
			start = end;
		}
	}
	function makeSheet(widths, lastRow) {
		return {
			widths,
			lastRow,
			cells: /* @__PURE__ */ new Map(),
			merges: []
		};
	}
	function set(sheet, address, value, style = STYLE.body) {
		sheet.cells.set(address, {
			value,
			style
		});
	}
	function merge(sheet, from, to, label, style) {
		if (from !== to) sheet.merges.push(`${from}:${to}`);
		if (label !== void 0) set(sheet, from, label, style);
	}
	function heading(sheet, row, title, style = STYLE.section) {
		const lastColumn = String.fromCharCode(64 + sheet.widths.length);
		merge(sheet, `A${row}`, `${lastColumn}${row}`, title, style);
	}
	function writeTasks(sheet, tasks, groupNumbering) {
		let row = FIRST_TASK_ROW;
		let moduleNumber = 1;
		for (const [module, moduleTasks] of groups(tasks, (task) => task.module)) {
			const moduleStart = row;
			for (const [detail, detailTasks] of groups(moduleTasks, (task) => task.detail)) {
				const detailStart = row;
				for (const task of detailTasks) {
					if (!groupNumbering) set(sheet, `A${row}`, row - FIRST_TASK_ROW + 1);
					set(sheet, `D${row}`, task.title, STYLE.page);
					row++;
				}
				if (detail) merge(sheet, `C${detailStart}`, `C${row - 1}`, detail);
			}
			merge(sheet, `B${moduleStart}`, `B${row - 1}`, module);
			if (groupNumbering) {
				merge(sheet, `A${moduleStart}`, `A${row - 1}`, moduleNumber);
				moduleNumber++;
			}
		}
	}
	function writeSummaryHours(sheet, row, label, columns) {
		set(sheet, `A${row}`, label);
		for (const col of columns) set(sheet, `${col}${row}`, null, STYLE.hours);
	}
	function setHourInputs(sheet, columns, taskEnd) {
		for (const col of columns) for (let row = FIRST_TASK_ROW; row <= taskEnd; row++) set(sheet, `${col}${row}`, null, STYLE.hours);
	}
	function buildSheets(title, tasks) {
		const last = FIRST_TASK_ROW + tasks.length - 1;
		const summary = last + 1;
		const names = summary + 1;
		const detailWidth = tasks.reduce((width, { detail }) => {
			const units = detail.replace(/[^\x00-\x7F]/g, "xx").length;
			return Math.max(width, Math.min(64, units + 2));
		}, 28);
		const dev = makeSheet([
			21,
			28,
			detailWidth,
			41,
			17,
			17,
			22,
			22,
			22,
			22,
			17,
			17,
			22
		], summary + 6);
		const qa = makeSheet([
			21,
			28,
			detailWidth,
			41,
			24,
			17,
			19,
			17,
			19,
			24
		], summary + 4);
		const footer = `${title} 版本开发    工时：**/人    预计开发完成时间 ** 天    提测时间 ____-__-__    上线时间 ____-__-__`;
		for (const [sheet, suffix] of [[dev, "版本任务拆分"], [qa, "测试任务拆分"]]) {
			heading(sheet, 1, `${title} ${suffix}`, STYLE.title);
			merge(sheet, "A2", "A3", "序号");
			merge(sheet, "B2", "B3", "模块");
			merge(sheet, "C2", "D3", "模块细节");
			writeTasks(sheet, tasks, sheet === dev);
			set(sheet, `A${names}`, "姓名");
			heading(sheet, sheet.lastRow, footer);
		}
		merge(dev, "E2", "G2", "后端");
		merge(dev, "H2", "J2", "web前端");
		merge(dev, "K2", "M2", "App端");
		Array.from("EFGHIJKLM").forEach((column, i) => {
			set(dev, `${column}3`, [
				"负责人员",
				"工时（小时）",
				"AI配合工时（小时）"
			][i % 3]);
		});
		setHourInputs(dev, "FGIJLM", last);
		heading(dev, summary, "开发工时汇总");
		writeSummaryHours(dev, summary + 2, "工时（小时）", DEV_SUMMARY_COLUMNS);
		merge(qa, "E2", "E3", "模块细分");
		merge(qa, "F2", "G2", "测试用例工时");
		merge(qa, "H2", "I2", "测试工时");
		merge(qa, "J2", "J3", "备注");
		Array.from("FGHI").forEach((column, i) => {
			set(qa, `${column}3`, i % 2 ? "工作量（小时）" : "负责人员");
		});
		setHourInputs(qa, "GI", last);
		heading(qa, summary, "测试工时汇总");
		set(qa, `B${names}`, "合计");
		writeSummaryHours(qa, summary + 2, "用例工时（小时）", QA_SUMMARY_COLUMNS);
		writeSummaryHours(qa, summary + 3, "测试工时（小时）", QA_SUMMARY_COLUMNS);
		heading(dev, summary + 3, "测试工时汇总");
		set(dev, `A${summary + 4}`, "姓名");
		writeSummaryHours(dev, summary + 5, "工时（小时）", DEV_SUMMARY_COLUMNS);
		return [dev, qa];
	}
	function xmlText(value) {
		return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
	}
	function cellXml(address, { value, style } = {
		value: null,
		style: STYLE.body
	}) {
		const cell = `<c r="${address}" s="${style}"`;
		if (value === null) return `${cell}/>\n`;
		if (typeof value === "number") return `${cell}><v>${value}</v></c>\n`;
		return `${cell} t="inlineStr"><is><t xml:space="preserve">${xmlText(value)}</t></is></c>\n`;
	}
	function worksheetXml(sheet) {
		const columns = sheet.widths.map((width, i) => `<col min="${i + 1}" max="${i + 1}" width="${width}" customWidth="1"/>`).join("");
		const rows = Array.from({ length: sheet.lastRow }, (_, i) => {
			const row = i + 1;
			return `<row r="${row}" ht="${[
				32.1,
				24,
				24
			][i] ?? (row === sheet.lastRow ? 26.1 : 23.1)}" customHeight="1">${sheet.widths.map((_, col) => {
				const address = `${String.fromCharCode(65 + col)}${row}`;
				return cellXml(address, sheet.cells.get(address));
			}).join("")}</row>`;
		}).join("");
		const merges = sheet.merges.map((ref) => `<mergeCell ref="${ref}"/>`).join("");
		return `${XML_DECLARATION}<worksheet xmlns="${SHEET_NS}">
      <sheetViews><sheetView workbookViewId="0" showGridLines="0">
        <pane ySplit="3" topLeftCell="A4" activePane="bottomLeft" state="frozen"/>
        <selection pane="bottomLeft" activeCell="A4" sqref="A4"/>
      </sheetView></sheetViews>
      <sheetFormatPr defaultRowHeight="14.25"/>
      <cols>${columns}</cols><sheetData>${rows}</sheetData>
      <mergeCells count="${sheet.merges.length}">${merges}</mergeCells>
    </worksheet>`;
	}
	function stylesXml() {
		return `${XML_DECLARATION}<styleSheet xmlns="${SHEET_NS}">
      <fonts count="3">
        <font><sz val="11"/><name val="Microsoft YaHei"/></font>
        <font><b/><sz val="14"/><name val="Microsoft YaHei"/></font>
        <font><b/><sz val="11"/><name val="Microsoft YaHei"/></font>
      </fonts>
      <fills count="2"><fill><patternFill patternType="none"/></fill>
        <fill><patternFill patternType="gray125"/></fill></fills>
      <borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border>
        <border>${[
			"left",
			"right",
			"top",
			"bottom"
		].map((edge) => `<${edge} style="thin"><color rgb="FF000000"/></${edge}>`).join("")}<diagonal/></border></borders>
      <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
      <cellXfs count="6"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
        ${[
			[
				0,
				0,
				"center"
			],
			[
				0,
				0,
				"left"
			],
			[
				0,
				2,
				"center"
			],
			[
				1,
				0,
				"center"
			],
			[
				2,
				0,
				"center"
			]
		].map(([fontId, numFmtId, alignment]) => `<xf numFmtId="${numFmtId}" fontId="${fontId}" fillId="0" borderId="1" xfId="0"
        applyNumberFormat="1" applyFont="1" applyBorder="1" applyAlignment="1">
        <alignment horizontal="${alignment}" vertical="center" wrapText="1"/>
      </xf>`).join("")}</cellXfs>
      <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
    </styleSheet>`;
	}
	function workbookParts(dev, qa) {
		const relationships = (entries) => `${XML_DECLARATION}<Relationships xmlns="${PACKAGE_REL_NS}">${entries.map(([id, type, target]) => `<Relationship Id="rId${id}" Type="${REL_NS}/${type}" Target="${target}"/>`).join("")}</Relationships>`;
		const contentType = (path, type) => `<Override PartName="/xl/${path}" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.${type}+xml"/>`;
		return {
			"[Content_Types].xml": `${XML_DECLARATION}
        <Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
          <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
          <Default Extension="xml" ContentType="application/xml"/>
          ${contentType("workbook.xml", "sheet.main")}
          ${contentType("worksheets/sheet1.xml", "worksheet")}
          ${contentType("worksheets/sheet2.xml", "worksheet")}
          ${contentType("styles.xml", "styles")}
        </Types>`,
			"_rels/.rels": relationships([[
				1,
				"officeDocument",
				"xl/workbook.xml"
			]]),
			"xl/_rels/workbook.xml.rels": relationships([
				[
					1,
					"worksheet",
					"worksheets/sheet1.xml"
				],
				[
					2,
					"worksheet",
					"worksheets/sheet2.xml"
				],
				[
					3,
					"styles",
					"styles.xml"
				]
			]),
			"xl/workbook.xml": `${XML_DECLARATION}<workbook xmlns="${SHEET_NS}" xmlns:r="${REL_NS}">
        <bookViews><workbookView/></bookViews>
        <sheets><sheet name="研发" sheetId="1" r:id="rId1"/>
          <sheet name="测试" sheetId="2" r:id="rId2"/></sheets>
      </workbook>`,
			"xl/styles.xml": stylesXml(),
			"xl/worksheets/sheet1.xml": worksheetXml(dev),
			"xl/worksheets/sheet2.xml": worksheetXml(qa)
		};
	}
	function createWorkbook({ title, tasks }) {
		return zip(workbookParts(...buildSheets(title, tasks)));
	}
	// src/main.js
	async function exportTimesheet() {
		try {
			const adapter = adapters.find((item) => item.supports(location.hostname));
			if (!adapter) throw new Error("当前站点尚未支持。");
			const source = adapter.read({
				hash: location.hash,
				document
			});
			const branches = source.roots.filter((root) => !OVERVIEW.test(root.title)).map(collectBranch);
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
				setTimeout(() => URL.revokeObjectURL(url), 3e3);
			}
		} catch (error) {
			alert(`导出工时表失败：${error.message}`);
		}
	}
	GM_registerMenuCommand("导出 Excel 工时表", exportTimesheet);
})();
