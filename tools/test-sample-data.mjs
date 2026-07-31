import assert from "node:assert/strict";

const modules = {};
globalThis.self = {
  webpackChunkultimate_web_scraper: [],
};
self.webpackChunkultimate_web_scraper.push = ([, definitions]) => {
  Object.assign(modules, definitions);
};

await import(`../281.bundle.js?test=${Date.now()}`);

const state = {
  automations: [{ id: "legacy-automation", type: "sample" }],
  tables: [
    {
      id: "legacy-table",
      name: "Sample Customer Reviews",
      metadata: { isSampleData: true },
    },
  ],
  rows: [],
};

const db = {
  async getAllTableData() {
    return state.tables;
  },
  async getAllAutomations({ type } = {}) {
    return type
      ? state.automations.filter((automation) => automation.type === type)
      : state.automations;
  },
  async deleteAutomation(id) {
    state.automations = state.automations.filter(
      (automation) => automation.id !== id,
    );
  },
  async deleteTableData(id) {
    state.tables = state.tables.filter((table) => table.id !== id);
  },
  async createAutomation(automation) {
    state.automations.push({ id: "adam-map-sample-automation", ...automation });
    return "adam-map-sample-automation";
  },
  async createTableData(table) {
    state.tables.push({ id: "adam-map-sample-table", ...table });
    return "adam-map-sample-table";
  },
  async storeTableRow(row) {
    state.rows.push(row);
  },
};

const webpack = (id) => {
  assert.equal(id, 750);
  return { db };
};
webpack.d = (exports, definitions) => {
  for (const [name, getter] of Object.entries(definitions)) {
    Object.defineProperty(exports, name, { enumerable: true, get: getter });
  }
};

const exports = {};
modules[281]({}, exports, webpack);
await exports.sampleDataInitializer.initializeSampleData();

assert.equal(state.automations.length, 1);
assert.equal(state.tables.length, 1);
assert.equal(state.rows.length, 8);
assert.equal(state.tables[0].name, "Dữ liệu mẫu Google Maps • Hà Nội");
assert.equal(state.tables[0].metadata.extractionType, "google_maps");
assert.equal(state.rows[0].data.place_name, "Ngọ Minh Tailor Hanoi");
assert.match(state.rows[0].data.google_maps_url, /^https:\/\/www\.google\.com\/maps/);

await exports.sampleDataInitializer.initializeSampleData();
assert.equal(state.tables.length, 1);
assert.equal(state.rows.length, 8);

console.log("PASS  legacy sample migrated to one local Google Maps table");
console.log("PASS  eight Google Maps sample rows seeded without duplication");
