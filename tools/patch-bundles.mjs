import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const transformFile = (relativePath, transforms) => {
  const target = path.join(projectRoot, relativePath);
  let source = fs.readFileSync(target, "utf8");

  for (const { label, from, to } of transforms) {
    const count = source.split(from).length - 1;
    if (count === 0 && source.includes(to)) continue;
    if (count !== 1) {
      throw new Error(`${relativePath}: ${label} expected once, found ${count}`);
    }
    source = source.replace(from, to);
  }

  source = source
    .replaceAll("Ultimate Web Scraper", "Adam Map")
    .replaceAll("Panda Extract Logo", "Adam Map Logo")
    .replaceAll(
      'apiKey:"phc_k9Cv9VGCQCvHLdffgQUQrljroAB4UCYunFgtO094nAI"',
      'apiKey:""',
    )
    .replace(
      /"eyJwIjoiSFMyNTYiLCJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+"/g,
      '"adam-map-local"',
    )
    .replaceAll('children:"PRO"', 'children:"FULL"')
    .replaceAll(
      'children:"Data extraction, simplified"',
      'children:"Local data extraction, simplified"',
    );

  const retiredOrigins = [
    "https://api.pandaextract.com",
    "https://pandaextract.com",
    "https://cloud-api.ultimatewebscraper.com",
    "https://cloud.ultimatewebscraper.com",
    "https://ultimatewebscraper.featurebase.app",
    "https://us.i.posthog.com",
    "https://us.posthog.com",
    "https://app.posthog.com",
    "https://buy.stripe.com",
    "https://chromewebstore.google.com",
    "https://forms.gle",
  ];
  for (const origin of retiredOrigins) {
    source = source.replaceAll(origin, "https://offline.invalid");
  }

  fs.writeFileSync(target, source);
};

transformFile("sidepanel.bundle.js", [
  {
    label: "local full feature defaults",
    from: 'Hu={isClipboardProOnly:!0,upsellVariant:"d",checkoutCatalog:"v2_2026",freeDailyExportLimit:1}',
    to: 'Hu={isClipboardProOnly:!1,upsellVariant:"local",checkoutCatalog:"local",freeDailyExportLimit:999999}',
  },
  {
    label: "offline user initialization",
    from: "await ee(),await te(),await re(),F().catch((e=>{}))",
    to: "await ee(),await te(),i(!0),D(!0,!1)",
  },
  {
    label: "always-full user context",
    from: "const se={isPro:t,proSource:n,isLoading:d,",
    to: 'const se={isPro:!0,proSource:"local",isLoading:!1,',
  },
  {
    label: "remove license state semantics",
    from: "isAnonymous:!t&&!!g,hasValidLicense:t&&x&&!k,needsLicenseValidation:x&&!L",
    to: "isAnonymous:!1,hasValidLicense:!0,needsLicenseValidation:!1",
  },
  {
    label: "disable cloud auth bootstrap",
    from: '(0,s.useEffect)((()=>{(async()=>{try{await Pu.initAuth(),Pu.isAuthenticated()&&await _()}catch(e){await Pu.clearAuthToken(),n(!1),o(null)}finally{l(!1)}})()}),[])',
    to: "(0,s.useEffect)((()=>{l(!1)}),[])",
  },
  {
    label: "anonymous auth context",
    from: "const C={isAuthenticated:r,user:a,loading:i,error:c,",
    to: "const C={isAuthenticated:!1,user:null,loading:!1,error:null,",
  },
  {
    label: "remove cloud top navigation",
    from: '[{id:"cloud",icon:cu,label:"CLOUD"},{id:"data",icon:J,label:"DATA"}]',
    to: '[{id:"data",icon:J,label:"DATA"}]',
  },
  {
    label: "remove cloud route action",
    from: ':"cloud"===e&&chrome.tabs.create({url:Pu.getFrontendUrl()})',
    to: ':void 0',
  },
  {
    label: "disable side-panel analytics",
    from: 'uk={api_host:"https://us.i.posthog.com",capture_exceptions:!1,capture_pageview:!1,autocapture:!1,disable_external_dependency_loading:!0,disable_session_recording:!0,persistence:"localStorage",debug:!1}',
    to: 'uk={api_host:"https://offline.invalid",disabled:!0,opt_out_capturing_by_default:!0,capture_exceptions:!1,capture_pageview:!1,autocapture:!1,disable_external_dependency_loading:!0,disable_session_recording:!0,persistence:"memory",debug:!1}',
  },
]);

