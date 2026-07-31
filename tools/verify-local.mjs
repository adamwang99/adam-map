import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const manifest = JSON.parse(read("manifest.json"));
const sidepanel = read("sidepanel.bundle.js");
const table = read("table.bundle.js");
const background = read("background.bundle.js");
const localOnly = read("local-only.js");
const i18n = read("i18n.js");
const mapMode = read("map-mode.js");
const sampleData = read("281.bundle.js");
const retiredRuntimeHosts = [
  "api.pandaextract.com",
  "pandaextract.com",
  "cloud-api.ultimatewebscraper.com",
  "cloud.ultimatewebscraper.com",
  "us.i.posthog.com",
  "us.posthog.com",
  "app.posthog.com",
  "buy.stripe.com",
];
const locales = fs
  .readdirSync(path.join(root, "_locales"))
  .map((locale) =>
    JSON.parse(read(path.join("_locales", locale, "messages.json"))),
  );

const checks = [
  [manifest.name === "__MSG_extension_name__", "manifest keeps localized name"],
  [manifest.version === "1.0.60", "manifest has Adam Map version"],
  [manifest.default_locale === "vi", "Vietnamese is the manifest default"],
  [!("key" in manifest), "Chrome Store signing key removed"],
  [!("update_url" in manifest), "Chrome Store updater removed"],
  [read("sidepanel.html").includes("local-only.js"), "side panel loads local guard"],
  [read("table.html").includes("local-only.js"), "data table loads local guard"],
  [
    read("sidepanel.html").includes("i18n.js") &&
      read("table.html").includes("i18n.js"),
    "side panel and data table load the language toggle",
  ],
  [
    read("sidepanel.html").includes("map-mode.js") &&
      fs.existsSync(path.join(root, "map-mode.js")),
    "side panel loads Google Maps-only mode",
  ],
  [
    Array.isArray(manifest.host_permissions) &&
      manifest.host_permissions.includes("https://www.google.com/maps/*") &&
      manifest.content_scripts?.some((entry) =>
        entry.js?.includes("maps-assistant.js"),
      ),
    "Google Maps login assistant is declared",
  ],
  [
    i18n.includes('DEFAULT_LANGUAGE = "vi"') &&
      i18n.includes("data-adam-map-language-switch") &&
      i18n.includes("setLanguage"),
    "Vietnamese-default VI/EN runtime is present",
  ],
  [
    fs.existsSync(path.join(root, "assets", "brand", "adam-map-logo-v3.png")),
    "Adam-family map logo source exists",
  ],
  [
    localOnly.includes("data-adam-map-tooltip") &&
      localOnly.includes("tooltipRules") &&
      localOnly.includes("focusin"),
    "hover and keyboard tooltips are present",
  ],
  [
    localOnly.includes("data-adam-map-guide-dialog") &&
      localOnly.includes("map-first-run-tutorial.png") &&
      fs.existsSync(path.join(root, "public", "map-first-run-tutorial.png")),
    "illustrated Google Maps guide is present",
  ],
  [
    mapMode.includes("TUTORIAL_ENABLED_KEY") &&
      mapMode.includes("TUTORIAL_COMPLETED_KEY") &&
      mapMode.includes("openMapsTab") &&
      mapMode.includes("hiddenTools"),
    "first-run tutorial and Maps-only controls are present",
  ],
  [
    mapMode.includes("data-adam-map-top-dock") &&
      mapMode.includes("data-adam-map-support-dock") &&
      mapMode.includes("data-adam-map-workflow-hero"),
    "non-overlapping top/support docks and Maps workflow are present",
  ],
  [
    mapMode.includes("data-adam-map-collector-form") &&
      mapMode.includes("adamMapPendingSearch") &&
      mapMode.includes("renderStandaloneCollectorShell") &&
      mapMode.includes("Google Maps results"),
    "side panel opens directly into keyword and area collection",
  ],
  [
    mapMode.includes("Stable mode: do not hand the run to the generic page-detail extractor") &&
      mapMode.includes("Detail pages are read in separate inactive tabs") &&
      mapMode.includes("chrome.tabs.create({ url, active: false })") &&
      mapMode.includes("runIsolatedDetailExtraction") &&
      mapMode.includes("google_maps_batch") &&
      mapMode.includes("handleNativeAutomationMessage") &&
      mapMode.includes("localizeMapTableColumns") &&
      mapMode.includes("loadNativePreviewRows") &&
      mapMode.includes("runner: \"isolated\"") &&
      read("maps-assistant.js").includes('status: "completed"'),
    "Maps list collector and isolated detail runner are present without live-table append events",
  ],
  [
    mapMode.includes("includeImagesLabel") &&
      mapMode.includes('name="include_images"') &&
      mapMode.includes("placeImages: result.includeImages === true") &&
      read("maps-assistant.js").includes("includeImages: includeImages === true"),
    "optional Google Maps image collection toggle is wired through",
  ],
  [
    mapMode.includes('"rating_count"') &&
      mapMode.includes('"coordinates"') &&
      mapMode.includes('"place_id"') &&
      read("maps-assistant.js").includes("business_status") &&
      read("maps-assistant.js").includes("rating_count"),
    "fallback Maps columns match the source detail extractor shape",
  ],
  [
    read("maps-assistant.js").includes("runCollection") &&
      read("maps-assistant.js").includes("forceScrollResults") &&
      read("maps-assistant.js").includes("isMapsPlaceDetailPanelOpen") &&
      read("maps-assistant.js").includes("dismissMapsPlaceDetailPanel") &&
      read("maps-assistant.js").includes("reachedEndOfMapsList") &&
      read("maps-assistant.js").includes("adamMapLatestResults") &&
      read("maps-assistant.js").includes("needs_login"),
    "Maps tab auto-scroll and local result handoff are present",
  ],
  [
    mapMode.includes("vietnamRegionOptions") &&
      mapMode.includes("Bình Dương") &&
      mapMode.includes("countryCities") &&
      mapMode.includes('name="market"') &&
      mapMode.includes('name="ward"'),
    "country-first area and ward inputs are present",
  ],
  [
    localOnly.includes("data-adam-map-return-button") &&
      localOnly.includes("Back to Maps collection"),
    "data table has a return-to-collector button",
  ],
  [
    sampleData.includes("adam-map-google-maps-v1") &&
      sampleData.includes("Dữ liệu mẫu Google Maps • Hà Nội") &&
      sampleData.includes("Ngọ Minh Tailor Hanoi") &&
      !sampleData.includes("Sample Customer Reviews") &&
      !sampleData.includes("Sarah Johnson"),
    "bundled sample is locally stored Google Maps data",
  ],
  [
    read("maps-assistant.js").includes("hasSignInControl") &&
      read("maps-assistant.js").includes("Adam Map never reads") &&
      read("maps-assistant.js").includes("Adam Map không đọc"),
    "non-invasive Google sign-in prompt is present",
  ],
  [sidepanel.includes('proSource:"local"'), "side panel is permanently full"],
  [table.includes('proSource:"local"'), "data table is permanently full"],
  [
    sidepanel.includes('api_host:"https://offline.invalid",disabled:!0'),
    "side-panel analytics disabled",
  ],
  [
    table.includes('api_host:"https://offline.invalid",disabled:!0'),
    "data-table analytics disabled",
  ],
  [
    !sidepanel.includes('apiKey:"phc_') && !table.includes('apiKey:"phc_'),
    "analytics key removed",
  ],
  [
    !sidepanel.includes('"eyJwIjoiSFMyNTYi') &&
      !table.includes('"eyJwIjoiSFMyNTYi'),
    "vendor signature removed",
  ],
  [!sidepanel.includes('[{id:"cloud",icon:cu,label:"CLOUD"}'), "cloud tab removed"],
  [!background.includes("setUninstallURL"), "vendor uninstall callback removed"],
  [localOnly.includes("BLOCKED_HOSTS"), "vendor network guard is present"],
  [
    locales.length > 0 &&
      locales.every((messages) => messages.extension_name.message === "Adam Map"),
    "all bundled locales renamed",
  ],
  [
    retiredRuntimeHosts.every(
      (host) =>
        !sidepanel.includes(host) &&
        !table.includes(host) &&
        !background.includes(host),
    ),
    "retired vendor hosts absent from executable bundles",
  ],
  [
    [16, 32, 48, 128, 256].every((size) =>
      fs.existsSync(path.join(root, "public", `logo-${size}.png`)),
    ),
    "all Chrome icon sizes exist",
  ],
];

let failed = false;
for (const [ok, label] of checks) {
  console.log(`${ok ? "PASS" : "FAIL"}  ${label}`);
  if (!ok) failed = true;
}

if (failed) process.exitCode = 1;
