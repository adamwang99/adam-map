(() => {
  "use strict";

  const STORAGE_KEY = "adamMapLanguage";
  const DEFAULT_LANGUAGE = "vi";
  const textSources = new WeakMap();
  const attributeSources = new WeakMap();

  const translations = new Map(
    Object.entries({
      "LOCAL • FULL": "CỤC BỘ • ĐẦY ĐỦ",
      FULL: "ĐẦY ĐỦ",
      "Local data extraction, simplified": "Trích xuất dữ liệu cục bộ, thật đơn giản",
      "What's New": "Có gì mới",
      Settings: "Cài đặt",
      "Table settings": "Cài đặt bảng",
      "Reset all": "Đặt lại tất cả",
      "CLEAN UP DATA": "DỌN DẸP DỮ LIỆU",
      "Remove empty rows": "Xóa dòng trống",
      "Hide rows that have no data": "Ẩn các dòng không có dữ liệu",
      "Remove empty columns": "Xóa cột trống",
      "Hide columns that are completely blank": "Ẩn các cột hoàn toàn trống",
      "Remove identical columns": "Xóa cột giống hệt",
      "Hide columns where every row has the same value": "Ẩn cột có cùng giá trị ở mọi dòng",
      "Remove duplicate columns": "Xóa cột trùng lặp",
      "Hide columns that repeat another column's data": "Ẩn cột lặp lại dữ liệu của cột khác",
      "Hide sparse columns": "Ẩn cột thưa dữ liệu",
      "Hide if more than": "Ẩn nếu lớn hơn",
      "% empty": "% trống",
      "LAYOUT": "BỐ CỤC",
      "Show fullest columns first": "Hiển thị cột đầy đủ nhất trước",
      "Reorder columns so the most-filled appear first": "Sắp xếp để cột có nhiều dữ liệu hiển thị trước",
      "Show debug columns": "Hiển thị cột gỡ lỗi",
      "Reveal hidden raw JSON-LD & technical columns from Automatic Extraction": "Hiện JSON-LD thô và cột kỹ thuật từ trích xuất tự động",
      "IMAGES": "HÌNH ẢNH",
      "Include images": "Bao gồm hình ảnh",
      "Display images in the table. Off removes image columns from the table and exports.": "Hiển thị hình ảnh trong bảng. Tắt sẽ xóa cột ảnh khỏi bảng và file xuất.",
      "Image preview size": "Kích thước xem trước ảnh",
      "How large thumbnails appear": "Kích thước ảnh thu nhỏ",
      "Collapse image columns": "Thu gọn cột hình ảnh",
      "Show previews only and hide the image URL columns. Exports still include them.": "Chỉ hiện ảnh xem trước và ẩn cột URL ảnh. File xuất vẫn bao gồm các cột này.",
      "Parse image lists": "Phân tích danh sách ảnh",
      "Split cells with multiple comma-separated image URLs into separate thumbnails. Off shows them as one cell.": "Tách nhiều URL ảnh trong một ô thành các ảnh riêng. Tắt sẽ hiển thị chung một ô.",
      "Settings clean, organize, and customize how your data is displayed. Your original data is never modified.": "Cài đặt giúp dọn dẹp, sắp xếp và tùy chỉnh cách hiển thị dữ liệu. Dữ liệu gốc không bao giờ bị thay đổi.",
      "Quick List Extraction": "Trích xuất nhanh danh sách",
      MENU: "TRANG CHỦ",
      DATA: "DỮ LIỆU",
      Tools: "Công cụ",
      recipes: "công thức",
      Recipes: "Công thức",
      "LIST EXTRACTOR": "TRÍCH XUẤT DANH SÁCH",
      "Extract data from lists, tables, and paginated content":
        "Trích xuất dữ liệu từ danh sách, bảng và nội dung phân trang",
      "PAGE EXTRACTOR": "TRÍCH XUẤT TRANG",
      "Bulk-extract data from a collection of similar pages":
        "Trích xuất hàng loạt từ nhiều trang có cấu trúc giống nhau",
      "IMAGE DOWNLOADER": "TẢI HÌNH ẢNH",
      "Bulk download images from any page":
        "Tải hàng loạt hình ảnh từ bất kỳ trang nào",
      "EMAIL EXTRACTOR": "TRÍCH XUẤT EMAIL",
      "Find and extract email addresses from multiple pages":
        "Tìm và trích xuất địa chỉ email từ nhiều trang",
      "SHOPIFY EXTRACTOR": "TRÍCH XUẤT SHOPIFY",
      "Extract products from any Shopify store":
        "Trích xuất sản phẩm từ cửa hàng Shopify",
      "SOCIAL LINK EXTRACTOR": "TRÍCH XUẤT LIÊN KẾT MẠNG XÃ HỘI",
      "Find social media links from multiple pages":
        "Tìm liên kết mạng xã hội từ nhiều trang",
      "PAGE TEXT EXTRACTOR": "TRÍCH XUẤT VĂN BẢN",
      "Extract clean text content and metadata from pages":
        "Trích xuất văn bản sạch và siêu dữ liệu từ trang",
      New: "Mới",
      Back: "Quay lại",
      Close: "Đóng",
      Cancel: "Hủy",
      Continue: "Tiếp tục",
      Next: "Tiếp",
      Previous: "Trước",
      Done: "Hoàn tất",
      Save: "Lưu",
      Delete: "Xóa",
      Remove: "Gỡ",
      Edit: "Sửa",
      Add: "Thêm",
      Clear: "Xóa hết",
      Reset: "Đặt lại",
      Confirm: "Xác nhận",
      Apply: "Áp dụng",
      Retry: "Thử lại",
      Loading: "Đang tải",
      "Loading...": "Đang tải...",
      Search: "Tìm kiếm",
      "Search...": "Tìm kiếm...",
      Filter: "Bộ lọc",
      Filters: "Bộ lọc",
      Columns: "Cột",
      Rows: "Dòng",
      Name: "Tên",
      Type: "Loại",
      Value: "Giá trị",
      URL: "URL",
      Selector: "Bộ chọn",
      Preview: "Xem trước",
      Options: "Tùy chọn",
      Advanced: "Nâng cao",
      General: "Chung",
      Required: "Bắt buộc",
      Optional: "Tùy chọn",
      Enabled: "Đã bật",
      Disabled: "Đã tắt",
      Yes: "Có",
      No: "Không",
      On: "Bật",
      Off: "Tắt",
      Status: "Trạng thái",
      Progress: "Tiến độ",
      Results: "Kết quả",
      Error: "Lỗi",
      Success: "Thành công",
      "No data": "Không có dữ liệu",
      "No data found": "Không tìm thấy dữ liệu",
      "No results found": "Không tìm thấy kết quả",
      "Start extraction": "Bắt đầu trích xuất",
      "Run extraction": "Chạy trích xuất",
      "Extract data": "Trích xuất dữ liệu",
      Extract: "Trích xuất",
      Stop: "Dừng",
      "Stop extraction": "Dừng trích xuất",
      "Extraction complete": "Trích xuất hoàn tất",
      "Extraction failed": "Trích xuất thất bại",
      "Preparing extraction...": "Đang chuẩn bị trích xuất...",
      "Select elements": "Chọn phần tử",
      "Select Element": "Chọn phần tử",
      "Add element": "Thêm phần tử",
      "Add field": "Thêm trường",
      "Field name": "Tên trường",
      "Element name": "Tên phần tử",
      "Current page": "Trang hiện tại",
      "Current tab": "Tab hiện tại",
      "Multiple pages": "Nhiều trang",
      "Multiple URLs": "Nhiều URL",
      "URL source": "Nguồn URL",
      Sitemap: "Sơ đồ trang",
      "Sitemap Explorer": "Khám phá sơ đồ trang",
      Manual: "Thủ công",
      Automatic: "Tự động",
      "Automatic Extract": "Trích xuất tự động",
      "We detect and extract data for you — products, prices, reviews & more":
        "Tự động phát hiện sản phẩm, giá, đánh giá và nhiều dữ liệu khác",
      "Extract: Google Maps": "Trích xuất: Google Maps",
      "Place name, rating, address, phone, website, hours & more from a Maps listing":
        "Lấy tên địa điểm, đánh giá, địa chỉ, điện thoại, website, giờ mở cửa và nhiều hơn nữa",
      "Extract: Phone Numbers": "Trích xuất: Số điện thoại",
      "Find phone numbers across the page (regex patterns + tel: links)":
        "Tìm số điện thoại trên trang",
      "Paste URLs": "Dán URL",
      "Add URLs": "Thêm URL",
      "Import URLs": "Nhập URL",
      "Select all": "Chọn tất cả",
      "Deselect all": "Bỏ chọn tất cả",
      "Save recipe": "Lưu công thức",
      "Save as recipe": "Lưu thành công thức",
      "Update recipe": "Cập nhật công thức",
      "Recipe name": "Tên công thức",
      "Import recipe": "Nhập công thức",
      "Export recipe": "Xuất công thức",
      "No recipes yet": "Chưa có công thức",
      "Data Table": "Bảng dữ liệu",
      "View data": "Xem dữ liệu",
      "Open data table": "Mở bảng dữ liệu",
      Export: "Xuất",
      "Export CSV": "Xuất CSV",
      "Export Excel": "Xuất Excel",
      "Export JSON": "Xuất JSON",
      "Copy to Clipboard": "Sao chép vào bộ nhớ tạm",
      "Download Images": "Tải hình ảnh",
      "Download images": "Tải hình ảnh",
      "Download all": "Tải tất cả",
      Download: "Tải xuống",
      "Auto-scroll page": "Tự động cuộn trang",
      "Minimum width": "Chiều rộng tối thiểu",
      "Minimum height": "Chiều cao tối thiểu",
      "Image quality": "Chất lượng hình ảnh",
      "Original size": "Kích thước gốc",
      "Text Extractor": "Trích xuất văn bản",
      "Email Extractor": "Trích xuất email",
      "Image Downloader": "Tải hình ảnh",
      "Social Link Extractor": "Trích xuất liên kết mạng xã hội",
      "Shopify Extractor": "Trích xuất Shopify",
      "List Extractor": "Trích xuất danh sách",
      "Page Extractor": "Trích xuất trang",
      "Data Management": "Quản lý dữ liệu",
      "Delete all data": "Xóa toàn bộ dữ liệu",
      "Clear all data": "Xóa toàn bộ dữ liệu",
      "Data retention": "Thời gian lưu dữ liệu",
      "Dark mode": "Chế độ tối",
      "Light mode": "Chế độ sáng",
      Theme: "Giao diện",
      Version: "Phiên bản",
      "Report a bug": "Báo lỗi",
      Help: "Trợ giúp",
      "Learn more": "Tìm hiểu thêm",
      "Open settings": "Mở cài đặt",
      "Sort ascending": "Sắp xếp tăng dần",
      "Sort descending": "Sắp xếp giảm dần",
      "Hide column": "Ẩn cột",
      "Show columns": "Hiện cột",
      "All rows": "Tất cả các dòng",
      "Selected rows": "Các dòng đã chọn",
      "No images found": "Không tìm thấy hình ảnh",
      "No emails found": "Không tìm thấy email",
      "No links found": "Không tìm thấy liên kết",
      "Copied!": "Đã sao chép!",
      "Saved!": "Đã lưu!",
      "Download complete": "Tải xuống hoàn tất",
      "Please wait...": "Vui lòng chờ...",
      "Something went wrong": "Đã xảy ra lỗi",
      "Try again": "Thử lại",
      "What's new": "Có gì mới",
    }),
  );

  const phraseTranslations = [
    ["Extract data from this page", "Trích xuất dữ liệu từ trang này"],
    ["Choose what you want to extract", "Chọn nội dung bạn muốn trích xuất"],
    ["Click an element on the page", "Nhấp vào một phần tử trên trang"],
    ["Select the data you want to extract", "Chọn dữ liệu bạn muốn trích xuất"],
    ["Waiting for page", "Đang chờ trang"],
    ["Scanning page", "Đang quét trang"],
    ["Processing page", "Đang xử lý trang"],
    ["Downloading images", "Đang tải hình ảnh"],
    ["Extraction in progress", "Đang trích xuất"],
    ["items selected", "mục đã chọn"],
    ["pages selected", "trang đã chọn"],
    ["URLs selected", "URL đã chọn"],
  ];

  let language =
    localStorage.getItem(STORAGE_KEY) === "en" ? "en" : DEFAULT_LANGUAGE;
  if (!localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, DEFAULT_LANGUAGE);
  }
  try {
    chrome.storage.local.set({ [STORAGE_KEY]: language });
  } catch {}

  const brandText = (value) =>
    String(value || "")
      .replaceAll("Ultimate Web Scraper", "Adam Map")
      .replaceAll("Panda Extract", "Adam Map");

  const translate = (value, targetLanguage = language) => {
    const branded = brandText(value);
    if (targetLanguage !== "vi") return branded;

    const leading = branded.match(/^\s*/)?.[0] || "";
    const trailing = branded.match(/\s*$/)?.[0] || "";
    const core = branded.slice(leading.length, branded.length - trailing.length);
    if (!core) return branded;

    let result = translations.get(core) || core;
    if (result === core) {
      for (const [english, vietnamese] of phraseTranslations) {
        result = result.replaceAll(english, vietnamese);
      }
    }
    return `${leading}${result}${trailing}`;
  };

  const localizeTextNode = (node) => {
    const parent = node.parentElement;
    if (
      !parent ||
      parent.closest(
        "script, style, noscript, [data-adam-map-language-switch], [data-adam-map-i18n-ignore]",
      )
    ) {
      return;
    }

    const current = node.nodeValue || "";
    let source = textSources.get(node);
    const priorVietnamese =
      source === undefined ? null : translate(source, "vi");
    const priorEnglish =
      source === undefined ? null : translate(source, "en");
    if (
      source === undefined ||
      (current !== source &&
        current !== priorVietnamese &&
        current !== priorEnglish)
    ) {
      source = brandText(current);
      textSources.set(node, source);
    }

    const target = translate(source);
    if (current !== target) node.nodeValue = target;
  };

  const localizeAttributes = (element) => {
    if (
      element.closest(
        "[data-adam-map-language-switch], [data-adam-map-i18n-ignore]",
      )
    ) {
      return;
    }

    const stored = attributeSources.get(element) || {};
    for (const attribute of ["placeholder", "title", "aria-label"]) {
      if (!element.hasAttribute(attribute)) continue;
      const current = element.getAttribute(attribute) || "";
      let source = stored[attribute];
      const priorVietnamese =
        source === undefined ? null : translate(source, "vi");
      const priorEnglish =
        source === undefined ? null : translate(source, "en");
      if (
        source === undefined ||
        (current !== source &&
          current !== priorVietnamese &&
          current !== priorEnglish)
      ) {
        source = brandText(current);
        stored[attribute] = source;
      }
      const target = translate(source);
      if (current !== target) element.setAttribute(attribute, target);
    }
    attributeSources.set(element, stored);
  };

  const localizeDocument = () => {
    document.documentElement.lang = language;
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
    );
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) localizeTextNode(node);
    for (const element of document.body.querySelectorAll(
      "[placeholder], [title], [aria-label]",
    )) {
      localizeAttributes(element);
    }
    updateSwitch();
  };

  const style = document.createElement("style");
  style.textContent = `
    [data-adam-map-language-switch] {
      position: fixed;
      right: 10px;
      bottom: 10px;
      z-index: 100001;
      display: flex;
      align-items: center;
      gap: 3px;
      padding: 3px;
      border: 1px solid rgba(56, 189, 248, .38);
      border-radius: 10px;
      background: rgba(3, 7, 18, .94);
      box-shadow: 0 8px 24px rgba(0, 0, 0, .38);
      font: 700 10px/1 ui-sans-serif, system-ui, sans-serif;
    }
    [data-adam-map-language-switch] > span {
      padding: 0 5px;
      color: rgb(148, 163, 184);
      font-size: 9px;
      letter-spacing: .03em;
    }
    [data-adam-map-language-switch] button {
      min-width: 28px;
      padding: 5px 6px;
      border: 0;
      border-radius: 7px;
      color: rgb(148, 163, 184);
      background: transparent;
      cursor: pointer;
      font: inherit;
    }
    [data-adam-map-language-switch] button[aria-pressed="true"] {
      color: rgb(8, 47, 73);
      background: linear-gradient(135deg, rgb(34, 211, 238), rgb(96, 165, 250));
      box-shadow: 0 2px 10px rgba(34, 211, 238, .28);
    }
    [data-adam-map-language-switch] button:focus-visible {
      outline: 2px solid rgb(250, 204, 21);
      outline-offset: 1px;
    }
  `;
  document.documentElement.appendChild(style);

  const languageSwitch = document.createElement("div");
  languageSwitch.dataset.adamMapLanguageSwitch = "true";
  languageSwitch.innerHTML = `
    <span data-language-label></span>
    <button type="button" data-language="vi">VI</button>
    <button type="button" data-language="en">EN</button>
  `;

  const updateSwitch = () => {
    const label = languageSwitch.querySelector("[data-language-label]");
    const labelText = language === "vi" ? "Ngôn ngữ" : "Language";
    if (label.textContent !== labelText) label.textContent = labelText;
    for (const button of languageSwitch.querySelectorAll("[data-language]")) {
      const selected = button.dataset.language === language;
      const pressed = String(selected);
      if (button.getAttribute("aria-pressed") !== pressed) {
        button.setAttribute("aria-pressed", pressed);
      }
      const title =
        button.dataset.language === "vi"
          ? "Dùng giao diện tiếng Việt"
          : "Use English interface";
      if (button.title !== title) button.title = title;
    }
  };

  let refreshQueued = false;
  const requestRefresh = () => {
    if (refreshQueued) return;
    refreshQueued = true;
    queueMicrotask(() => {
      refreshQueued = false;
      localizeDocument();
    });
  };

  const setLanguage = (nextLanguage) => {
    language = nextLanguage === "en" ? "en" : "vi";
    localStorage.setItem(STORAGE_KEY, language);
    try {
      chrome.storage.local.set({ [STORAGE_KEY]: language });
    } catch {}
    requestRefresh();
    window.dispatchEvent(
      new CustomEvent("adam-map-language-change", {
        detail: { language },
      }),
    );
  };

  languageSwitch.addEventListener("click", (event) => {
    const button = event.target.closest("[data-language]");
    if (button) setLanguage(button.dataset.language);
  });

  const start = () => {
    document.body.appendChild(languageSwitch);
    updateSwitch();
    requestRefresh();
    new MutationObserver(requestRefresh).observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["placeholder", "title", "aria-label"],
    });
  };

  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY && event.newValue) {
      language = event.newValue === "en" ? "en" : "vi";
      requestRefresh();
    }
  });

  window.__ADAM_MAP_I18N__ = Object.freeze({
    get language() {
      return language;
    },
    setLanguage,
    translations: translations.size,
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
