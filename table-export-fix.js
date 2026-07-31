// Excel compatibility for Vietnamese regional settings.
// The bundled table exporter emits comma-separated CSV. Excel in many
// Vietnamese locales expects semicolons, so adapt only CSV blobs at download
// time while preserving quoted commas inside cell values.
(function () {
  const NativeBlob = window.Blob;
  const NativeAnchorClick = HTMLAnchorElement.prototype.click;

  const normalizeFilename = (value) => {
    if (!value) return value;
    return String(value)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/gi, "d")
      .replace(/[^a-zA-Z0-9._-]+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
  };

  const commaToSemicolon = (csv) => {
    let out = "";
    let quoted = false;
    for (let i = 0; i < csv.length; i += 1) {
      const char = csv[i];
      if (char === '"') {
        if (quoted && csv[i + 1] === '"') {
          out += '""';
          i += 1;
        } else {
          quoted = !quoted;
          out += char;
        }
      } else if (char === "," && !quoted) {
        out += ";";
      } else {
        out += char;
      }
    }
    return out;
  };

  const semicolonToTabs = (csv) => {
    let out = "";
    let quoted = false;
    for (let i = 0; i < csv.length; i += 1) {
      const char = csv[i];
      if (char === '"') {
        if (quoted && csv[i + 1] === '"') { out += '""'; i += 1; }
        else { quoted = !quoted; out += char; }
      } else if (char === ";" && !quoted) out += "\t";
      else out += char;
    }
    return out;
  };

  // Use a real subclass so bundled code that captures/constructs Blob keeps
  // native semantics (instanceof, size, slice) while the CSV branch remains
  // guaranteed to run in Chrome and Excel.
  window.Blob = class AdamMapBlob extends NativeBlob {
    constructor(parts, options) {
    const type = String(options?.type || "").toLowerCase();
    if (type.includes("text/csv") && Array.isArray(parts)) {
      const content = parts
        .filter((part) => typeof part === "string")
        .join("")
        .replace(/^\ufeff/, "");
      // Excel macOS reliably opens Unicode tab-delimited text as UTF-16LE.
      const normalized = semicolonToTabs(commaToSemicolon(content));
      const bytes = new Uint8Array(2 + normalized.length * 2);
      bytes[0] = 0xff; bytes[1] = 0xfe;
      for (let index = 0; index < normalized.length; index += 1) {
        const code = normalized.charCodeAt(index);
        bytes[2 + index * 2] = code & 0xff;
        bytes[3 + index * 2] = code >> 8;
      }
      super([bytes], { ...options, type: "text/csv;charset=utf-16le" });
      return;
    }
    super(parts, options);
  }
  };

  // The native exporter sets the filename immediately before calling click().
  HTMLAnchorElement.prototype.click = function () {
    if (this.download) this.download = normalizeFilename(this.download);
    return NativeAnchorClick.call(this);
  };
})();
