# Adam Map

<p align="center">
  <img src="public/logo-128.png" width="96" alt="Adam Map logo">
</p>

<h3 align="center">Trích xuất dữ liệu Google Maps cục bộ</h3>

<p align="center">
  Tìm địa điểm theo từ khóa, tỉnh/thành phố và phường/xã; cuộn danh sách tự động,
  thu thập dữ liệu tại máy và xuất kết quả để dùng ngay.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Chrome-MV3-4285F4?logo=googlechrome&logoColor=white" alt="Chrome MV3">
  <img src="https://img.shields.io/badge/Local--first-no%20cloud-16A34A" alt="Local first">
  <img src="https://img.shields.io/badge/Version-1.0.68-F5B800" alt="Version 1.0.68">
</p>

**Bản phát hành hiện tại: 1.0.68 — Local Full.** Adam Map là extension Chrome
chuyên cho Google Maps; bộ công cụ web tổng quát được tách sang dự án
`Adam Ultimate Tools`.

Adam Map is a local-first Chrome MV3 extension focused on collecting place
data from Google Maps. The full general-purpose tool suite now lives in the
separate `Adam Ultimate Tools` project.

## Minh họa

### Màn hình thu thập

![Adam Map — màn hình tìm kiếm và tiến trình](public/guide-quick-start.png)

### Hướng dẫn lần đầu

![Adam Map — hướng dẫn sử dụng](public/map-first-run-tutorial.png)

Logo Adam Map dùng chữ A biến tấu, ghim bản đồ màu coral và nền navy đồng bộ
với hệ sinh thái Adam.

## What is included

- Google Maps place extraction
- Maps-specific source workflow with live Google Maps tab status
- Keyword + area + market search (for example, “tiệm vàng” + “Hà Nội” + “Việt Nam”)
- Expanded Vietnam area suggestions and a free-typing market field with country suggestions
- Automatic result-list scrolling and deduplication to discover Google Maps
  place URLs in the selected area
- Detail extraction reuses the original Ultimate Web Scraper Google Maps
  `pageExtractor` runner (`EXTRACT_PAGES_GOOGLE_MAPS`) for each discovered
  place URL
- Optional place-image collection checkbox; image extraction is off by default
  to keep runs lighter and faster
- Place name, category, address, phone, website, rating, review count, opening
  status, hours, coordinates, place id/cid, images, description, Maps URL, raw
  text fallback, and collection date when Google Maps exposes them
- A locally bundled Hanoi Maps sample table that replaces the old generic
  products and customer-review demo
- Local data table with filtering, sorting, review, and deduplication
- A return button from the data table back to the Maps collection screen
- CSV, JSON, Excel, and clipboard export
- All extension-level paid gates enabled locally
- Built-in `VI / EN` interface toggle, with Vietnamese selected by default
- Contextual tooltips for mouse and keyboard users
- Google Maps opens automatically when the side panel starts
- The Home, What's New, Recipes, Configuration, and Faster Extraction routes
  are removed from the Adam Map workflow
- A visible-page sign-in assistant that sends users only to Google's official
  sign-in page and never reads credentials
- Six-step first-run tutorial with an auto-open on/off switch and a permanent
  replay button
- Illustrated bilingual Maps guide and troubleshooting
- Separate top status dock and spaced support controls to prevent overlap

## What was removed

- Registration and sign-in flows
- User accounts, workspaces, subscriptions, license keys, and device management
- Cloud runs, schedules, dashboards, Claude connection, and vendor integrations
- Billing/Stripe UI, upsells, vendor analytics, vendor API calls, Chrome Store
  auto-update metadata, and the vendor uninstall callback
- General list/page scraping, sitemap, email, social-link, Shopify, generic
  image downloader, and generic text extraction from the Adam Map interface
- The generic Recipes, What's New, and Faster Extraction screens from the
  original product UI

## Google Maps extraction flow

1. Adam Map opens a Google Maps search from the keyword, area, and market fields.
2. The Maps content script scrolls the visible result list until Google Maps
   stops loading more items or shows the end-of-list marker.
3. The side panel passes the discovered place URLs to the original
   `pageExtractor` Google Maps runner.
4. The runner opens the place URLs in background tabs, reads Google Maps detail
   selectors, stores the rows in IndexedDB, and reports progress back to Adam
   Map.
5. If the runner cannot start, Adam Map falls back to saving the list-card data
   already collected from Google Maps, so the run does not lose all results.

The Google sign-in assistant only checks whether the Maps page visibly shows a
Google account control or a Sign in control. Authentication remains entirely
on Google. The extension never reads login cookies, passwords, or form fields.

`local-only.js` blocks the former vendor backend and analytics hosts without
blocking Google Maps.

## Install

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select this `Adam Map` folder.
5. Pin Adam Map and grant site access when Chrome asks for it.

Do not load the original Chrome Store extension at the same time while
testing, otherwise both side-panel actions may look similar.

## Quyền riêng tư và giới hạn

- Không có đăng ký, tài khoản, thuê bao hoặc máy chủ trung gian.
- Dữ liệu được lưu cục bộ trong Chrome/IndexedDB trên máy người dùng.
- Adam Map không đọc mật khẩu, cookie hay thông tin đăng nhập Google.
- Tính năng email chỉ quét địa chỉ công khai trên website/liên kết công khai
  khi người dùng chủ động bật.
- Kết quả Google Maps phụ thuộc vào danh sách mà Google hiển thị, khu vực,
  trạng thái đăng nhập và giới hạn phân trang của Google Maps. Ứng dụng có
  cơ chế tách phường/xã, chống trùng và checkpoint để giảm thiếu dữ liệu nhưng
  không thể bảo đảm Google cung cấp mọi địa điểm.

## Liên kết Adam

- [Facebook cá nhân](https://www.facebook.com/tuanvuonghoang)
- [Cộng đồng Facebook](https://www.facebook.com/groups/931272648865049)
- [GitHub Adam Wang](https://github.com/adamwang99)

## Đóng góp và báo lỗi

Vui lòng mở **Issue** kèm phiên bản Chrome, phiên bản Adam Map, từ khóa/khu
vực đã chọn và ảnh chụp trạng thái tiến trình. Không gửi thông tin đăng nhập,
cookie hoặc dữ liệu riêng tư lên issue.

## Rebuild and verify

```sh
node tools/patch-bundles.mjs
python3 tools/build-icons.py
node tools/verify-local.mjs
node --check local-only.js
node --check map-mode.js
node --check maps-assistant.js
node --check sidepanel.bundle.js
node --check table.bundle.js
node --check background.bundle.js
```

The generated logo source is in `assets/brand/adam-map-logo-v3.png`. It uses the
Adam-family navy tile, cyan transformed A, and coral map pin. Chrome icon sizes
are generated into `public/`. The guide artwork is
`public/map-first-run-tutorial.png`.

## Privacy boundary

Blocked vendor hosts:

- `api.pandaextract.com`
- `pandaextract.com`
- `cloud-api.ultimatewebscraper.com`
- `cloud.ultimatewebscraper.com`
- `us.i.posthog.com`
- `us.posthog.com`
- `app.posthog.com`
- `ultimatewebscraper.featurebase.app`
- `buy.stripe.com`
- `stripe.com`
- `chromewebstore.google.com`
- `forms.gle`

Google Maps and user-initiated Google sign-in remain available so the local
Maps extraction workflow can work.