transformFile("table.bundle.js", [
  {
    label: "local full feature defaults",
    from: 'ac={isClipboardProOnly:!0,upsellVariant:"d",checkoutCatalog:"v2_2026",freeDailyExportLimit:1}',
    to: 'ac={isClipboardProOnly:!1,upsellVariant:"local",checkoutCatalog:"local",freeDailyExportLimit:999999}',
  },
  {
    label: "offline user initialization",
    from: "await ee(),await te(),await re(),D().catch((e=>{}))",
    to: "await ee(),await te(),s(!0),M(!0,!1)",
  },
  {
    label: "always-full user context",
    from: "const oe={isPro:t,proSource:n,isLoading:u,",
    to: 'const oe={isPro:!0,proSource:"local",isLoading:!1,',
  },
  {
    label: "remove license state semantics",
    from: "isAnonymous:!t&&!!h,hasValidLicense:t&&w&&!k,needsLicenseValidation:w&&!j",
    to: "isAnonymous:!1,hasValidLicense:!0,needsLicenseValidation:!1",
  },
  {
    label: "disable cloud auth bootstrap",
    from: '(0,o.useEffect)((()=>{(async()=>{try{await yw.initAuth(),yw.isAuthenticated()&&await E()}catch(e){await yw.clearAuthToken(),n(!1),i(null)}finally{l(!1)}})()}),[])',
    to: "(0,o.useEffect)((()=>{l(!1)}),[])",
  },
  {
    label: "anonymous auth context",
    from: "const C={isAuthenticated:r,user:a,loading:s,error:c,",
    to: "const C={isAuthenticated:!1,user:null,loading:!1,error:null,",
  },
  {
    label: "disable data-table analytics",
    from: 'options:{api_host:"https://us.i.posthog.com",capture_exceptions:!1,capture_pageview:!1,autocapture:!1,disable_external_dependency_loading:!0,disable_session_recording:!0,persistence:"localStorage"}',
    to: 'options:{api_host:"https://offline.invalid",disabled:!0,opt_out_capturing_by_default:!0,capture_exceptions:!1,capture_pageview:!1,autocapture:!1,disable_external_dependency_loading:!0,disable_session_recording:!0,persistence:"memory"}',
  },
]);

transformFile("background.bundle.js", [
  {
    label: "remove vendor uninstall callback",
    from: 'const e="https://cloud.ultimatewebscraper.com/uninstall";chrome.runtime.setUninstallURL(e,(()=>{chrome.runtime.lastError})),new c',
    to: "new c",
  },
]);

const localesRoot = path.join(projectRoot, "_locales");
for (const locale of fs.readdirSync(localesRoot)) {
  const messagesPath = path.join(localesRoot, locale, "messages.json");
  const messages = JSON.parse(fs.readFileSync(messagesPath, "utf8"));
  messages.extension_name.message = "Adam Map";
  if (locale === "en") {
    messages.extension_description.message =
      "Extract lists, pages, maps, text, images, emails and links locally with full features and no account.";
  }
  if (locale === "vi") {
    messages.extension_description.message =
      "Trích xuất danh sách, trang, bản đồ, văn bản, hình ảnh, email và liên kết ngay trên máy, đầy đủ tính năng và không cần tài khoản.";
  }
  fs.writeFileSync(messagesPath, `${JSON.stringify(messages, null, 2)}\n`);
}

console.log("Adam Map bundle patches are applied.");
