(() => {
  "use strict";

  const PRODUCT = "Adam Map";
  const ASSET_BASE_URL = new URL(".", document.currentScript?.src || location.href);
  const assetUrl = (path) => new URL(path, ASSET_BASE_URL).href;
  const BLOCKED_HOSTS = new Set([
    "api.pandaextract.com",
    "pandaextract.com",
    "www.pandaextract.com",
    "cloud-api.ultimatewebscraper.com",
    "cloud.ultimatewebscraper.com",
    "us.i.posthog.com",
    "us.posthog.com",
    "app.posthog.com",
    "ultimatewebscraper.featurebase.app",
    "buy.stripe.com",
    "stripe.com",
    "chromewebstore.google.com",
    "forms.gle",
    "offline.invalid",
  ]);

  const toUrl = (input) => {
    try {
      if (input instanceof Request) return new URL(input.url);
      return new URL(String(input), location.href);
    } catch {
      return null;
    }
  };

  const isBlocked = (input) => {
    const url = toUrl(input);
    return Boolean(url && BLOCKED_HOSTS.has(url.hostname));
  };

  const blockedError = (input) => {
    const url = toUrl(input);
    return new TypeError(
      `${PRODUCT} local mode blocked vendor connection: ${url?.hostname || "unknown host"}`,
    );
  };

  try {
    const originalFetch = window.fetch.bind(window);
    window.fetch = (input, init) =>
      isBlocked(input)
        ? Promise.reject(blockedError(input))
        : originalFetch(input, init);
  } catch {}

  try {
    const originalXhrOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (method, url, ...rest) {
      if (isBlocked(url)) throw blockedError(url);
      return originalXhrOpen.call(this, method, url, ...rest);
    };
  } catch {}

  try {
    if (window.WebSocket) {
      const NativeWebSocket = window.WebSocket;
      window.WebSocket = function (url, protocols) {
        if (isBlocked(url)) throw blockedError(url);
        return protocols === undefined
          ? new NativeWebSocket(url)
          : new NativeWebSocket(url, protocols);
      };
      window.WebSocket.prototype = NativeWebSocket.prototype;
    }
  } catch {}

  try {
    if (window.EventSource) {
      const NativeEventSource = window.EventSource;
      window.EventSource = function (url, config) {
        if (isBlocked(url)) throw blockedError(url);
        return new NativeEventSource(url, config);
      };
      window.EventSource.prototype = NativeEventSource.prototype;
    }
  } catch {}

  try {
    if (navigator.sendBeacon) {
      const originalSendBeacon = navigator.sendBeacon.bind(navigator);
      navigator.sendBeacon = (url, data) =>
        isBlocked(url) ? true : originalSendBeacon(url, data);
    }
  } catch {}

  const hiddenPhrases = [
    "sign in / create account",
    "sign in to account",
    "manage account",
    "restore purchase",
    "have a license key",
    "upgrade to pro",
    "run in cloud",
    "cloud dashboard",
    "connect with claude",
    "manage claude",
    "cloud server environment",
    "google sheets",
    "license",
    "subscription",
    "account",
  ];

  const normalize = (value) =>
    String(value || "")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();

  const hide = (element) => {
    if (!element || element.dataset.adamMapHidden === "true") return;
    element.dataset.adamMapHidden = "true";
    element.hidden = true;
  };

  const closestSection = (element) => {
    let current = element;
    for (let depth = 0; current && depth < 7; depth += 1) {
      const className = String(current.className || "");
      if (
        current.tagName === "SECTION" ||
        /\b(mb-5|pb-5|space-y-4|rounded-xl|rounded-2xl)\b/.test(className)
      ) {
        return current;
      }
      current = current.parentElement;
    }
    return element.parentElement;
  };

  const replaceBrandText = (root) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const value = node.nodeValue || "";
      const next = value
        .replaceAll("Ultimate Web Scraper", PRODUCT)
        .replaceAll("Panda Extract", PRODUCT);
      if (next !== value) node.nodeValue = next;
    }
  };

  const pruneOnlineUi = () => {
    const root = document.getElementById("root");
    if (!root) return;

    replaceBrandText(root);

    for (const element of root.querySelectorAll("button, a")) {
      const text = normalize(element.textContent);
      const href = element.getAttribute("href");
      if (
        hiddenPhrases.some((phrase) => text.includes(phrase)) ||
        (href && isBlocked(href))
      ) {
        hide(element);
      }
    }

    for (const heading of root.querySelectorAll("h1, h2, h3")) {
      const text = normalize(heading.textContent);
      if (text === "cloud" || text === "roadmap 2026") {
        hide(closestSection(heading));
      }
      if (
        text.includes("account & subscription") ||
        text.includes("extension license") ||
        text.includes("cloud account")
      ) {
        hide(closestSection(heading));
      }
    }
  };

  const currentLanguage = () =>
    window.__ADAM_MAP_I18N__?.language === "en" ? "en" : "vi";

  const tooltipRules = [
    {
      terms: ["quick list", "trích xuất nhanh danh sách"],
      vi: "Tự động nhận diện và lấy dữ liệu lặp lại trên trang hiện tại.",
      en: "Automatically detect and collect repeated data on the current page.",
    },
    {
      terms: ["list extractor", "trích xuất danh sách"],
      vi: "Lấy sản phẩm, bài viết hoặc các dòng dữ liệu có cấu trúc giống nhau.",
      en: "Collect products, articles, or rows that share the same structure.",
    },
    {
      terms: ["page extractor", "trích xuất trang"],
      vi: "Lấy cùng một nhóm trường từ nhiều trang hoặc nhiều URL.",
      en: "Collect the same fields from multiple pages or URLs.",
    },
    {
      terms: ["google maps", "bản đồ google"],
      vi: "Thu thập tên, địa chỉ, số điện thoại, đánh giá và website từ Google Maps.",
      en: "Collect names, addresses, phone numbers, ratings, and websites from Google Maps.",
    },
    {
      terms: ["image downloader", "download images", "tải hình ảnh"],
      vi: "Tìm, lọc và tải hàng loạt hình ảnh trên trang.",
      en: "Find, filter, and bulk-download images from the page.",
    },
    {
      terms: ["email extractor", "trích xuất email"],
      vi: "Tìm địa chỉ email trên một hoặc nhiều trang.",
      en: "Find email addresses on one or more pages.",
    },
    {
      terms: ["social link", "liên kết mạng xã hội"],
      vi: "Tìm các liên kết Facebook, Instagram, LinkedIn và mạng xã hội khác.",
      en: "Find Facebook, Instagram, LinkedIn, and other social links.",
    },
    {
      terms: ["shopify"],
      vi: "Thu thập thông tin sản phẩm từ cửa hàng Shopify.",
      en: "Collect product information from a Shopify store.",
    },
    {
      terms: ["text extractor", "page text", "trích xuất văn bản"],
      vi: "Lấy nội dung văn bản sạch và thông tin mô tả của trang.",
      en: "Collect clean page text and metadata.",
    },
    {
      terms: ["select element", "select elements", "chọn phần tử"],
      vi: "Bật chế độ chọn trực tiếp dữ liệu trên trang web.",
      en: "Turn on visual selection directly on the webpage.",
    },
    {
      terms: ["start extraction", "run extraction", "bắt đầu trích xuất"],
      vi: "Bắt đầu thu thập bằng cấu hình hiện tại.",
      en: "Start collecting data with the current configuration.",
    },
    {
      terms: ["data table", "view data", "bảng dữ liệu", "xem dữ liệu"],
      vi: "Mở bảng để kiểm tra, lọc và xuất kết quả.",
      en: "Open the table to review, filter, and export results.",
    },
    {
      terms: ["export csv", "xuất csv"],
      vi: "Tải kết quả xuống dưới dạng tệp CSV.",
      en: "Download the results as a CSV file.",
    },
    {
      terms: ["export excel", "xuất excel"],
      vi: "Tải kết quả xuống dưới dạng bảng tính Excel.",
      en: "Download the results as an Excel spreadsheet.",
    },
    {
      terms: ["export json", "xuất json"],
      vi: "Tải dữ liệu có cấu trúc dưới dạng JSON.",
      en: "Download structured data as JSON.",
    },
    {
      terms: ["settings", "cài đặt"],
      vi: "Mở tuỳ chọn giao diện, dữ liệu và hành vi trích xuất.",
      en: "Open interface, data, and extraction preferences.",
    },
    {
      terms: ["recipe", "công thức"],
      vi: "Lưu hoặc chạy lại cấu hình trích xuất đã dùng.",
      en: "Save or rerun a previously used extraction setup.",
    },
    {
      terms: ["back", "quay lại"],
      vi: "Quay lại màn hình trước.",
      en: "Return to the previous screen.",
    },
    {
      terms: ["close", "đóng"],
      vi: "Đóng cửa sổ hiện tại.",
      en: "Close the current window.",
    },
    {
      terms: ["search", "tìm kiếm"],
      vi: "Nhập từ khoá để tìm nhanh.",
      en: "Enter keywords to find items quickly.",
    },
  ];

  const cleanLabel = (value) =>
    String(value || "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 100);

  const tooltipFor = (element) => {
    const language = currentLanguage();
    const explicit =
      language === "vi"
        ? element.dataset.adamMapTooltipVi
        : element.dataset.adamMapTooltipEn;
    if (explicit) return explicit;

    const label = cleanLabel(
      element.getAttribute("aria-label") ||
        element.getAttribute("title") ||
        element.textContent ||
        element.getAttribute("placeholder"),
    );
    if (!label) return "";

    const haystack = normalize(label);
    const rule = tooltipRules.find(({ terms }) =>
      terms.some((term) => haystack.includes(term)),
    );
    if (rule) return rule[language];
    return language === "vi"
      ? `Thao tác: ${label}`
      : `Action: ${label}`;
  };

  const tooltip = document.createElement("div");
  tooltip.dataset.adamMapTooltip = "true";
  tooltip.setAttribute("role", "tooltip");
  tooltip.hidden = true;
  let tooltipTarget = null;

  const positionTooltip = (target) => {
    const rect = target.getBoundingClientRect();
    const tipRect = tooltip.getBoundingClientRect();
    const margin = 8;
    const left = Math.max(
      margin,
      Math.min(
        rect.left + rect.width / 2 - tipRect.width / 2,
        window.innerWidth - tipRect.width - margin,
      ),
    );
    let top = rect.top - tipRect.height - margin;
    if (top < margin) top = rect.bottom + margin;
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${Math.min(
      top,
      window.innerHeight - tipRect.height - margin,
    )}px`;
  };

  const showTooltip = (target) => {
    if (
      !target ||
      target.disabled ||
      target.hidden
    ) {
      return;
    }
    const text = tooltipFor(target);
    if (!text) return;
    tooltipTarget = target;
    tooltip.textContent = text;
    tooltip.hidden = false;
    requestAnimationFrame(() => positionTooltip(target));
  };

  const hideTooltip = (target) => {
    if (target && target !== tooltipTarget) return;
    tooltip.hidden = true;
    tooltipTarget = null;
  };

  const interactiveSelector =
    'button, a[href], [role="button"], summary, input:not([type="hidden"]), select, textarea, [data-adam-map-tooltip-vi]';

  const interactiveTarget = (node) => {
    const semantic = node.closest?.(interactiveSelector);
    if (semantic) return semantic;
    let current = node instanceof Element ? node : node.parentElement;
    for (let depth = 0; current && depth < 5; depth += 1) {
      if (getComputedStyle(current).cursor === "pointer") return current;
      current = current.parentElement;
    }
    return null;
  };

  const bindTooltips = () => {
    document.addEventListener("mouseover", (event) => {
      const target = interactiveTarget(event.target);
      if (target && !target.contains(event.relatedTarget)) showTooltip(target);
    });
    document.addEventListener("mouseout", (event) => {
      const target = interactiveTarget(event.target);
      if (target && !target.contains(event.relatedTarget)) hideTooltip(target);
    });
    document.addEventListener("focusin", (event) => {
      const target = interactiveTarget(event.target);
      if (target) showTooltip(target);
    });
    document.addEventListener("focusout", (event) => {
      const target = interactiveTarget(event.target);
      if (target) hideTooltip(target);
    });
    window.addEventListener("scroll", () => hideTooltip(), true);
    window.addEventListener("resize", () => hideTooltip());
  };

  const guideCopy = {
    vi: {
      button: "Hướng dẫn",
      buttonTip: "Mở hướng dẫn sử dụng Adam Map bằng hình ảnh.",
      closeTip: "Đóng hướng dẫn.",
      eyebrow: "BẮT ĐẦU NHANH",
      title: "Hướng dẫn Adam Map",
      intro:
        "Thu thập địa điểm theo 3 bước: nhập từ khóa và khu vực, để Adam Map tự cuộn Google Maps, rồi kiểm tra và xuất kết quả.",
      steps: [
        [
          "1. Nhập từ khóa",
          "Nhập “loại hình + khu vực”, ví dụ “tiệm vàng Hà Nội”, chọn thị trường rồi bấm chạy.",
        ],
        [
          "2. Tự cuộn Maps",
          "Adam Map mở Google Maps và tự cuộn danh sách đến khi Maps không tải thêm địa điểm.",
        ],
        [
          "3. Kiểm tra và xuất",
          "Xem lại kết quả, lọc bản ghi thiếu, chống trùng rồi xuất CSV, Excel hoặc JSON.",
        ],
      ],
      chooseTitle: "Thông tin nên thu thập",
      chooseItems: [
        [
          "Thông tin nhận diện",
          "Tên địa điểm, danh mục, địa chỉ đầy đủ, toạ độ và URL Google Maps.",
        ],
        [
          "Thông tin liên hệ",
          "Số điện thoại, website và trạng thái có hoặc không có website.",
        ],
        [
          "Mức độ uy tín",
          "Điểm đánh giá, số lượt đánh giá và trạng thái hoạt động của địa điểm.",
        ],
        [
          "Thông tin vận hành",
          "Giờ mở cửa, ảnh đại diện và các thuộc tính chi tiết Google Maps cung cấp.",
        ],
      ],
      workflowTitle: "Quy trình nên dùng",
      workflow: [
        "Đăng nhập Google nếu Maps yêu cầu, sau đó nhập đúng từ khoá, khu vực và thị trường.",
        "Bấm Tìm và tự động thu thập để Adam Map mở Maps và tự cuộn.",
        "Không đóng tab Maps trong lúc trạng thái còn đang chạy.",
        "Mở Bảng dữ liệu để kiểm tra, lọc và xuất tệp; dùng nút quay lại để tiếp tục thu thập.",
      ],
      tipsTitle: "Mẹo và xử lý nhanh",
      tips: [
        "Không thấy kết quả: tải lại Google Maps rồi mở lại Adam Map.",
        "Thiếu địa điểm: chia thành nhiều lượt theo quận/huyện hoặc khu vực nhỏ hơn.",
        "Maps chạy chậm: giữ tab Maps đang hoạt động và chờ trạng thái báo hoàn tất.",
        "Adam Map chạy cục bộ, không cần tài khoản. Chỉ thu thập dữ liệu bạn có quyền sử dụng.",
      ],
      done: "Đã hiểu",
    },
    en: {
      button: "Guide",
      buttonTip: "Open the illustrated Adam Map user guide.",
      closeTip: "Close the guide.",
      eyebrow: "QUICK START",
      title: "Adam Map guide",
      intro:
        "Collect places in three steps: enter a keyword and area, let Adam Map auto-scroll Google Maps, then review and export.",
      steps: [
        [
          "1. Enter a keyword",
          "Enter “business type + area”, choose the market, then start the run.",
        ],
        [
          "2. Auto-scroll Maps",
          "Adam Map opens Google Maps and scrolls the list until Maps stops loading more places.",
        ],
        [
          "3. Review and export",
          "Review results, filter incomplete rows, deduplicate, then export CSV, Excel, or JSON.",
        ],
      ],
      chooseTitle: "Recommended information",
      chooseItems: [
        [
          "Place identity",
          "Place name, category, full address, coordinates, and Google Maps URL.",
        ],
        [
          "Contact details",
          "Phone number, website, and whether a website is available.",
        ],
        [
          "Reputation",
          "Rating, review count, and the place's operating status.",
        ],
        [
          "Operations",
          "Opening hours, place photo, and detailed attributes supplied by Google Maps.",
        ],
      ],
      workflowTitle: "Recommended workflow",
      workflow: [
        "Sign in to Google if Maps requests it, then enter the right keyword, area, and market.",
        "Start collection so Adam Map opens Maps and scrolls automatically.",
        "Keep Maps open while the status is still running.",
        "Use the Data Table to review, filter, and export; use the back button to continue collecting.",
      ],
      tipsTitle: "Tips and quick fixes",
      tips: [
        "No results detected: reload Google Maps, then reopen Adam Map.",
        "Missing places: split the city into district-level or smaller searches.",
        "Slow Maps session: keep the Maps tab active until Adam Map reports completion.",
        "Adam Map runs locally without an account. Only collect data you are authorized to use.",
      ],
      done: "Got it",
    },
  };

  const guideButton = document.createElement("button");
  guideButton.type = "button";
  guideButton.dataset.adamMapGuideButton = "true";
  guideButton.dataset.adamMapI18nIgnore = "true";

  const isTablePage = /\/table\.html(?:$|[?#])/.test(location.pathname);

  const returnButton = document.createElement("button");
  returnButton.type = "button";
  returnButton.dataset.adamMapReturnButton = "true";
  returnButton.dataset.adamMapI18nIgnore = "true";

  let guideDialog = null;
  let priorOverflow = "";

  const guideIcon = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 4.8A2.8 2.8 0 0 1 7.8 2H20v16H7.8A2.8 2.8 0 0 0 5 20.8V4.8Z"/>
      <path d="M5 20.8A2.8 2.8 0 0 1 7.8 18H20M9 7h7M9 11h5"/>
    </svg>
  `;

  const updateGuideButton = () => {
    const copy = guideCopy[currentLanguage()];
    guideButton.innerHTML = `${guideIcon}<span>${copy.button}</span>`;
    guideButton.dataset.adamMapTooltipVi = guideCopy.vi.buttonTip;
    guideButton.dataset.adamMapTooltipEn = guideCopy.en.buttonTip;
    guideButton.setAttribute("aria-label", copy.buttonTip);
    if (isTablePage) {
      const isVi = currentLanguage() === "vi";
      returnButton.textContent = isVi
        ? "← Quay lại thu thập Maps"
        : "← Back to Maps collection";
      returnButton.dataset.adamMapTooltipVi =
        "Quay lại màn hình nhập từ khoá và thu thập Google Maps.";
      returnButton.dataset.adamMapTooltipEn =
        "Return to the keyword form and Google Maps collection screen.";
      returnButton.setAttribute(
        "aria-label",
        isVi
          ? "Quay lại thu thập Google Maps"
          : "Back to Google Maps collection",
      );
    }
  };

  const goBackToCollector = async () => {
    const extensionApi = globalThis.chrome;
    const url =
      extensionApi?.runtime?.getURL?.("sidepanel.html") || "sidepanel.html";

    const closeCurrentTableTab = async () => {
      if (!isTablePage) return false;
      try {
        if (extensionApi?.tabs?.getCurrent && extensionApi?.tabs?.remove) {
          const currentTab = await extensionApi.tabs.getCurrent();
          if (currentTab?.id !== undefined) {
            await extensionApi.tabs.remove(currentTab.id);
            return true;
          }
        }
      } catch {}
      try {
        window.close();
        return true;
      } catch {
        return false;
      }
    };

    try {
      if (extensionApi?.sidePanel?.open && extensionApi?.tabs?.query) {
        const [tab] = await extensionApi.tabs.query({
          active: true,
          currentWindow: true,
        });
        if (tab?.windowId !== undefined) {
          await extensionApi.sidePanel.open({ windowId: tab.windowId });
        }
      }
    } catch {}

    if (isTablePage) {
      if (await closeCurrentTableTab()) return;
      try {
        if (extensionApi?.tabs?.create) {
          await extensionApi.tabs.create({ url, active: true });
          return;
        }
      } catch {}
    }

    try {
      if (extensionApi?.tabs?.update) {
        await extensionApi.tabs.update({ url });
      } else {
        location.href = url;
      }
    } catch {
      location.href = url;
    }
  };

  returnButton.addEventListener("click", goBackToCollector);

  const closeGuide = () => {
    if (!guideDialog) return;
    guideDialog.remove();
    guideDialog = null;
    document.documentElement.style.overflow = priorOverflow;
    guideButton.focus();
  };

  const renderGuide = () => {
    if (!guideDialog) return;
    const copy = guideCopy[currentLanguage()];
    guideDialog.lang = currentLanguage();
    guideDialog.innerHTML = `
      <div data-adam-map-guide-backdrop></div>
      <article data-adam-map-guide-panel role="dialog" aria-modal="true" aria-labelledby="adam-map-guide-title">
        <header data-adam-map-guide-header>
          <img src="${assetUrl("public/logo-48.png")}" alt="" width="42" height="42">
          <div>
            <div data-adam-map-guide-eyebrow>${copy.eyebrow}</div>
            <h1 id="adam-map-guide-title">${copy.title}</h1>
          </div>
          <button type="button" data-adam-map-guide-close aria-label="${copy.closeTip}" data-adam-map-tooltip-vi="${guideCopy.vi.closeTip}" data-adam-map-tooltip-en="${guideCopy.en.closeTip}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
          </button>
        </header>
        <p data-adam-map-guide-intro>${copy.intro}</p>
        <img data-adam-map-guide-hero src="${assetUrl("public/map-first-run-tutorial.png")}" alt="" loading="eager">
        <section data-adam-map-guide-steps>
          ${copy.steps
            .map(
              ([title, body]) => `
                <article>
                  <h2>${title}</h2>
                  <p>${body}</p>
                </article>
              `,
            )
            .join("")}
        </section>
        <details open>
          <summary>${copy.chooseTitle}</summary>
          <div data-adam-map-guide-tool-grid>
            ${copy.chooseItems
              .map(
                ([title, body]) => `
                  <article>
                    <h3>${title}</h3>
                    <p>${body}</p>
                  </article>
                `,
              )
              .join("")}
          </div>
        </details>
        <details>
          <summary>${copy.workflowTitle}</summary>
          <ol>${copy.workflow.map((item) => `<li>${item}</li>`).join("")}</ol>
        </details>
        <details>
          <summary>${copy.tipsTitle}</summary>
          <ul>${copy.tips.map((item) => `<li>${item}</li>`).join("")}</ul>
        </details>
        <footer>
          <button type="button" data-adam-map-guide-done>${copy.done}</button>
        </footer>
      </article>
    `;
    guideDialog
      .querySelector("[data-adam-map-guide-close]")
      .addEventListener("click", closeGuide);
    guideDialog
      .querySelector("[data-adam-map-guide-done]")
      .addEventListener("click", closeGuide);
    guideDialog
      .querySelector("[data-adam-map-guide-backdrop]")
      .addEventListener("click", closeGuide);
    requestAnimationFrame(() =>
      guideDialog.querySelector("[data-adam-map-guide-close]")?.focus(),
    );
  };

  const openGuide = () => {
    if (guideDialog) return;
    hideTooltip();
    priorOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    guideDialog = document.createElement("div");
    guideDialog.dataset.adamMapGuideDialog = "true";
    guideDialog.dataset.adamMapI18nIgnore = "true";
    document.body.appendChild(guideDialog);
    renderGuide();
  };

  guideButton.addEventListener("click", openGuide);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && guideDialog) closeGuide();
  });
  window.addEventListener("adam-map-language-change", () => {
    updateGuideButton();
    renderGuide();
  });

  const style = document.createElement("style");
  style.textContent = `
    [data-adam-map-hidden="true"] { display: none !important; }
    [data-adam-map-local-badge] {
      position: fixed;
      right: 10px;
      bottom: 48px;
      z-index: 100000;
      padding: 4px 8px;
      border: 1px solid rgba(34, 211, 238, .45);
      border-radius: 999px;
      color: rgb(165, 243, 252);
      background: rgba(8, 47, 73, .88);
      box-shadow: 0 6px 20px rgba(0, 0, 0, .3);
      font: 700 9px/1.2 ui-sans-serif, system-ui, sans-serif;
      letter-spacing: .08em;
      pointer-events: none;
    }
    [data-adam-map-tooltip] {
      position: fixed;
      z-index: 100010;
      max-width: min(300px, calc(100vw - 16px));
      padding: 8px 10px;
      border: 1px solid rgba(56, 189, 248, .42);
      border-radius: 9px;
      color: #e0f2fe;
      background: rgba(2, 6, 23, .97);
      box-shadow: 0 10px 30px rgba(0, 0, 0, .42);
      font: 600 11px/1.45 ui-sans-serif, system-ui, sans-serif;
      pointer-events: none;
    }
    [data-adam-map-tooltip][hidden] { display: none !important; }
    [data-adam-map-guide-button] {
      position: fixed;
      left: 10px;
      bottom: 10px;
      z-index: 100002;
      display: flex;
      align-items: center;
      gap: 6px;
      min-height: 30px;
      padding: 5px 10px;
      border: 1px solid rgba(56, 189, 248, .42);
      border-radius: 10px;
      color: #e0f2fe;
      background: rgba(3, 7, 18, .94);
      box-shadow: 0 8px 24px rgba(0, 0, 0, .38);
      cursor: pointer;
      font: 700 10px/1 ui-sans-serif, system-ui, sans-serif;
    }
    [data-adam-map-guide-button]:hover {
      border-color: rgba(34, 211, 238, .8);
      background: rgba(8, 47, 73, .98);
    }
    [data-adam-map-return-button] {
      position: fixed;
      left: 10px;
      bottom: 52px;
      z-index: 100003;
      min-height: 34px;
      padding: 8px 12px;
      border: 1px solid rgba(56, 189, 248, .46);
      border-radius: 10px;
      color: #e0f2fe;
      background: rgba(3, 7, 18, .95);
      box-shadow: 0 8px 24px rgba(0, 0, 0, .32);
      cursor: pointer;
      font: 800 11px/1 ui-sans-serif, system-ui, sans-serif;
    }
    [data-adam-map-return-button]:hover {
      border-color: rgba(34, 211, 238, .82);
      background: rgba(8, 47, 73, .98);
    }
    [data-adam-map-guide-button]:focus-visible,
    [data-adam-map-return-button]:focus-visible,
    [data-adam-map-guide-dialog] button:focus-visible,
    [data-adam-map-guide-dialog] summary:focus-visible {
      outline: 2px solid #facc15;
      outline-offset: 2px;
    }
    [data-adam-map-guide-button] svg {
      width: 16px;
      height: 16px;
      fill: none;
      stroke: #22d3ee;
      stroke-linecap: round;
      stroke-linejoin: round;
      stroke-width: 1.8;
    }
    [data-adam-map-guide-dialog] {
      position: fixed;
      inset: 0;
      z-index: 100020;
      display: grid;
      place-items: center;
      padding: 10px;
      color: #e5eefc;
      font-family: ui-sans-serif, system-ui, sans-serif;
    }
    [data-adam-map-guide-backdrop] {
      position: absolute;
      inset: 0;
      background: rgba(2, 6, 23, .76);
      backdrop-filter: blur(5px);
    }
    [data-adam-map-guide-panel] {
      position: relative;
      width: min(720px, calc(100vw - 20px));
      max-height: calc(100vh - 20px);
      overflow: auto;
      box-sizing: border-box;
      padding: 18px;
      border: 1px solid rgba(56, 189, 248, .32);
      border-radius: 18px;
      background:
        radial-gradient(circle at 90% 0%, rgba(14, 165, 233, .13), transparent 34%),
        #071126;
      box-shadow: 0 24px 70px rgba(0, 0, 0, .62);
    }
    [data-adam-map-guide-header] {
      display: grid;
      grid-template-columns: 42px 1fr 34px;
      align-items: center;
      gap: 10px;
    }
    [data-adam-map-guide-header] > img {
      border-radius: 10px;
    }
    [data-adam-map-guide-header] h1 {
      margin: 2px 0 0;
      color: #f8fafc;
      font-size: 22px;
      line-height: 1.2;
    }
    [data-adam-map-guide-eyebrow] {
      color: #38bdf8;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: .12em;
    }
    [data-adam-map-guide-close] {
      display: grid;
      width: 34px;
      height: 34px;
      place-items: center;
      padding: 0;
      border: 1px solid rgba(148, 163, 184, .25);
      border-radius: 10px;
      color: #cbd5e1;
      background: rgba(15, 23, 42, .7);
      cursor: pointer;
    }
    [data-adam-map-guide-close] svg {
      width: 18px;
      fill: none;
      stroke: currentColor;
      stroke-linecap: round;
      stroke-width: 2;
    }
    [data-adam-map-guide-intro] {
      margin: 14px 0;
      color: #cbd5e1;
      font-size: 13px;
      line-height: 1.55;
    }
    [data-adam-map-guide-hero] {
      display: block;
      width: 100%;
      height: clamp(190px, 32vh, 260px);
      object-fit: contain;
      border: 1px solid rgba(59, 130, 246, .3);
      border-radius: 14px;
      background: #020617;
    }
    [data-adam-map-guide-steps] {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin: 12px 0;
    }
    [data-adam-map-guide-steps] article,
    [data-adam-map-guide-tool-grid] article {
      padding: 11px;
      border: 1px solid rgba(51, 65, 85, .8);
      border-radius: 12px;
      background: rgba(15, 23, 42, .66);
    }
    [data-adam-map-guide-steps] h2,
    [data-adam-map-guide-tool-grid] h3 {
      margin: 0 0 5px;
      color: #f8fafc;
      font-size: 12px;
      line-height: 1.35;
    }
    [data-adam-map-guide-steps] p,
    [data-adam-map-guide-tool-grid] p {
      margin: 0;
      color: #aebed3;
      font-size: 11px;
      line-height: 1.5;
    }
    [data-adam-map-guide-dialog] details {
      margin-top: 8px;
      border: 1px solid rgba(51, 65, 85, .82);
      border-radius: 12px;
      background: rgba(15, 23, 42, .46);
    }
    [data-adam-map-guide-dialog] summary {
      padding: 11px 13px;
      color: #e0f2fe;
      cursor: pointer;
      font-size: 12px;
      font-weight: 800;
    }
    [data-adam-map-guide-tool-grid] {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 7px;
      padding: 0 10px 10px;
    }
    [data-adam-map-guide-dialog] ol,
    [data-adam-map-guide-dialog] ul {
      margin: 0;
      padding: 0 26px 12px 34px;
      color: #b9c7d9;
      font-size: 11px;
      line-height: 1.65;
    }
    [data-adam-map-guide-dialog] li + li { margin-top: 4px; }
    [data-adam-map-guide-dialog] footer {
      display: flex;
      justify-content: flex-end;
      margin-top: 12px;
    }
    [data-adam-map-guide-done] {
      padding: 9px 16px;
      border: 0;
      border-radius: 10px;
      color: #06283b;
      background: linear-gradient(135deg, #22d3ee, #60a5fa);
      cursor: pointer;
      font: 800 12px/1 ui-sans-serif, system-ui, sans-serif;
    }
    @media (max-width: 520px) {
      [data-adam-map-guide-panel] { padding: 14px; }
      [data-adam-map-guide-steps] { grid-template-columns: 1fr; }
      [data-adam-map-guide-tool-grid] { grid-template-columns: 1fr; }
    }
    @media (prefers-reduced-motion: no-preference) {
      [data-adam-map-tooltip],
      [data-adam-map-guide-panel] {
        animation: adam-map-enter .14s ease-out;
      }
      @keyframes adam-map-enter {
        from { opacity: 0; transform: translateY(4px); }
        to { opacity: 1; transform: translateY(0); }
      }
    }
  `;
  document.documentElement.appendChild(style);

  const badge = document.createElement("div");
  badge.dataset.adamMapLocalBadge = "true";
  badge.textContent = "LOCAL • FULL";

  const start = () => {
    document.body.appendChild(badge);
    document.body.appendChild(tooltip);
    updateGuideButton();
    if (isTablePage) document.body.appendChild(returnButton);
    document.body.appendChild(guideButton);
    bindTooltips();
    pruneOnlineUi();
    new MutationObserver(pruneOnlineUi).observe(document.body, {
      childList: true,
      subtree: true,
    });
  };

  window.__ADAM_MAP_LOCAL__ = Object.freeze({
    product: PRODUCT,
    blockedHosts: [...BLOCKED_HOSTS],
    fullFeatures: true,
    accounts: false,
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
