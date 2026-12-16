const XLSX_TYPE = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

function crc32(data) {
  let crc = 0xffffffff;
  for (const byte of data) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) {
      crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

// XLSX 由多个 XML 文件组成。使用 ZIP 的存储模式，避免依赖外部压缩库。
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

    const file = new DataView(new ArrayBuffer(30));
    file.setUint32(0, 0x04034b50, true);
    file.setUint16(4, 20, true);
    file.setUint16(12, 33, true); // DOS 日期 1980-01-01
    file.setUint32(14, checksum, true);
    file.setUint32(18, data.length, true);
    file.setUint32(22, data.length, true);
    file.setUint16(26, name.length, true);
    local.push(file.buffer, name, data);

    const entry = new DataView(new ArrayBuffer(46));
    entry.setUint32(0, 0x02014b50, true);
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
  const end = new DataView(new ArrayBuffer(22));
  const count = central.length / 2;
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, count, true);
  end.setUint16(10, count, true);
  end.setUint32(12, centralLength, true);
  end.setUint32(16, localLength, true);
  return new Blob([...local, ...central, end.buffer], { type: XLSX_TYPE });
}

export { zip };
