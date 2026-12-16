import { zip } from "./zip.js";

const FIRST_TASK_ROW = 4;
const DEV_SUMMARY_COLUMNS = "BCDEFGKLM";
const QA_SUMMARY_COLUMNS = "BCDEFGHIJ";

const XML_DECLARATION = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const SHEET_NS = "http://schemas.openxmlformats.org/spreadsheetml/2006/main";
const REL_NS = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
const PACKAGE_REL_NS = "http://schemas.openxmlformats.org/package/2006/relationships";
const STYLE = { body: 1, page: 2, hours: 3, title: 4, section: 5 };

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
  return { widths, lastRow, cells: new Map(), merges: [] };
}

function set(sheet, address, value, style = STYLE.body) {
  sheet.cells.set(address, { value, style });
}

function merge(sheet, from, to, label, style) {
  if (from !== to) sheet.merges.push(`${from}:${to}`);
  if (label !== undefined) set(sheet, from, label, style);
}

function heading(sheet, row, title, style = STYLE.section) {
  const lastColumn = String.fromCharCode(64 + sheet.widths.length);
  merge(sheet, `A${row}`, `${lastColumn}${row}`, title, style);
}

function writeTasks(sheet, tasks, groupNumbering) {
  let row = FIRST_TASK_ROW;
  let moduleNumber = 1;
  for (const [module, moduleTasks] of groups(tasks, task => task.module)) {
    const moduleStart = row;
    for (const [detail, detailTasks] of groups(moduleTasks, task => task.detail)) {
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
  for (const col of columns) {
    set(sheet, `${col}${row}`, null, STYLE.hours);
  }
}

function setHourInputs(sheet, columns, taskEnd) {
  for (const col of columns) {
    for (let row = FIRST_TASK_ROW; row <= taskEnd; row++) {
      set(sheet, `${col}${row}`, null, STYLE.hours);
    }
  }
}

function buildSheets(title, tasks) {
  const last = FIRST_TASK_ROW + tasks.length - 1;
  const summary = last + 1;
  const names = summary + 1;
  // 合并多个目录后，模块细节可能包含多级路径。
  const detailWidth = tasks.reduce((width, { detail }) => {
    const units = detail.replace(/[^\x00-\x7F]/g, "xx").length;
    return Math.max(width, Math.min(64, units + 2));
  }, 28);
  const dev = makeSheet([21, 28, detailWidth, 41, 17, 17, 22, 22, 22, 22, 17, 17, 22], summary + 6);
  const qa = makeSheet([21, 28, detailWidth, 41, 24, 17, 19, 17, 19, 24], summary + 4);
  const footer = `${title} 版本开发    工时：**/人    预计开发完成时间 ** 天`
    + "    提测时间 ____-__-__    上线时间 ____-__-__";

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
    set(dev, `${column}3`, ["负责人员", "工时（小时）", "AI配合工时（小时）"][i % 3]);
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
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "")
    .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function cellXml(address, { value, style } = { value: null, style: STYLE.body }) {
  const cell = `<c r="${address}" s="${style}"`;
  if (value === null) return `${cell}/>\n`;
  if (typeof value === "number") return `${cell}><v>${value}</v></c>\n`;
  return `${cell} t="inlineStr"><is><t xml:space="preserve">${xmlText(value)}</t></is></c>\n`;
}

function worksheetXml(sheet) {
  const columns = sheet.widths.map((width, i) =>
    `<col min="${i + 1}" max="${i + 1}" width="${width}" customWidth="1"/>`).join("");
  const rows = Array.from({ length: sheet.lastRow }, (_, i) => {
    const row = i + 1;
    const height = [32.1, 24, 24][i] ?? (row === sheet.lastRow ? 26.1 : 23.1);
    const cells = sheet.widths.map((_, col) => {
      const address = `${String.fromCharCode(65 + col)}${row}`;
      return cellXml(address, sheet.cells.get(address));
    }).join("");
    return `<row r="${row}" ht="${height}" customHeight="1">${cells}</row>`;
  }).join("");
  const merges = sheet.merges.map(ref => `<mergeCell ref="${ref}"/>`).join("");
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
  const border = ["left", "right", "top", "bottom"].map(edge =>
    `<${edge} style="thin"><color rgb="FF000000"/></${edge}>`).join("");
  const formats = [
    [0, 0, "center"], [0, 0, "left"], [0, 2, "center"],
    [1, 0, "center"], [2, 0, "center"],
  ].map(([fontId, numFmtId, alignment]) =>
    `<xf numFmtId="${numFmtId}" fontId="${fontId}" fillId="0" borderId="1" xfId="0"
        applyNumberFormat="1" applyFont="1" applyBorder="1" applyAlignment="1">
        <alignment horizontal="${alignment}" vertical="center" wrapText="1"/>
      </xf>`).join("");
  return `${XML_DECLARATION}<styleSheet xmlns="${SHEET_NS}">
      <fonts count="3">
        <font><sz val="11"/><name val="Microsoft YaHei"/></font>
        <font><b/><sz val="14"/><name val="Microsoft YaHei"/></font>
        <font><b/><sz val="11"/><name val="Microsoft YaHei"/></font>
      </fonts>
      <fills count="2"><fill><patternFill patternType="none"/></fill>
        <fill><patternFill patternType="gray125"/></fill></fills>
      <borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border>
        <border>${border}<diagonal/></border></borders>
      <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
      <cellXfs count="6"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
        ${formats}</cellXfs>
      <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
    </styleSheet>`;
}

function workbookParts(dev, qa) {
  const relationships = entries =>
    `${XML_DECLARATION}<Relationships xmlns="${PACKAGE_REL_NS}">${entries.map(([id, type, target]) =>
        `<Relationship Id="rId${id}" Type="${REL_NS}/${type}" Target="${target}"/>`).join("")}</Relationships>`;
  const contentType = (path, type) =>
    `<Override PartName="/xl/${path}" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.${type}+xml"/>`;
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
    "_rels/.rels": relationships([[1, "officeDocument", "xl/workbook.xml"]]),
    "xl/_rels/workbook.xml.rels": relationships([
      [1, "worksheet", "worksheets/sheet1.xml"],
      [2, "worksheet", "worksheets/sheet2.xml"],
      [3, "styles", "styles.xml"],
    ]),
    "xl/workbook.xml": `${XML_DECLARATION}<workbook xmlns="${SHEET_NS}" xmlns:r="${REL_NS}">
        <bookViews><workbookView/></bookViews>
        <sheets><sheet name="研发" sheetId="1" r:id="rId1"/>
          <sheet name="测试" sheetId="2" r:id="rId2"/></sheets>
      </workbook>`,
    "xl/styles.xml": stylesXml(),
    "xl/worksheets/sheet1.xml": worksheetXml(dev),
    "xl/worksheets/sheet2.xml": worksheetXml(qa),
  };
}

function createWorkbook({ title, tasks }) {
  return zip(workbookParts(...buildSheets(title, tasks)));
}

export { createWorkbook };
