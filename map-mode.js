(() => {
  "use strict";

  const MAPS_URL = "https://www.google.com/maps";
  const TUTORIAL_ENABLED_KEY = "adamMapTutorialEnabled";
  const TUTORIAL_COMPLETED_KEY = "adamMapTutorialCompleted";
  const hiddenTools = [
    "home",
    "trang chủ",
    "quick list extraction",
    "list extractor",
    "image downloader",
    "email extractor",
    "social link extractor",
    "shopify extractor",
    "page text extractor",
    "text extractor",
    "automatic extract",
    "extract: phone numbers",
    "trích xuất nhanh danh sách",
    "trích xuất danh sách",
    "tải hình ảnh",
    "trích xuất email",
    "trích xuất liên kết mạng xã hội",
    "trích xuất shopify",
    "trích xuất văn bản",
    "trích xuất tự động",
    "trích xuất: số điện thoại",
    "sitemap explorer",
    "khám phá sơ đồ trang",
    "start extraction",
    "bắt đầu trích xuất",
    "recipes",
    "recipe",
    "công thức",
    "import a recipe",
    "configuration",
    "cấu hình",
    "tùy chọn",
    "settings",
    "cài đặt",
    "faster extraction",
    "extract data 5x faster",
    "what's new",
    "what is new",
    "có gì mới",
    "notifications",
    "notification",
    "thông báo",
    "latest updates",
    "connect with claude",
    "open page extractor",
    "open recipes",
    "open image extractor",
  ];

  const vietnamRegionOptions = [
    "Hà Nội",
    "Hồ Chí Minh",
    "Hải Phòng",
    "Đà Nẵng",
    "Huế",
    "Cần Thơ",
    "An Giang",
    "Bắc Ninh",
    "Cà Mau",
    "Cao Bằng",
    "Đắk Lắk",
    "Điện Biên",
    "Đồng Nai",
    "Đồng Tháp",
    "Gia Lai",
    "Hà Tĩnh",
    "Hưng Yên",
    "Khánh Hòa",
    "Lai Châu",
    "Lâm Đồng",
    "Lạng Sơn",
    "Lào Cai",
    "Nghệ An",
    "Ninh Bình",
    "Phú Thọ",
    "Quảng Ngãi",
    "Quảng Ninh",
    "Quảng Trị",
    "Sơn La",
    "Tây Ninh",
    "Thái Nguyên",
    "Thanh Hóa",
    "Tuyên Quang",
    "Vĩnh Long",
    "Bà Rịa - Vũng Tàu",
    "Bắc Giang",
    "Bắc Kạn",
    "Bạc Liêu",
    "Bến Tre",
    "Bình Định",
    "Bình Dương",
    "Bình Phước",
    "Bình Thuận",
    "Đắk Nông",
    "Hà Giang",
    "Hà Nam",
    "Hải Dương",
    "Hậu Giang",
    "Hòa Bình",
    "Kiên Giang",
    "Kon Tum",
    "Long An",
    "Nam Định",
    "Ninh Thuận",
    "Phú Yên",
    "Quảng Bình",
    "Quảng Nam",
    "Sóc Trăng",
    "Thái Bình",
    "Thừa Thiên Huế",
    "Tiền Giang",
    "Trà Vinh",
    "Vĩnh Phúc",
    "Yên Bái",
  ];

  const marketOptions = [
    "Việt Nam",
    "Thái Lan",
    "Singapore",
    "Lào",
    "Campuchia",
    "Malaysia",
    "Indonesia",
    "Philippines",
    "Myanmar",
    "Brunei",
    "Trung Quốc",
    "Hồng Kông",
    "Đài Loan",
    "Nhật Bản",
    "Hàn Quốc",
    "Ấn Độ",
    "Úc",
    "New Zealand",
    "Hoa Kỳ",
    "Canada",
    "Mexico",
    "Brazil",
    "Argentina",
    "Anh",
    "Pháp",
    "Đức",
    "Ý",
    "Tây Ban Nha",
    "Bồ Đào Nha",
    "Hà Lan",
    "Bỉ",
    "Thụy Sĩ",
    "Áo",
    "Thụy Điển",
    "Na Uy",
    "Đan Mạch",
    "Phần Lan",
    "Ba Lan",
    "Séc",
    "Hungary",
    "Hy Lạp",
    "Thổ Nhĩ Kỳ",
    "Nga",
    "UAE",
    "Ả Rập Xê Út",
    "Qatar",
    "Israel",
    "Ai Cập",
    "Nam Phi",
    "Morocco",
    "Kenya",
    "Nigeria",
    "Ghana",
    "Algeria",
    "Tunisia",
    "Ethiopia",
    "Chile",
    "Colombia",
    "Peru",
    "Uruguay",
    "Paraguay",
    "Bolivia",
    "Ecuador",
    "Venezuela",
    "Panama",
    "Costa Rica",
    "Cuba",
    "Dominican Republic",
    "Ireland",
    "Iceland",
    "Luxembourg",
    "Monaco",
    "Romania",
    "Bulgaria",
    "Croatia",
    "Serbia",
    "Slovakia",
    "Slovenia",
    "Ukraine",
    "Belarus",
    "Lithuania",
    "Latvia",
    "Estonia",
    "Pakistan",
    "Bangladesh",
    "Sri Lanka",
    "Nepal",
    "Maldives",
    "Mongolia",
    "Kazakhstan",
    "Uzbekistan",
    "Azerbaijan",
    "Georgia",
    "Jordan",
    "Kuwait",
    "Bahrain",
    "Oman",
    "Lebanon",
    "Iraq",
    "Iran",
  ];

  // Country-first picker data. Vietnam uses the complete local province list;
  // other markets provide common cities with the capital first so a country
  // change never leaves a city from the previous country selected.
  const countryCities = {
    "Việt Nam": vietnamRegionOptions,
    "Thái Lan": ["Bangkok", "Chiang Mai", "Phuket", "Pattaya"],
    Singapore: ["Singapore"],
    Lào: ["Vientiane", "Luang Prabang", "Pakse"],
    Campuchia: ["Phnom Penh", "Siem Reap", "Sihanoukville"],
    Malaysia: ["Kuala Lumpur", "George Town", "Johor Bahru", "Kota Kinabalu"],
    Indonesia: ["Jakarta", "Surabaya", "Bandung", "Bali"],
    Philippines: ["Manila", "Cebu City", "Davao City"],
    Myanmar: ["Naypyidaw", "Yangon", "Mandalay"],
    Brunei: ["Bandar Seri Begawan"],
    "Trung Quốc": ["Bắc Kinh", "Thượng Hải", "Quảng Châu", "Thâm Quyến"],
    "Hồng Kông": ["Hồng Kông"],
    "Đài Loan": ["Đài Bắc", "Cao Hùng", "Đài Trung"],
    "Nhật Bản": ["Tokyo", "Osaka", "Kyoto", "Nagoya"],
    "Hàn Quốc": ["Seoul", "Busan", "Incheon", "Daegu"],
    "Ấn Độ": ["New Delhi", "Mumbai", "Bengaluru", "Chennai"],
    "Úc": ["Canberra", "Sydney", "Melbourne", "Brisbane"],
    "New Zealand": ["Wellington", "Auckland", "Christchurch"],
    "Hoa Kỳ": ["Washington, D.C.", "New York", "Los Angeles", "Chicago"],
    Canada: ["Ottawa", "Toronto", "Vancouver", "Montreal"],
    Mexico: ["Mexico City", "Guadalajara", "Monterrey"],
  };

  const language = () =>
    window.__ADAM_MAP_I18N__?.language === "en" ? "en" : "vi";

  const storage = {
    async get(defaults) {
      try {
        return await chrome.storage.local.get(defaults);
      } catch {
        return Object.fromEntries(
          Object.entries(defaults).map(([key, value]) => [
            key,
            localStorage.getItem(key) === null
              ? value
              : localStorage.getItem(key) === "true",
          ]),
        );
      }
    },
    async set(values) {
      try {
        await chrome.storage.local.set(values);
      } catch {
        for (const [key, value] of Object.entries(values)) {
          localStorage.setItem(key, String(value));
        }
      }
    },
  };

  const copy = {
    vi: {
      badge: "CHỈ GOOGLE MAPS",
      localBadge: "CỤC BỘ • ĐẦY ĐỦ",
      tutorialButton: "Tutorial",
      tutorialTip: "Mở lại hướng dẫn từng bước cho Google Maps.",
      automatic: "Tự mở khi chưa hoàn tất",
      close: "Đóng tutorial",
      skip: "Bỏ qua",
      back: "Quay lại",
      next: "Tiếp theo",
      finish: "Bắt đầu sử dụng",
      signIn: "Mở trang đăng nhập Google",
      progress: (step, total) => `Bước ${step}/${total}`,
      workflow: {
        sourceTitle: "Nguồn Google Maps",
        sourceDescription:
          "Chọn danh sách địa điểm từ Google Maps để bắt đầu thu thập",
        importTitle: "Danh sách URL địa điểm Maps",
        importDescription: "Nhập tệp CSV chứa liên kết Google Maps",
        savedTitle: "Dữ liệu Maps đã lưu",
        savedDescription: "Dùng URL từ bảng Maps lưu cục bộ",
        fieldsTitle: "Chọn thông tin địa điểm",
        addFields: "Trường Maps",
        selectHint: "Chọn Google Maps trong mục Trường Maps",
        eyebrow: "NGUỒN ĐANG HOẠT ĐỘNG",
        currentTitle: "Google Maps đang mở",
        currentBody:
          "Nhập từ khóa và khu vực. Adam Map sẽ giữ tab chính ở danh sách Google Maps để tự cuộn đến khi hết kết quả, sau đó mới dùng tab phụ để đọc chi tiết/số điện thoại và lưu kết quả cục bộ.",
        detected: "Đã phát hiện tab Google Maps",
        waiting: "Chưa phát hiện tab Google Maps",
        open: "Mở Google Maps",
        keywordLabel: "Từ khóa địa điểm",
        keywordPlaceholder: "Nhập từ khóa để bắt đầu (ví dụ: tiệm vàng, quán cà phê)",
        regionLabel: "Khu vực / thành phố",
        regionPlaceholder: "Ví dụ: Hà Nội, Hồ Chí Minh, Đà Nẵng",
        wardLabel: "Phường / xã",
        wardPlaceholder: "Chọn sau khi chọn tỉnh/thành phố",
        marketLabel: "Quốc gia",
        marketVietnam: "Việt Nam",
        marketThailand: "Thái Lan",
        marketSingapore: "Singapore",
        includeImagesLabel: "Lấy ảnh địa điểm",
        includeImagesHint: "Chậm hơn, chỉ bật khi cần ảnh",
        includeEmailsLabel: "Lấy email công khai",
        includeEmailsHint: "Chỉ quét website/liên kết công khai của địa điểm",
        coverageLabel: "Tự chia toàn bộ phường/xã",
        coverageHint: "Chạy lần lượt các khu vực thuộc tỉnh/thành đã chọn và gộp kết quả",
        speedLabel: "Tốc độ thu thập",
        speedSafe: "An toàn · 1 tab",
        speedBalanced: "Nhanh an toàn · 2 tab chi tiết sau quét",
        speedFast: "Nhanh · 3 tab chi tiết sau quét",
        run: "Tìm và tự động thu thập",
        running: "Đang thu thập…",
        detailing: "Đang đọc chi tiết từng địa điểm…",
        resultTitle: "Kết quả Google Maps",
        saveHint: "Kết quả được lưu cục bộ vào Bảng dữ liệu.",
        openTable: "Mở Bảng dữ liệu",
        backToCollector: "Quay lại thu thập",
        noResults: "Chưa có kết quả. Nhập từ khóa và khu vực để bắt đầu.",
        steps: [
          "Tìm “loại hình + khu vực”",
          "Tự cuộn đến cuối danh sách",
          "Đọc chi tiết và lưu bảng cục bộ",
        ],
      },
      steps: [
        {
          eyebrow: "CHÀO MỪNG",
          title: "Bắt đầu với Adam Map",
          body:
            "Adam Map chuyên thu thập dữ liệu địa điểm từ Google Maps và xử lý hoàn toàn cục bộ trên máy của bạn. Cơ chế đọc chi tiết được giữ từ Ultimate Web Scraper để dữ liệu đủ hơn.",
          bullets: [
            "Google Maps được mở tự động khi bạn mở ứng dụng.",
            "Không cần tài khoản Adam Map hay kết nối máy chủ trung gian.",
            "Kết quả được lưu cục bộ và có thể xuất bất cứ lúc nào.",
          ],
          tip: "Giữ tab Google Maps và side panel Adam Map cùng mở trong lúc chạy.",
        },
        {
          eyebrow: "BƯỚC CHUẨN BỊ",
          title: "Đăng nhập Google Maps",
          body:
            "Nếu Google Maps hiển thị nút Đăng nhập, hãy đăng nhập bằng trang Google chính thức. Adam Map không nhìn thấy và không lưu mật khẩu.",
          bullets: [
            "Đăng nhập giúp Maps tải kết quả ổn định hơn.",
            "Hoàn tất xác minh Google nếu được yêu cầu.",
            "Quay lại tab Maps sau khi đăng nhập xong.",
          ],
          tip: "Bạn có thể dùng Adam Map khi chưa đăng nhập, nhưng số kết quả có thể bị giới hạn.",
          action: "login",
        },
        {
          eyebrow: "TÌM ĐỊA ĐIỂM",
          title: "Nhập từ khóa và khu vực",
          body:
            "Nhập theo cấu trúc “loại hình + khu vực”, ví dụ “tiệm vàng Hà Nội”, rồi để Adam Map mở danh sách Google Maps.",
          bullets: [
            "Chọn khu vực đủ cụ thể để giảm kết quả không liên quan.",
            "Có thể nhập tỉnh/thành hiện hành hoặc tên khu vực quen dùng.",
            "Có thể chạy theo từng phường/xã để bao phủ toàn bộ tỉnh/thành.",
          ],
          tip: "Khu vực càng rộng thì Google Maps càng dễ giới hạn kết quả; chia nhỏ giúp đủ dữ liệu hơn.",
        },
        {
          eyebrow: "TỰ CUỘN",
          title: "Để Adam Map tải hết danh sách",
          body:
            "Sau khi bấm chạy, Adam Map tự cuộn danh sách kết quả bên Google Maps cho đến khi Maps không tải thêm địa điểm.",
          bullets: [
            "Giữ nguyên tab Google Maps trong lúc đang chạy.",
            "Trạng thái sẽ báo số địa điểm đã nhìn thấy.",
            "Nếu Google báo hết danh sách, Adam Map kiểm tra thêm vài vòng rồi dừng.",
            "Google Maps có thể giới hạn khoảng 100–120 kết quả cho một truy vấn; muốn lấy thêm cần chia khu vực nhỏ hơn.",
          ],
          tip: "Không đóng tab Maps khi trạng thái còn đang cuộn.",
        },
        {
          eyebrow: "THU THẬP",
          title: "Lưu dữ liệu cục bộ",
          body:
            "Sau khi cuộn xong danh sách, Adam Map mở từng URL địa điểm trong nền để đọc chi tiết rồi lưu thành bảng dữ liệu cục bộ.",
          bullets: [
            "Dữ liệu gồm tên, danh mục, địa chỉ, điện thoại, đánh giá, website và URL Maps nếu Google hiển thị.",
            "Bước đọc chi tiết có thể lấy thêm giờ mở cửa, tọa độ, place id/cid, ảnh và mô tả nếu Google Maps hiển thị.",
            "Các dòng trùng được giảm bằng URL Maps hoặc tên và địa chỉ.",
            "Có thể chạy thêm lượt khác; dữ liệu không gửi lên máy chủ.",
          ],
          tip: "Nếu cần bao phủ toàn tỉnh/thành, nên chạy theo từng phường/xã.",
        },
        {
          eyebrow: "HOÀN TẤT",
          title: "Kiểm tra và xuất",
          body:
            "Mở Bảng dữ liệu để kiểm tra cột, lọc kết quả thiếu thông tin và xuất file.",
          bullets: [
            "Sắp xếp hoặc lọc theo đánh giá, khu vực và trạng thái website.",
            "Sao chép nhanh hoặc xuất CSV, Excel và JSON.",
            "Bấm nút quay lại để trở về màn hình thu thập Maps.",
          ],
          tip: "Luôn kiểm tra vài dòng đầu và cuối trước khi gửi dữ liệu sang hệ thống khác.",
        },
      ],
    },
    en: {
      badge: "GOOGLE MAPS ONLY",
      localBadge: "LOCAL • FULL",
      tutorialButton: "Tutorial",
      tutorialTip: "Reopen the step-by-step Google Maps tutorial.",
      automatic: "Auto-open until completed",
      close: "Close tutorial",
      skip: "Skip",
      back: "Back",
      next: "Next",
      finish: "Start using Adam Map",
      signIn: "Open Google sign-in",
      progress: (step, total) => `Step ${step}/${total}`,
      workflow: {
        sourceTitle: "Google Maps source",
        sourceDescription:
          "Choose a Google Maps place list to start collecting",
        importTitle: "Maps place URL list",
        importDescription: "Import a CSV containing Google Maps links",
        savedTitle: "Saved Maps data",
        savedDescription: "Use URLs from a locally saved Maps table",
        fieldsTitle: "Choose place information",
        addFields: "Maps fields",
        selectHint: "Choose Google Maps under Maps fields",
        eyebrow: "ACTIVE SOURCE",
        currentTitle: "Google Maps is open",
        currentBody:
          "Enter a keyword and area. Adam Map keeps the main tab on the Google Maps result list, scrolls until the list ends, then uses helper tabs to read phone/detail data and save results locally.",
        detected: "Google Maps tab detected",
        waiting: "No Google Maps tab detected",
        open: "Open Google Maps",
        keywordLabel: "Place keyword",
        keywordPlaceholder: "Enter a keyword to begin (e.g. jewelry store, coffee shop)",
        regionLabel: "Area / city",
        regionPlaceholder: "Example: Hanoi, Ho Chi Minh City, Da Nang",
        wardLabel: "Ward / commune",
        wardPlaceholder: "Choose after selecting a province/city",
        marketLabel: "Country",
        marketVietnam: "Vietnam",
        marketThailand: "Thailand",
        marketSingapore: "Singapore",
        includeImagesLabel: "Collect place images",
        includeImagesHint: "Slower; enable only when needed",
        includeEmailsLabel: "Collect public emails",
        includeEmailsHint: "Only scan public websites and links for the place",
        coverageLabel: "Split into all wards/communes",
        coverageHint: "Run each area in the selected province/city and merge results",
        speedLabel: "Extraction speed",
        speedSafe: "Safe · 1 tab",
        speedBalanced: "Fast safe · 2 detail tabs after scan",
        speedFast: "Fast · 3 detail tabs after scan",
        run: "Search and collect automatically",
        running: "Collecting…",
        detailing: "Reading place details…",
        resultTitle: "Google Maps results",
        saveHint: "Results are saved locally in the Data Table.",
        openTable: "Open Data Table",
        backToCollector: "Back to collection",
        noResults: "No results yet. Enter a keyword and area to begin.",
        steps: [
          "Search “business type + area”",
          "Auto-scroll to the end",
          "Read details and save locally",
        ],
      },
      steps: [
        {
          eyebrow: "WELCOME",
          title: "Get started with Adam Map",
          body:
            "Adam Map specializes in collecting place data from Google Maps and processes everything locally on your device. The detail reader keeps the useful Google Maps runner from Ultimate Web Scraper.",
          bullets: [
            "Google Maps opens automatically when you open the app.",
            "No Adam Map account or intermediary server is required.",
            "Results stay local and can be exported at any time.",
          ],
          tip: "Keep Google Maps and the Adam Map side panel open while a run is active.",
        },
        {
          eyebrow: "PREPARE",
          title: "Sign in to Google Maps",
          body:
            "If Maps displays Sign in, use Google's official page. Adam Map never sees or stores your password.",
          bullets: [
            "Signing in usually makes result loading more consistent.",
            "Complete any verification requested by Google.",
            "Return to the Maps tab when sign-in is complete.",
          ],
          tip: "You can continue without signing in, but Google may limit the number of results.",
          action: "login",
        },
        {
          eyebrow: "FIND PLACES",
          title: "Enter a keyword and area",
          body:
            "Use “business type + area”, such as “jewelry store Hanoi”, and let Adam Map open the Google Maps list.",
          bullets: [
            "Use a specific area to reduce unrelated results.",
            "Use current province/city names or familiar local area names.",
            "For wider coverage, run separate phường/xã searches inside the selected province.",
          ],
          tip: "Very broad areas are more likely to be capped by Google Maps; smaller runs give better coverage.",
        },
        {
          eyebrow: "AUTO-SCROLL",
          title: "Let Adam Map load the list",
          body:
            "After you start, Adam Map scrolls the Google Maps result list until Maps stops loading more places.",
          bullets: [
            "Keep the Google Maps tab open while the run is active.",
            "The status shows how many places have been seen.",
            "When Maps reaches the end, Adam Map verifies a few more rounds before stopping.",
            "Google Maps may cap one query at roughly 100–120 places; smaller areas are needed to find more.",
          ],
          tip: "Do not close Maps while the status still says it is scrolling.",
        },
        {
          eyebrow: "COLLECT",
          title: "Save local data",
          body:
            "After the list finishes scrolling, Adam Map opens each place URL in the background, reads the detail page, then saves a local data table.",
          bullets: [
            "Fields include name, category, address, phone, rating, website, and Maps URL when Google shows them.",
            "The detail step can also capture hours, coordinates, place id/cid, images, and description when Maps exposes them.",
            "Duplicate rows are reduced by Maps URL or name and address.",
            "You can run another batch without sending data to a server.",
          ],
          tip: "For full province coverage, Adam Map can queue separate phường/xã searches and merge duplicate places.",
        },
        {
          eyebrow: "FINISH",
          title: "Review and export",
          body:
            "Open the Data Table, review columns, filter incomplete results, and export a file.",
          bullets: [
            "Sort or filter by rating, area, and website status.",
            "Copy quickly or export CSV, Excel, and JSON.",
            "Use the back button to return to Maps collection.",
          ],
          tip: "Always inspect the first and last few rows before sending data elsewhere.",
        },
      ],
    },
  };

  const style = document.createElement("style");
  style.textContent = `
    body[data-adam-map-mode-active="true"] {
      box-sizing: border-box;
      padding-top: 46px !important;
    }
    body[data-adam-map-mode-active="true"] #root {
      height: calc(100vh - 46px) !important;
      min-height: 0 !important;
    }
    [data-adam-map-top-dock] {
      position: fixed;
      top: 7px;
      left: 50%;
      z-index: 100006;
      display: flex;
      align-items: center;
      gap: 7px;
      max-width: calc(100vw - 16px);
      padding: 3px;
      border: 1px solid rgba(51, 65, 85, .7);
      border-radius: 13px;
      background: rgba(2, 6, 23, .96);
      box-shadow: 0 8px 26px rgba(0, 0, 0, .4);
      transform: translateX(-50%);
    }
    [data-adam-map-top-dock] > [data-adam-map-mode-badge],
    [data-adam-map-top-dock] > [data-adam-map-local-badge],
    [data-adam-map-top-dock] > [data-adam-map-language-switch],
    [data-adam-map-top-dock] > [data-adam-map-guide-button],
    [data-adam-map-top-dock] > [data-adam-map-tutorial-button],
    [data-adam-map-top-dock] > [data-adam-map-about-button] {
      position: static !important;
      inset: auto !important;
      transform: none !important;
      box-shadow: none !important;
      white-space: nowrap;
    }
    [data-adam-map-top-dock] > [data-adam-map-local-badge],
    [data-adam-map-top-dock] > [data-adam-map-mode-badge] {
      padding: 5px 8px;
    }
    [data-adam-map-support-dock] {
      position: fixed;
      left: 10px;
      top: 54px;
      bottom: auto;
      z-index: 100004;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    [data-adam-map-support-dock] > [data-adam-map-guide-button],
    [data-adam-map-support-dock] > [data-adam-map-tutorial-button],
    [data-adam-map-support-dock] > [data-adam-map-about-button] {
      position: static !important;
      inset: auto !important;
      min-height: 32px;
      margin: 0 !important;
      transform: none !important;
    }
    [data-adam-map-about-button] {
      min-height: 32px;
      padding: 6px 10px;
      border: 1px solid rgba(18,191,234,.45);
      border-radius: 10px;
      color: #dff9ff;
      background: rgba(7,26,61,.88);
      cursor: pointer;
      font: 800 10px/1 ui-sans-serif, system-ui, sans-serif;
    }
    [data-adam-map-about] {
      position: fixed;
      inset: 0;
      z-index: 100070;
      display: grid;
      place-items: center;
      padding: 18px;
      background: rgba(7,26,61,.55);
      -webkit-backdrop-filter: blur(12px);
      backdrop-filter: blur(12px);
    }
    [data-adam-map-about-panel] {
      width: min(760px, 100%);
      max-height: calc(100vh - 36px);
      overflow: auto;
      padding: 24px 28px 30px;
      border: 1px solid rgba(255,255,255,.7);
      border-radius: 24px;
      color: #e8f4ff;
      background: #071a3d;
      box-shadow: 0 24px 70px rgba(7,26,61,.4);
    }
    [data-adam-map-about-header] { display:flex; align-items:center; justify-content:space-between; gap:16px; }
    [data-adam-map-about-header] h1 { margin:0; color:#fff; font-size:24px; }
    [data-adam-map-about-close] { border:0; color:#fff; background:transparent; font-size:28px; cursor:pointer; }
    [data-adam-map-about-panel] img { display:block; width:92px; height:92px; margin:18px auto; border-radius:50%; object-fit:cover; border:4px solid #12bfea; background:#e2a62b; }
    [data-adam-map-about-panel] h2 { margin:22px 0 8px; color:#55d6f5; font-size:18px; }
    [data-adam-map-about-panel] p, [data-adam-map-about-panel] li { color:#c7d8e8; font-size:13px; line-height:1.65; }
    [data-adam-map-about-panel] ul { padding-left:20px; }
    [data-adam-map-about-links] { display:flex; flex-wrap:wrap; gap:8px; }
    [data-adam-map-about-links] a { padding:7px 10px; border:1px solid rgba(18,191,234,.45); border-radius:10px; color:#dff9ff; background:rgba(18,191,234,.12); text-decoration:none; font-weight:800; }
    [data-adam-map-about-links] a:hover { background:rgba(18,191,234,.25); }
    [data-adam-map-reset] { padding:10px 12px; border:1px solid rgba(242,96,82,.7); border-radius:10px; color:#8f241b; background:#fff1f0; cursor:pointer; font:800 13px/1.2 ui-sans-serif,system-ui,sans-serif; }
    [data-adam-map-reset]:hover { background:#ffe2df; }
    [data-adam-map-reset][hidden] { display:none; }
    [data-adam-map-workflow-hero] {
      display: grid;
      grid-template-columns: minmax(180px, 1fr) minmax(240px, 1.4fr);
      gap: 14px;
      margin: 14px 0 18px;
      padding: 16px;
      border: 1px solid rgba(56, 189, 248, .35);
      border-radius: 16px;
      color: #e5eefc;
      background:
        radial-gradient(circle at 12% 0%, rgba(14, 165, 233, .2), transparent 36%),
        linear-gradient(135deg, rgba(8, 47, 73, .72), rgba(7, 17, 38, .95));
      box-shadow: inset 0 1px rgba(255, 255, 255, .04);
      font-family: ui-sans-serif, system-ui, sans-serif;
    }
    [data-adam-map-workflow-map] {
      position: relative;
      min-height: 132px;
      overflow: hidden;
      border: 1px solid rgba(96, 165, 250, .3);
      border-radius: 13px;
      background:
        linear-gradient(32deg, transparent 46%, rgba(34, 211, 238, .2) 47% 51%, transparent 52%),
        linear-gradient(145deg, transparent 38%, rgba(74, 222, 128, .17) 39% 57%, transparent 58%),
        repeating-linear-gradient(90deg, rgba(148, 163, 184, .08) 0 1px, transparent 1px 34px),
        repeating-linear-gradient(0deg, rgba(148, 163, 184, .08) 0 1px, transparent 1px 29px),
        #07101f;
    }
    [data-adam-map-workflow-map]::before,
    [data-adam-map-workflow-map]::after {
      position: absolute;
      display: grid;
      width: 34px;
      height: 34px;
      place-items: center;
      border-radius: 50% 50% 50% 8px;
      color: #03111f;
      background: #facc15;
      box-shadow: 0 8px 22px rgba(0, 0, 0, .38);
      content: "A";
      font-size: 15px;
      font-weight: 1000;
      transform: rotate(-45deg);
    }
    [data-adam-map-workflow-map]::before {
      top: 24px;
      left: 28%;
    }
    [data-adam-map-workflow-map]::after {
      right: 20%;
      bottom: 18px;
      color: white;
      background: #38bdf8;
      content: "●";
    }
    [data-adam-map-workflow-map] span {
      position: absolute;
      left: 14px;
      bottom: 12px;
      padding: 5px 8px;
      border: 1px solid rgba(34, 211, 238, .35);
      border-radius: 999px;
      color: #a5f3fc;
      background: rgba(2, 6, 23, .82);
      font-size: 9px;
      font-weight: 800;
    }
    [data-adam-map-workflow-map] [data-adam-map-map-label] {
      position: absolute;
      padding: 0;
      border: 0;
      color: rgba(226, 232, 240, .82);
      background: transparent;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: .04em;
    }
    [data-adam-map-workflow-map] [data-adam-map-map-label="city"] {
      top: 48%;
      left: 46%;
      color: #dbeafe;
      font-size: 15px;
    }
    [data-adam-map-workflow-map] [data-adam-map-map-label="route"] {
      top: 28%;
      right: 12%;
      transform: rotate(-22deg);
    }
    [data-adam-map-workflow-content] {
      min-width: 0;
    }
    [data-adam-map-workflow-eyebrow] {
      color: #38bdf8;
      font-size: 9px;
      font-weight: 900;
      letter-spacing: .12em;
    }
    [data-adam-map-workflow-content] h3 {
      margin: 5px 0;
      color: #f8fafc;
      font-size: 16px;
      line-height: 1.25;
    }
    [data-adam-map-workflow-content] p {
      margin: 0;
      color: #b8c5d6;
      font-size: 10px;
      line-height: 1.5;
    }
    [data-adam-map-workflow-status] {
      display: flex;
      align-items: center;
      gap: 7px;
      margin-top: 9px;
      color: #86efac;
      font-size: 9px;
      font-weight: 800;
    }
    [data-adam-map-workflow-status][data-found="false"] {
      color: #fbbf24;
    }
    [data-adam-map-workflow-status]::before {
      width: 7px;
      height: 7px;
      border-radius: 999px;
      background: currentColor;
      box-shadow: 0 0 10px currentColor;
      content: "";
    }
    [data-adam-map-workflow-steps] {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 10px;
    }
    [data-adam-map-workflow-steps] span {
      padding: 5px 7px;
      border: 1px solid rgba(71, 85, 105, .72);
      border-radius: 8px;
      color: #cbd5e1;
      background: rgba(15, 23, 42, .68);
      font-size: 8px;
      font-weight: 700;
    }
    [data-adam-map-workflow-open] {
      margin-top: 10px;
      padding: 7px 10px;
      border: 1px solid rgba(250, 204, 21, .48);
      border-radius: 9px;
      color: #111827;
      background: #facc15;
      cursor: pointer;
      font-size: 9px;
      font-weight: 900;
    }
    [data-adam-map-collector-form] {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      align-items: start;
      gap: 8px;
      margin-top: 12px;
      padding-top: 11px;
      border-top: 1px solid rgba(71, 85, 105, .55);
    }
    [data-adam-map-collector-field] {
      display: grid;
      gap: 4px;
      min-width: 0;
    }
    [data-adam-map-collector-field] label {
      color: #93c5fd;
      font-size: 8px;
      font-weight: 900;
      letter-spacing: .04em;
    }
    [data-adam-map-collector-field] input,
    [data-adam-map-collector-field] select {
      width: 100%;
      min-height: 31px;
      box-sizing: border-box;
      padding: 7px 8px;
      border: 1px solid rgba(100, 116, 139, .7);
      border-radius: 8px;
      color: #e2e8f0;
      background: rgba(2, 6, 23, .74);
      outline: none;
      font: 700 9px/1.2 ui-sans-serif, system-ui, sans-serif;
    }
    [data-adam-map-collector-field] input:focus,
    [data-adam-map-collector-field] select:focus {
      border-color: #22d3ee;
      box-shadow: 0 0 0 2px rgba(34, 211, 238, .15);
    }
    [data-adam-map-collector-check] {
      grid-column: 1 / -1;
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 31px;
      box-sizing: border-box;
      padding: 7px 9px;
      border: 1px solid rgba(56, 189, 248, .24);
      border-radius: 9px;
      color: #cbd5e1;
      background: rgba(15, 23, 42, .44);
      cursor: pointer;
      font-size: 10px;
      font-weight: 900;
    }
    [data-adam-map-collector-check] input {
      width: 15px;
      height: 15px;
      accent-color: #38bdf8;
    }
    [data-adam-map-collector-check] span {
      color: #94a3b8;
      font-size: 9px;
      font-weight: 700;
    }
    [data-adam-map-collector-submit] {
      grid-column: 1 / -1;
      align-self: end;
      min-height: 31px;
      padding: 7px 8px;
      border: 0;
      border-radius: 8px;
      color: #06283b;
      background: linear-gradient(135deg, #22d3ee, #60a5fa);
      cursor: pointer;
      font: 900 9px/1.2 ui-sans-serif, system-ui, sans-serif;
    }
    [data-adam-map-collector-submit]:disabled {
      cursor: not-allowed;
      opacity: .42;
      filter: grayscale(.35);
    }
    [data-adam-map-keyword-field][data-empty="true"] input:not(:focus) {
      border-color: #f59e0b;
      box-shadow: 0 0 0 2px rgba(245,158,11,.18), 0 0 18px rgba(245,158,11,.18);
      animation: adamMapKeywordPulse 1.8s ease-in-out infinite;
    }
    @keyframes adamMapKeywordPulse {
      0%, 100% { transform: translateY(0); opacity: .84; }
      50% { transform: translateY(-1px); opacity: 1; }
    }
    [data-adam-map-run-controls] { display: flex; flex-wrap: wrap; gap: 8px; grid-column: 1 / -1; }
    [data-adam-map-run-controls] button { flex: 1; min-height: 30px; padding: 7px 10px; border: 1px solid #0798c5; border-radius: 9px; color: #075275; background: #e8f9fd; cursor: pointer; font: 800 11px/1.2 ui-sans-serif, system-ui, sans-serif; }
    [data-adam-map-run-controls] button[data-stop] { border-color: #f26052; color: #a42b22; background: #fff1f0; }
    [data-adam-map-run-controls] button[data-adam-map-reset] { flex-basis: 100%; color: #8f241b; border-color: rgba(242,96,82,.7); background: #fff1f0; }
    [data-adam-map-run-controls] button:disabled { opacity: .5; cursor: not-allowed; }
    [data-adam-map-collector-status] {
      grid-column: 1 / -1;
      min-height: 15px;
      color: #a5f3fc;
      font-size: 9px;
      line-height: 1.4;
    }
    [data-adam-map-elapsed] {
      grid-column: 1 / -1;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 28px;
      padding: 5px 10px;
      border: 1px solid #0798c5;
      border-radius: 8px;
      color: #063b59;
      background: #dff7fc;
      font: 900 13px/1.2 ui-sans-serif, system-ui, sans-serif;
      letter-spacing: .02em;
    }
    [data-adam-map-progress] {
      grid-column: 1 / -1;
      display: grid;
      gap: 5px;
      margin-top: 2px;
    }
    [data-adam-map-progress-track] {
      height: 8px;
      overflow: hidden;
      border: 1px solid #a9bbc9;
      border-radius: 0;
      background: #e8f0f5;
    }
    [data-adam-map-progress-bar] {
      width: 0%;
      height: 100%;
      background: #005ca8;
      transition: width .35s ease;
    }
    [data-adam-map-progress][data-indeterminate="true"] [data-adam-map-progress-bar] {
      width: 38%;
      animation: adam-map-progress-slide 1.2s ease-in-out infinite alternate;
    }
    [data-adam-map-progress-label] {
      color: #526d82;
      font-size: 10px;
      font-weight: 700;
    }
    [data-adam-map-tab-warning] {
      grid-column: 1 / -1;
      display: none;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 8px 10px;
      border: 1px solid rgba(242, 96, 82, .35);
      border-radius: 12px;
      color: #7f1d1d;
      background: rgba(255, 241, 240, .92);
      font-size: 10px;
      font-weight: 700;
    }
    [data-adam-map-tab-warning][data-visible="true"] { display: flex; }
    [data-adam-map-tab-warning] button {
      flex: 0 0 auto;
      padding: 5px 8px;
      border: 1px solid #f26052;
      border-radius: 8px;
      color: #fff;
      background: #f26052;
      cursor: pointer;
      font: inherit;
    }
    @keyframes adam-map-progress-slide {
      from { transform: translateX(-105%); }
      to { transform: translateX(265%); }
    }
    [data-adam-map-completion-toast] {
      position: fixed;
      inset: 0;
      z-index: 100060;
      display: grid;
      place-items: center;
      padding: 16px;
      background: rgba(3, 15, 30, .58);
      font: 700 13px/1.4 Inter, ui-sans-serif, system-ui, sans-serif;
    }
    [data-adam-map-completion-card] {
      width: min(390px, 100%);
      padding: 22px;
      border: 1px solid #38bdf8;
      border-top: 5px solid #2e9d63;
      border-radius: 16px;
      color: #102a43;
      background: #fff;
      box-shadow: 0 22px 70px rgba(0, 20, 50, .38);
    }
    [data-adam-map-completion-card] h2 { margin: 0 0 8px; font-size: 19px; }
    [data-adam-map-completion-card] p { margin: 0 0 16px; color: #526d82; }
    [data-adam-map-completion-actions] { display: flex; gap: 8px; justify-content: flex-end; }
    [data-adam-map-completion-actions] button {
      padding: 8px 12px; border-radius: 9px; cursor: pointer; font: inherit;
      border: 1px solid #a9bbc9; color: #24415d; background: #eef4f8;
    }
    [data-adam-map-completion-actions] button[data-open-table] { border-color: #005ca8; color: #fff; background: #005ca8; }
    [data-adam-map-recovery] { position: fixed; inset: 0; z-index: 100061; display: grid; place-items: center; padding: 16px; background: rgba(2,10,24,.72); }
    [data-adam-map-recovery-card] { width: min(390px,100%); padding: 22px; border: 1px solid #12bfea; border-radius: 16px; background: linear-gradient(145deg,#071a3d,#0b315a); color: #e5f9ff; box-shadow: 0 22px 70px rgba(0,20,50,.52); }
    [data-adam-map-recovery-card] h2 { margin: 0 0 8px; font-size: 19px; }
    [data-adam-map-recovery-card] p { margin: 0 0 16px; color: #b8d7e8; }
    [data-adam-map-recovery-actions] { display: flex; gap: 8px; justify-content: flex-end; }
    [data-adam-map-recovery-actions] button { padding: 8px 12px; border: 1px solid rgba(56,189,248,.5); border-radius: 9px; color: #dff7ff; background: rgba(15,48,84,.75); cursor: pointer; font: inherit; }
    [data-adam-map-recovery-actions] button[data-resume] { border-color: #12bfea; color: #06283b; background: #12bfea; }
    }
    [data-adam-map-collector-results] {
      margin-top: 12px;
      padding: 12px;
      border: 1px solid rgba(56, 189, 248, .28);
      border-radius: 13px;
      background: rgba(2, 6, 23, .55);
      color: #cbd5e1;
      font-family: ui-sans-serif, system-ui, sans-serif;
    }
    [data-adam-map-results-head] {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    [data-adam-map-results-head] strong {
      color: #f8fafc;
      font-size: 14px;
    }
    [data-adam-map-results-head] span {
      color: #67e8f9;
      font-size: 12px;
      font-weight: 900;
    }
    [data-adam-map-results-table] {
      width: 100%;
      margin-top: 9px;
      border-collapse: collapse;
      font-size: 12px;
    }
    [data-adam-map-results-table-wrap] {
      max-width: 100%;
      overflow-x: auto;
    }
    [data-adam-map-results-table] th,
    [data-adam-map-results-table] td {
      max-width: 180px;
      padding: 8px 6px;
      overflow: hidden;
      border-bottom: 1px solid rgba(51, 65, 85, .6);
      text-align: left;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    [data-adam-map-results-table] th {
      color: #7dd3fc;
      font-size: 10px;
      letter-spacing: .04em;
    }
    [data-adam-map-results-note] {
      margin-top: 8px;
      color: #94a3b8;
      font-size: 11px;
    }
    [data-adam-map-results-open] {
      margin-top: 9px;
      padding: 6px 9px;
      border: 1px solid rgba(34, 211, 238, .4);
      border-radius: 8px;
      color: #a5f3fc;
      background: rgba(8, 47, 73, .64);
      cursor: pointer;
      font: 800 11px/1 ui-sans-serif, system-ui, sans-serif;
    }
    [data-adam-map-results-open][disabled],
    [data-adam-map-collector-shell-open-table][disabled],
    [data-adam-map-completion-actions] button[data-open-table][disabled] {
      border-color: #b8c7d3;
      color: #8a9aaa;
      background: #e8eef3;
      box-shadow: none;
      cursor: not-allowed;
      opacity: .86;
    }
    [data-adam-map-collector-shell] {
      min-height: 100%;
      box-sizing: border-box;
      padding: 18px;
      color: #e5eefc;
      background: #020617;
      font-family: ui-sans-serif, system-ui, sans-serif;
    }
    [data-adam-map-collector-shell-header] {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 16px;
      padding-bottom: 14px;
      border-bottom: 1px solid rgba(51, 65, 85, .75);
    }
    [data-adam-map-collector-shell-brand] {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }
    [data-adam-map-collector-shell-brand] img {
      width: 42px;
      height: 42px;
      border-radius: 10px;
    }
    [data-adam-map-collector-shell-brand] strong {
      display: block;
      color: #ffe100;
      font-size: 20px;
      line-height: 1.1;
    }
    [data-adam-map-collector-shell-brand] span {
      display: block;
      margin-top: 4px;
      color: #b8c5d6;
      font-size: 12px;
      font-weight: 700;
    }
    [data-adam-map-collector-shell-open-table] {
      min-height: 34px;
      padding: 8px 11px;
      border: 1px solid rgba(56, 189, 248, .4);
      border-radius: 9px;
      color: #a5f3fc;
      background: rgba(8, 47, 73, .65);
      cursor: pointer;
      font: 800 11px/1 ui-sans-serif, system-ui, sans-serif;
      white-space: nowrap;
    }
    [data-adam-map-collector-shell] [data-adam-map-workflow-hero] {
      margin-top: 0;
    }
    [data-adam-map-map-hidden="true"] { display: none !important; }
    [data-adam-map-mode-badge] {
      position: fixed;
      right: 10px;
      bottom: 72px;
      z-index: 100001;
      padding: 4px 8px;
      border: 1px solid rgba(248, 113, 113, .45);
      border-radius: 999px;
      color: #fecaca;
      background: rgba(69, 10, 10, .9);
      box-shadow: 0 6px 20px rgba(0, 0, 0, .3);
      font: 800 9px/1.2 ui-sans-serif, system-ui, sans-serif;
      letter-spacing: .07em;
      pointer-events: none;
    }
    [data-adam-map-tutorial-button] {
      position: fixed;
      left: 105px;
      bottom: 10px;
      z-index: 100003;
      min-height: 30px;
      padding: 5px 10px;
      border: 1px solid rgba(248, 113, 113, .46);
      border-radius: 10px;
      color: #fee2e2;
      background: rgba(69, 10, 10, .94);
      box-shadow: 0 8px 24px rgba(0, 0, 0, .38);
      cursor: pointer;
      font: 800 10px/1 ui-sans-serif, system-ui, sans-serif;
    }
    [data-adam-map-tutorial-button]:hover {
      border-color: #fb7185;
      background: rgba(127, 29, 29, .96);
    }
    [data-adam-map-tutorial] {
      position: fixed;
      inset: 0;
      z-index: 100050;
      display: grid;
      place-items: center;
      padding: 10px;
      color: #e5eefc;
      font-family: ui-sans-serif, system-ui, sans-serif;
    }
    [data-adam-map-tutorial-backdrop] {
      position: absolute;
      inset: 0;
      background: rgba(2, 6, 23, .82);
      backdrop-filter: blur(6px);
    }
    [data-adam-map-tutorial-panel] {
      position: relative;
      width: min(760px, calc(100vw - 20px));
      max-height: calc(100vh - 20px);
      overflow: auto;
      box-sizing: border-box;
      padding: 18px;
      border: 1px solid rgba(56, 189, 248, .35);
      border-radius: 20px;
      background:
        radial-gradient(circle at 85% 0%, rgba(14, 165, 233, .16), transparent 32%),
        #071126;
      box-shadow: 0 28px 80px rgba(0, 0, 0, .68);
    }
    [data-adam-map-tutorial-header] {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    [data-adam-map-tutorial-progress] {
      color: #38bdf8;
      font-size: 10px;
      font-weight: 900;
      letter-spacing: .1em;
    }
    [data-adam-map-tutorial-toggle] {
      display: flex;
      align-items: center;
      gap: 7px;
      color: #b9c7d9;
      cursor: pointer;
      font-size: 10px;
      font-weight: 700;
    }
    [data-adam-map-tutorial-toggle] input {
      width: 16px;
      height: 16px;
      accent-color: #22d3ee;
    }
    [data-adam-map-tutorial-close] {
      display: grid;
      width: 32px;
      height: 32px;
      place-items: center;
      padding: 0;
      border: 1px solid rgba(148, 163, 184, .25);
      border-radius: 9px;
      color: #cbd5e1;
      background: rgba(15, 23, 42, .72);
      cursor: pointer;
      font-size: 17px;
    }
    [data-adam-map-tutorial-hero] {
      display: block;
      width: 100%;
      height: clamp(180px, 31vh, 270px);
      margin: 13px 0 15px;
      object-fit: contain;
      border: 1px solid rgba(59, 130, 246, .28);
      border-radius: 14px;
      background: #020617;
    }
    [data-adam-map-tutorial-eyebrow] {
      color: #fb7185;
      font-size: 10px;
      font-weight: 900;
      letter-spacing: .12em;
    }
    [data-adam-map-tutorial] h1 {
      margin: 5px 0 7px;
      color: #f8fafc;
      font-size: 23px;
      line-height: 1.2;
    }
    [data-adam-map-tutorial-body] {
      margin: 0;
      color: #cbd5e1;
      font-size: 13px;
      line-height: 1.55;
    }
    [data-adam-map-tutorial] ul {
      display: grid;
      gap: 6px;
      margin: 13px 0;
      padding: 0;
      list-style: none;
    }
    [data-adam-map-tutorial] li {
      position: relative;
      padding: 8px 10px 8px 34px;
      border: 1px solid rgba(51, 65, 85, .72);
      border-radius: 10px;
      color: #c5d2e3;
      background: rgba(15, 23, 42, .55);
      font-size: 11px;
      line-height: 1.45;
    }
    [data-adam-map-tutorial] li::before {
      position: absolute;
      left: 11px;
      top: 9px;
      color: #22d3ee;
      content: "✓";
      font-weight: 900;
    }
    [data-adam-map-tutorial-tip] {
      padding: 9px 11px;
      border-left: 3px solid #f97316;
      border-radius: 0 9px 9px 0;
      color: #fed7aa;
      background: rgba(124, 45, 18, .25);
      font-size: 11px;
      line-height: 1.45;
    }
    [data-adam-map-tutorial-actions] {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-top: 15px;
    }
    [data-adam-map-tutorial-actions] > div {
      display: flex;
      gap: 7px;
    }
    [data-adam-map-tutorial] button {
      min-height: 34px;
      padding: 8px 13px;
      border: 1px solid rgba(71, 85, 105, .7);
      border-radius: 10px;
      color: #dbeafe;
      background: rgba(15, 23, 42, .8);
      cursor: pointer;
      font: 800 11px/1 ui-sans-serif, system-ui, sans-serif;
    }
    [data-adam-map-tutorial] button[data-primary] {
      border: 0;
      color: #06283b;
      background: linear-gradient(135deg, #22d3ee, #60a5fa);
    }
    [data-adam-map-tutorial] button[data-login] {
      border-color: rgba(251, 113, 133, .5);
      color: #ffe4e6;
      background: rgba(127, 29, 29, .55);
    }
    [data-adam-map-tutorial-dots] {
      display: flex;
      gap: 5px;
      margin-top: 13px;
    }
    [data-adam-map-tutorial-dots] button {
      width: 8px;
      min-height: 8px;
      padding: 0;
      border: 0;
      border-radius: 999px;
      background: #334155;
    }
    [data-adam-map-tutorial-dots] button[aria-current="step"] {
      width: 24px;
      background: #22d3ee;
    }
    [data-adam-map-tutorial] button:focus-visible,
    [data-adam-map-tutorial-button]:focus-visible {
      outline: 2px solid #facc15;
      outline-offset: 2px;
    }
    @media (max-width: 520px) {
      [data-adam-map-top-dock] {
        gap: 3px;
        width: calc(100vw - 12px);
        justify-content: center;
      }
      [data-adam-map-top-dock] > [data-adam-map-local-badge],
      [data-adam-map-top-dock] > [data-adam-map-mode-badge] {
        padding-inline: 5px;
        font-size: 8px;
      }
      [data-adam-map-top-dock] [data-language-label] { display: none; }
      [data-adam-map-support-dock] { gap: 7px; }
      [data-adam-map-collector-shell] { padding: 12px; }
      [data-adam-map-collector-shell-header] {
        align-items: flex-start;
        flex-direction: column;
      }
      [data-adam-map-workflow-hero] {
        grid-template-columns: 1fr;
        padding: 12px;
      }
      [data-adam-map-workflow-map] { min-height: 96px; }
      [data-adam-map-collector-form] { grid-template-columns: 1fr; }
      [data-adam-map-collector-submit] { width: 100%; }
      [data-adam-map-tutorial-panel] { padding: 14px; }
      [data-adam-map-tutorial-header] { align-items: flex-start; }
      [data-adam-map-tutorial-toggle] span { display: none; }
      [data-adam-map-tutorial-actions] { align-items: flex-end; }
      [data-adam-map-tutorial-actions] > div { flex-direction: column-reverse; }
    }

    /* Adam system visual language: ocean blue, light panels, metro controls. */
    [data-adam-map-collector-shell] {
      color: #102a43;
      background: #eef4f8;
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }
    [data-adam-map-collector-shell-header] {
      border-bottom-color: #cbd8e3;
    }
    [data-adam-map-collector-shell-brand] span,
    [data-adam-map-workflow-content] p,
    [data-adam-map-collector-status] {
      color: #526d82;
    }
    [data-adam-map-workflow-hero] {
      border: 1px solid #cbd8e3;
      border-top: 5px solid #005ca8;
      border-radius: 0;
      color: #102a43;
      background: rgba(255, 255, 255, .96);
      box-shadow: 0 16px 40px rgba(28, 60, 84, .08);
    }
    [data-adam-map-workflow-map] {
      border-color: #a9bbc9;
    }
    [data-adam-map-workflow-eyebrow],
    [data-adam-map-collector-field] label {
      color: #005ca8;
    }
    [data-adam-map-workflow-content] h3,
    [data-adam-map-results-head] strong {
      color: #003566;
    }
    [data-adam-map-workflow-steps] span {
      border-color: #cbd8e3;
      border-radius: 0;
      color: #24485f;
      background: #f8fbfd;
    }
    [data-adam-map-workflow-open],
    [data-adam-map-collector-submit] {
      border-radius: 0;
      color: #fff;
      background: #005ca8;
      text-transform: uppercase;
      letter-spacing: .06em;
    }
    [data-adam-map-collector-field] input,
    [data-adam-map-collector-field] select {
      border-color: #a9bbc9;
      border-radius: 0;
      color: #102a43;
      background: #fff;
      font-family: Inter, ui-sans-serif, system-ui, sans-serif;
      font-size: 12px;
    }
    [data-adam-map-collector-field] input:focus,
    [data-adam-map-collector-field] select:focus {
      border-color: #005ca8;
      box-shadow: 0 0 0 2px rgba(0, 92, 168, .16);
    }
    [data-adam-map-collector-check] {
      border-color: #d9e3ea;
      border-radius: 0;
      color: #24485f;
      background: #f8fbfd;
    }
    [data-adam-map-collector-check] span,
    [data-adam-map-results-note] {
      color: #526d82;
    }
    [data-adam-map-collector-results] {
      border-color: #cbd8e3;
      border-radius: 0;
      color: #102a43;
      background: #fff;
      box-shadow: 0 16px 40px rgba(28, 60, 84, .08);
    }
    [data-adam-map-results-table] th,
    [data-adam-map-results-table] td {
      border-bottom-color: #e2e8f0;
    }
    [data-adam-map-results-table] th {
      color: #005ca8;
    }
    [data-adam-map-results-table] td {
      color: #102a43;
    }
    [data-adam-map-results-open],
    [data-adam-map-collector-shell-open-table] {
      border-color: #005ca8;
      border-radius: 0;
      color: #005ca8;
      background: #fff;
    }

    /* Adam Group theme: navy, cyan, coral and macOS glass. */
    [data-adam-map-collector-shell] {
      --adam-group-navy: #071a3d;
      --adam-group-navy-soft: #0b315a;
      --adam-group-cyan: #12bfea;
      --adam-group-cyan-dark: #0798c5;
      --adam-group-coral: #f26052;
      --adam-group-text: #10233f;
      --adam-group-muted: #52647d;
      color: var(--adam-group-text);
      background:
        radial-gradient(circle at 10% 0%, rgba(85, 214, 245, .25), transparent 36%),
        radial-gradient(circle at 90% 100%, rgba(242, 96, 82, .16), transparent 40%),
        linear-gradient(145deg, rgba(230, 247, 252, .82), rgba(7, 26, 61, .15));
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Segoe UI", sans-serif;
    }
    [data-adam-map-collector-shell-header] {
      padding: 14px 16px;
      border: 1px solid rgba(255,255,255,.7);
      border-radius: 16px;
      background:
        radial-gradient(circle at 78% 0%, rgba(18,191,234,.28), transparent 34%),
        linear-gradient(110deg, rgba(7,26,61,.99), rgba(8,48,84,.98) 58%, rgba(7,93,120,.96));
      box-shadow: 0 8px 28px rgba(7,38,74,.27), inset 0 1px 0 rgba(255,255,255,.22);
    }
    [data-adam-map-collector-shell-brand] strong {
      color: #fff;
      letter-spacing: .015em;
    }
    [data-adam-map-collector-shell-brand] span {
      color: rgba(229,249,255,.88);
      margin-top: 0;
      font-size: 16px;
      font-weight: 800;
    }
    [data-adam-map-collector-shell-open-table],
    [data-adam-map-workflow-open],
    [data-adam-map-collector-submit] {
      border: 1px solid rgba(255,255,255,.45);
      border-radius: 12px;
      color: #fff;
      background: var(--adam-group-cyan-dark, #0798c5);
      box-shadow: 0 6px 18px rgba(5,49,112,.18), inset 0 1px 0 rgba(255,255,255,.24);
      text-transform: none;
      letter-spacing: .01em;
    }
    [data-adam-map-workflow-hero] {
      border: 1px solid rgba(255,255,255,.7);
      border-top: 3px solid var(--adam-group-cyan, #12bfea);
      border-radius: 24px;
      background: rgba(247,251,255,.78);
      box-shadow: 0 24px 70px rgba(7,26,61,.25), 0 5px 18px rgba(7,26,61,.12), inset 0 1px 0 rgba(255,255,255,.95);
      -webkit-backdrop-filter: blur(24px) saturate(160%);
      backdrop-filter: blur(24px) saturate(160%);
    }
    [data-adam-map-workflow-map] {
      border-color: rgba(18,191,234,.32);
      border-radius: 18px;
      box-shadow: inset 0 1px 0 rgba(255,255,255,.12);
    }
    [data-adam-map-workflow-eyebrow],
    [data-adam-map-collector-field] label,
    [data-adam-map-results-table] th {
      color: var(--adam-group-cyan-dark, #0798c5);
    }
    [data-adam-map-workflow-content] h3,
    [data-adam-map-results-head] strong {
      color: var(--adam-group-navy, #071a3d);
    }
    [data-adam-map-workflow-content] p,
    [data-adam-map-collector-status],
    [data-adam-map-progress-label],
    [data-adam-map-results-note] {
      color: var(--adam-group-muted, #52647d);
    }
    [data-adam-map-collector-field] input,
    [data-adam-map-collector-field] select {
      min-height: 36px;
      border: 1px solid rgba(18,191,234,.24);
      border-radius: 10px;
      color: var(--adam-group-text, #10233f);
      background: rgba(255,255,255,.9);
      font-family: inherit;
      font-size: 12px;
    }
    [data-adam-map-collector-field] input:focus,
    [data-adam-map-collector-field] select:focus {
      border-color: var(--adam-group-cyan, #12bfea);
      box-shadow: 0 0 0 3px rgba(18,191,234,.16);
    }
    [data-adam-map-collector-check] {
      min-height: 36px;
      border: 1px solid rgba(18,191,234,.16);
      border-radius: 12px;
      color: #27415f;
      background: rgba(255,255,255,.72);
    }
    [data-adam-map-collector-results] {
      border: 1px solid rgba(255,255,255,.7);
      border-radius: 16px;
      padding: 16px;
      color: var(--adam-group-text, #10233f);
      background: rgba(255,255,255,.82);
      box-shadow: 0 18px 42px rgba(18,61,112,.16), inset 0 1px 0 #fff;
      -webkit-backdrop-filter: blur(22px) saturate(155%);
      backdrop-filter: blur(22px) saturate(155%);
    }
    [data-adam-map-results-table] th,
    [data-adam-map-results-table] td {
      border-bottom-color: rgba(18,191,234,.16);
    }
    [data-adam-map-progress-track] {
      border-color: rgba(18,191,234,.24);
      border-radius: 999px;
      background: rgba(235,244,255,.8);
    }
    [data-adam-map-progress-bar] {
      border-radius: 999px;
      background: linear-gradient(90deg, var(--adam-group-cyan, #12bfea), var(--adam-group-cyan-dark, #0798c5));
    }
    [data-adam-map-mode-badge] {
      border-color: rgba(242,96,82,.55);
      color: #fff;
      background: rgba(7,26,61,.92);
    }
  `;
  document.documentElement.appendChild(style);

  const topDock = document.createElement("div");
  topDock.dataset.adamMapTopDock = "true";
  topDock.dataset.adamMapI18nIgnore = "true";

  const supportDock = document.createElement("div");
  supportDock.dataset.adamMapSupportDock = "true";
  supportDock.dataset.adamMapI18nIgnore = "true";

  const modeBadge = document.createElement("div");
  modeBadge.dataset.adamMapModeBadge = "true";
  modeBadge.dataset.adamMapI18nIgnore = "true";

  const tutorialButton = document.createElement("button");
  tutorialButton.type = "button";
  tutorialButton.dataset.adamMapTutorialButton = "true";
  tutorialButton.dataset.adamMapI18nIgnore = "true";

  const aboutButton = document.createElement("button");
  aboutButton.type = "button";
  aboutButton.dataset.adamMapAboutButton = "true";
  aboutButton.dataset.adamMapI18nIgnore = "true";
  let aboutDialog = null;

  let tutorial = null;
  let tutorialStep = 0;
  let tutorialEnabled = true;
  let priorOverflow = "";

  const updateStaticCopy = () => {
    const strings = copy[language()];
    modeBadge.textContent = strings.badge;
    const localBadge = document.querySelector("[data-adam-map-local-badge]");
    if (localBadge) {
      localBadge.dataset.adamMapI18nIgnore = "true";
      localBadge.textContent = strings.localBadge;
    }
    tutorialButton.textContent = strings.tutorialButton;
    tutorialButton.title = strings.tutorialTip;
    tutorialButton.setAttribute("aria-label", strings.tutorialTip);
    aboutButton.textContent = language() === "vi" ? "Giới thiệu" : "About";
    aboutButton.title = language() === "vi" ? "Giới thiệu về Adam Map" : "About Adam Map";
  };

  const closeAbout = () => {
    aboutDialog?.remove();
    aboutDialog = null;
  };
  const resetAdamMap = async () => {
    const vi = language() === "vi";
    const confirmed = window.confirm(
      vi
        ? "Xóa tiến trình Adam Map? Tác vụ đang chạy, checkpoint và bản xem trước sẽ bị xoá. Bảng dữ liệu đã lưu vẫn được giữ nguyên."
        : "Reset Adam Map? Active tasks, checkpoints and previews will be removed. Saved data tables will be kept.",
    );
    if (!confirmed) return;
    const resetKeys = [
      "adamMapPendingSearch",
      "adamMapCollectionState",
      "adamMapLivePreview",
      "adamMapLiveTable",
      "adamMapLatestResults",
      "adamMapNativeDetailRun",
      "adamMapSavedTableId",
      "adamMapPauseRun",
      "adamMapCancelRun",
      "adamMapActiveRunId",
    ];
    try {
      try {
        await sendRuntimeMessage({ type: "STOP_AUTOMATION" }, 1500);
      } catch {}
      await chrome.storage.local.remove(resetKeys);
      const tabs = await chrome.tabs.query({ url: ["https://www.google.com/maps/*", "https://maps.google.com/*"] });
      for (const tab of tabs) {
        if (tab.id) {
          try { await chrome.tabs.reload(tab.id, { bypassCache: true }); } catch {}
        }
      }
    } catch {}
    closeAbout();
    collectionState = { status: "idle", message: "", collected: 0, runId: null };
    latestResults = null;
    latestLivePreview = null;
    latestLiveRows = [];
    liveTableRunId = null;
    liveTableId = null;
    latestDetailRows = [];
    nativeDetailRun = null;
    savedResultRunId = null;
    renderCollectionResults(document.getElementById("root"));
  };
  const openAbout = () => {
    if (aboutDialog) return;
    const vi = language() === "vi";
    aboutDialog = document.createElement("div");
    aboutDialog.dataset.adamMapAbout = "true";
    aboutDialog.innerHTML = `
      <article data-adam-map-about-panel role="dialog" aria-modal="true" aria-labelledby="adam-map-about-title">
        <header data-adam-map-about-header><h1 id="adam-map-about-title">${vi ? "Về Adam Map" : "About Adam Map"}</h1><button type="button" data-adam-map-about-close aria-label="${vi ? "Đóng" : "Close"}">×</button></header>
        <img src="${chrome.runtime?.getURL?.("public/adam-about-logo.png") || "public/adam-about-logo.png"}" alt="Adam Wang">
        <p>${vi ? "Adam Map là sản phẩm do Adam Wang cùng đội ngũ tác nhân AI phát triển, tập trung vào việc thu thập dữ liệu địa điểm từ Google Maps theo cách đơn giản, minh bạch và kiểm soát được." : "Adam Map is built by Adam Wang and an AI-assisted team to collect Google Maps place data in a simple, transparent and controllable workflow."}</p>
        <p>${vi ? "Ứng dụng xử lý cục bộ trên máy, không yêu cầu tài khoản Adam Map, không dùng máy chủ trung gian và không gửi dữ liệu thu thập lên đám mây." : "Processing stays local on your computer. No Adam Map account, intermediary server or cloud upload is required."}</p>
        <h2>${vi ? "Cách hoạt động" : "How it works"}</h2>
        <ul><li>${vi ? "Mở Google Maps và đăng nhập nếu Google yêu cầu." : "Open Google Maps and sign in if Google requires it."}</li><li>${vi ? "Nhập từ khóa, tỉnh/thành và phường/xã; Adam Map tự cuộn và đọc dữ liệu." : "Enter a keyword, province and ward; Adam Map scrolls and reads the results."}</li><li>${vi ? "Kết quả được gộp, loại trùng, loại địa điểm đóng vĩnh viễn và lưu cục bộ." : "Results are merged, deduplicated, permanently-closed places removed and saved locally."}</li></ul>
        <h2>${vi ? "Giới hạn và quyền riêng tư" : "Limits and privacy"}</h2>
        <p>${vi ? "Google Maps có thể giới hạn khoảng 100–120 kết quả cho một truy vấn. Chia theo phường/xã và khu vực nhỏ giúp tăng độ phủ, nhưng không thể đảm bảo vượt mọi giới hạn của Google." : "Google Maps may cap a query at roughly 100–120 results. Smaller ward and area queries improve coverage, but no tool can bypass every Google limit."}</p>
        <p>${vi ? "Adam Map miễn phí, không watermark, không telemetry và không gửi dữ liệu địa điểm lên máy chủ." : "Adam Map is free, has no watermark or telemetry, and does not send place data to a server."}</p>
        <h2>${vi ? "Liên kết chính thức" : "Official links"}</h2>
        <p data-adam-map-about-links>
          <a href="https://www.facebook.com/tuanvuonghoang" target="_blank" rel="noopener noreferrer">Facebook cá nhân</a>
          <a href="https://www.facebook.com/groups/931272648865049" target="_blank" rel="noopener noreferrer">Cộng đồng Facebook</a>
          <a href="https://github.com/adamwang99" target="_blank" rel="noopener noreferrer">GitHub</a>
        </p>
      </article>`;
    document.body.appendChild(aboutDialog);
    aboutDialog.querySelector("[data-adam-map-about-close]")?.addEventListener("click", closeAbout);
    aboutDialog.addEventListener("click", (event) => { if (event.target === aboutDialog) closeAbout(); });
  };
  aboutButton.addEventListener("click", openAbout);

  const loginUrl =
    "https://accounts.google.com/ServiceLogin?continue=https%3A%2F%2Fwww.google.com%2Fmaps";

  const openLogin = async () => {
    try {
      await chrome.tabs.create({ url: loginUrl, active: true });
    } catch {
      window.open(loginUrl, "_blank", "noopener");
    }
  };

  const renderTutorial = () => {
    if (!tutorial) return;
    const strings = copy[language()];
    const step = strings.steps[tutorialStep];
    const total = strings.steps.length;
    tutorial.lang = language();
    tutorial.innerHTML = `
      <div data-adam-map-tutorial-backdrop></div>
      <article data-adam-map-tutorial-panel role="dialog" aria-modal="true" aria-labelledby="adam-map-tutorial-title">
        <header data-adam-map-tutorial-header>
          <div data-adam-map-tutorial-progress>${strings.progress(tutorialStep + 1, total)}</div>
          <label data-adam-map-tutorial-toggle>
            <input type="checkbox" ${tutorialEnabled ? "checked" : ""}>
            <span>${strings.automatic}</span>
          </label>
          <button type="button" data-adam-map-tutorial-close aria-label="${strings.close}">×</button>
        </header>
        <img data-adam-map-tutorial-hero src="${chrome.runtime?.getURL?.("public/map-first-run-tutorial.png") || "public/map-first-run-tutorial.png"}" alt="">
        <div data-adam-map-tutorial-eyebrow>${step.eyebrow}</div>
        <h1 id="adam-map-tutorial-title">${step.title}</h1>
        <p data-adam-map-tutorial-body>${step.body}</p>
        <ul>${step.bullets.map((item) => `<li>${item}</li>`).join("")}</ul>
        <div data-adam-map-tutorial-tip>${step.tip}</div>
        <div data-adam-map-tutorial-dots>
          ${strings.steps
            .map(
              (_, index) =>
                `<button type="button" data-step="${index}" ${index === tutorialStep ? 'aria-current="step"' : ""} aria-label="${strings.progress(index + 1, total)}"></button>`,
            )
            .join("")}
        </div>
        <footer data-adam-map-tutorial-actions>
          <button type="button" data-skip>${strings.skip}</button>
          <div>
            ${step.action === "login" ? `<button type="button" data-login>${strings.signIn}</button>` : ""}
            ${tutorialStep > 0 ? `<button type="button" data-back>${strings.back}</button>` : ""}
            <button type="button" data-primary>${tutorialStep === total - 1 ? strings.finish : strings.next}</button>
          </div>
        </footer>
      </article>
    `;

    tutorial
      .querySelector("[data-adam-map-tutorial-close]")
      .addEventListener("click", closeTutorial);
    tutorial
      .querySelector("[data-adam-map-tutorial-backdrop]")
      .addEventListener("click", closeTutorial);
    tutorial.querySelector("[data-skip]").addEventListener("click", completeTutorial);
    tutorial.querySelector("[data-primary]").addEventListener("click", () => {
      if (tutorialStep === total - 1) {
        completeTutorial();
      } else {
        tutorialStep += 1;
        renderTutorial();
      }
    });
    tutorial.querySelector("[data-back]")?.addEventListener("click", () => {
      tutorialStep -= 1;
      renderTutorial();
    });
    tutorial.querySelector("[data-login]")?.addEventListener("click", openLogin);
    tutorial
      .querySelector("[data-adam-map-tutorial-toggle] input")
      .addEventListener("change", async (event) => {
        tutorialEnabled = event.target.checked;
        await storage.set({ [TUTORIAL_ENABLED_KEY]: tutorialEnabled });
      });
    for (const dot of tutorial.querySelectorAll("[data-step]")) {
      dot.addEventListener("click", () => {
        tutorialStep = Number(dot.dataset.step);
        renderTutorial();
      });
    }
  };

  function closeTutorial() {
    if (!tutorial) return;
    tutorial.remove();
    tutorial = null;
    document.documentElement.style.overflow = priorOverflow;
    tutorialButton.focus();
  }

  async function completeTutorial() {
    await storage.set({ [TUTORIAL_COMPLETED_KEY]: true });
    closeTutorial();
  }

  const openTutorial = (startAt = 0) => {
    if (tutorial) return;
    tutorialStep = startAt;
    priorOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    tutorial = document.createElement("div");
    tutorial.dataset.adamMapTutorial = "true";
    tutorial.dataset.adamMapI18nIgnore = "true";
    document.body.appendChild(tutorial);
    renderTutorial();
  };

  tutorialButton.addEventListener("click", () => openTutorial(0));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && tutorial) closeTutorial();
  });
  window.addEventListener("adam-map-language-change", () => {
    updateStaticCopy();
    renderTutorial();
  });

  const normalize = (value) =>
    String(value || "")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();

  const hideTool = (element) => {
    if (!element || element.dataset.adamMapMapHidden === "true") return;
    element.dataset.adamMapMapHidden = "true";
  };

  const clickableContainer = (element) => {
    const direct = element.closest("button, a, [role='button']");
    if (direct) return direct;
    let current = element.parentElement;
    for (let depth = 0; current && depth < 5; depth += 1) {
      const className = String(current.className || "");
      if (
        className.includes("rounded-2xl") ||
        className.includes("cursor-pointer") ||
        current.style.cursor === "pointer"
      ) {
        return current;
      }
      current = current.parentElement;
    }
    return element.parentElement;
  };

  const sectionContainer = (element) => {
    let current = element;
    for (let depth = 0; current && depth < 8; depth += 1) {
      const className = String(current.className || "");
      if (
        current.dataset?.adamMapCollectorShell ||
        current.dataset?.adamMapWorkflowHero ||
        current.tagName === "MAIN"
      ) {
        return current;
      }
      if (
        current.tagName === "SECTION" ||
        /\b(p-3|rounded-xl|rounded-2xl|space-y-4|space-y-5|border)\b/.test(
          className,
        )
      ) {
        return current;
      }
      current = current.parentElement;
    }
    return clickableContainer(element);
  };

  const replaceExactText = (root, before, after) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      if (
        normalize(node.nodeValue) === normalize(before) &&
        node.nodeValue !== after
      ) {
        node.nodeValue = after;
      }
    }
  };

  let mapsTabState = {
    found: false,
    url: MAPS_URL,
    tabId: null,
  };

  let collectionState = {
    status: "idle",
    message: "",
    collected: 0,
    runId: null,
  };
  let latestResults = null;
  let latestDetailRows = [];
  let latestLivePreview = null;
  let latestLiveRows = [];
  let liveTableRunId = null;
  let liveTableId = null;
  const liveTableAutomationIds = new Map();
  let liveTableSavePromise = Promise.resolve();
  let pendingLivePreviewForTable = null;
  let liveTableSaveTimer = null;
  let liveTableWriteInProgress = false;
  let tableReplaceWritePromise = Promise.resolve();
  let lastLiveTableFlushAt = 0;
  let savedResultRunId = null;
  let nativeDetailRun = null;
  let parallelDetailRun = null;
  const nativeStartedRunIds = new Set();
  let lastCompletionNoticeRunId = null;
  let directEntryClickAt = 0;

  const LIVE_TABLE_INITIAL_FLUSH_MS = 12000;
  const LIVE_TABLE_FLUSH_INTERVAL_MS = 90000;

  const escapeHtml = (value) =>
    String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");

  const renderOption = (value) =>
    `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`;

  const loadCurrentAdministrativeOptions = async () => {
    const form = document.querySelector("[data-adam-map-collector-form]");
    const countrySelect = form?.querySelector('[name="market"]');
    const provinceSelect = form?.querySelector('[name="region"]');
    if (!countrySelect || !provinceSelect) return;
    countrySelect.innerHTML = marketOptions.map(renderOption).join("");
    countrySelect.value = "Việt Nam";
    const cities = countryCities["Việt Nam"] || ["Hà Nội"];
    provinceSelect.innerHTML = cities.map(renderOption).join("");
    provinceSelect.value = cities[0] || "Hà Nội";
    countrySelect.dataset.loaded = "true";
  };

  const bindAdministrativePicker = async (form) => {
    const countryInput = form?.querySelector('[name="market"]');
    const provinceInput = form?.querySelector('[name="region"]');
    const wardSelect = form?.querySelector('[name="ward"]');
    if (!countryInput || !provinceInput || !wardSelect || wardSelect.dataset.bound === "true") return;
    wardSelect.dataset.bound = "true";
    const refreshCities = () => {
      const country = countryInput.value || "Việt Nam";
      const cities = countryCities[country] || [country === "Việt Nam" ? "Hà Nội" : country];
      const previous = provinceInput.value;
      provinceInput.innerHTML = cities.map(renderOption).join("");
      provinceInput.value = cities.includes(previous) ? previous : cities[0];
      refreshWards();
    };
    const refreshWards = async () => {
      const isVietnam = (countryInput.value || "Việt Nam") === "Việt Nam";
      // A new country/city means a new ward scope. Never carry a previous
      // explicit ward choice into the refreshed list.
      wardSelect.dataset.explicitSelection = "false";
      wardSelect.innerHTML = `<option value="__ALL__" selected>${language() === "vi" ? "Tất cả phường/xã" : "All wards/communes"}</option>`;
      if (!isVietnam) return;
      try {
        const catalogue = await window.__ADAM_MAP_ADMIN_DIVISIONS__;
        const normalize = (value) =>
          String(value || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .replace(/^(thanh pho|tinh)\s+/, "")
            .trim();
        const wanted = normalize(provinceInput.value);
        const province = (catalogue?.province || []).find(
          (item) => normalize(item.name) === wanted || normalize(item.name).includes(wanted),
        );
        const wards = (catalogue?.commune || []).filter(
          (item) => item.idProvince === province?.idProvince,
        );
        wardSelect.insertAdjacentHTML("beforeend", wards.map((item) => renderOption(item.name)).join(""));
      } catch {}
    };
    countryInput.addEventListener("change", refreshCities);
    provinceInput.addEventListener("change", refreshWards);
    wardSelect.addEventListener("change", (event) => {
      const changed = event.target?.selectedOptions?.[0];
      if (changed?.value === "__ALL__") {
        wardSelect.dataset.explicitSelection = "false";
        Array.from(wardSelect.options).forEach((option) => {
          option.selected = option.value === "__ALL__";
        });
      } else if (changed) {
        wardSelect.dataset.explicitSelection = "true";
        const all = wardSelect.querySelector('option[value="__ALL__"]');
        if (all) all.selected = false;
      }
    });
    await refreshWards();
  };

  // Keep the most useful fields first. Images are opt-in and are removed from
  // both the schema and row payload when the user leaves the checkbox off.
  const dataTableColumns = [
    ["url", "Google Maps", "link"],
    ["place_name", "Tên địa điểm", "text"],
    ["address", "Địa chỉ", "text"],
    ["phone", "Điện thoại", "phone"],
    ["email", "Email", "email"],
    ["website", "Website", "link"],
    ["category", "Danh mục", "text"],
    ["business_status", "Trạng thái", "text"],
    ["rating", "Đánh giá", "number"],
    ["rating_count", "Lượt đánh giá", "number"],
    ["hours", "Giờ mở cửa", "text"],
    ["coordinates", "Tọa độ", "text"],
    ["plus_code", "Plus Code", "text"],
    ["menu_link", "Menu", "link"],
    ["email_source", "Nguồn email", "text"],
    ["place_images", "Ảnh địa điểm", "image"],
    ["description", "Mô tả", "text"],
    ["prices", "Giá", "text"],
    ["price_level", "Mức giá", "text"],
    ["place_id", "Place ID", "text"],
    ["cid", "CID", "text"],
    ["raw_text", "Text thô", "text"],
    ["captured_at", "Ngày thu thập", "text"],
  ].map(([id, name, type]) => ({ id, name, originalId: id, type }));

  const columnsForResult = (result) =>
    dataTableColumns.filter((column) => column.id !== "place_images" || result?.includeImages === true);

  const dataTableColumnLabels = Object.fromEntries(
    dataTableColumns.map((column) => [column.id, column.name]),
  );

  const detailRunActiveStatuses = ["starting", "detailing", "running"];

  const tableNameForResult = (result) =>
    `Google Maps • ${
      [result?.keyword, result?.region].filter(Boolean).join(" • ") ||
      "Kết quả mới"
    }`.slice(0, 120);

  const asGoogleMapsUrl = (value) => {
    if (!value) return "";
    try {
      const url = new URL(value, MAPS_URL);
      const host = url.hostname.toLowerCase();
      const isMapsHost =
        host === "maps.google.com" ||
        (/^www\.google\./.test(host) && url.pathname.includes("/maps"));
      return isMapsHost ? url.toString() : "";
    } catch {
      return "";
    }
  };

  const isPermanentlyClosedRow = (row) =>
    /(?:bị\s+đóng\s+vĩnh\s+viễn|đã\s+đóng\s+vĩnh\s+viễn|permanently\s+(?:closed|shut)|permanently\s+out\s+of\s+business)/i.test(
      [row?.business_status, row?.open_status, row?.hours, row?.raw_text]
        .filter(Boolean)
        .join(" "),
    );

  const isMapsPlaceUrl = (value) => {
    try {
      return /\/maps\/place\//i.test(new URL(value, MAPS_URL).pathname);
    } catch {
      return /\/maps\/place\//i.test(String(value || ""));
    }
  };

  const placeUrlsFromResult = (result) =>
    Array.from(
      new Set(
        (result?.rows || [])
          .filter((row) => !isPermanentlyClosedRow(row))
          .map((row) => asGoogleMapsUrl(row.google_maps_url))
          .filter(isMapsPlaceUrl)
          .filter(Boolean),
      ),
    );

  const fallbackRowsForLocalTable = (rows, includeImages = true) =>
    (rows || []).filter((row) => !isPermanentlyClosedRow(row)).map((row) => ({
      url: row.url || row.google_maps_url || "",
      place_name: row.place_name || "",
      rating: row.rating || "",
      rating_count: row.rating_count || row.reviews_count || "",
      category: row.category || "",
      business_status: row.business_status || row.open_status || "",
      address: row.address || "",
      plus_code: row.plus_code || "",
      phone: row.phone || row.phone_number || row.telephone || "",
      email: row.email || row.email_address || "",
      website: row.website || "",
      menu_link: row.menu_link || "",
      hours: row.hours || row.open_status || "",
      coordinates: row.coordinates || "",
      ...(includeImages ? { place_images: row.place_images || "" } : {}),
      description: row.description || "",
      prices: row.prices || "",
      price_level: row.price_level || "",
      place_id: row.place_id || "",
      cid: row.cid || "",
      google_maps_url: row.google_maps_url || "",
      raw_text: row.raw_text || "",
      captured_at: row.captured_at || new Date().toISOString().slice(0, 10),
    }));

  const normalizeKeyText = (value) =>
    String(value || "")
      .normalize("NFC")
      .replace(/[\u200B-\u200D\uFEFF]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();

  const rowValue = (row, keys) => {
    for (const key of keys) {
      const value = row?.[key];
      if (value !== undefined && value !== null && String(value).trim() !== "") {
        return value;
      }
    }
    return "";
  };

  const canonicalMapsUrlKey = (value) => {
    if (!value) return "";
    try {
      const parsed = new URL(value, MAPS_URL);
      const decodedPath = decodeURIComponent(parsed.pathname);
      const decodedHref = decodeURIComponent(parsed.href);
      const placeMatch = decodedPath.match(/\/maps\/place\/([^/]+)/i);
      if (placeMatch?.[1]) {
        const placeName = normalizeKeyText(placeMatch[1].replace(/\+/g, " "));
        const cid =
          decodedHref.match(/!1s(0x[0-9a-f]+:0x[0-9a-f]+)/i)?.[1] ||
          decodedHref.match(/0x[0-9a-f]+:0x[0-9a-f]+/i)?.[0] ||
          "";
        const dataId = decodedHref.match(/!1s([^!&]+)/i)?.[1] || "";
        const coord =
          decodedHref.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/i)?.slice(1, 3).join(",") ||
          decodedPath.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/i)?.slice(1, 3).join(",") ||
          "";
        return `maps-place:${placeName}|${normalizeKeyText(cid || dataId || coord || decodedPath)}`;
      }
      const searchMatch = decodedPath.match(/\/maps\/search\/([^/]+)/i);
      if (searchMatch?.[1]) {
        return `maps-search:${normalizeKeyText(searchMatch[1].replace(/\+/g, " "))}`;
      }
      return normalizeKeyText(`${parsed.hostname}${parsed.pathname}`);
    } catch {
      return "";
    }
  };

  const stableLocalRowKey = (row) => {
    const cid = normalizeKeyText(rowValue(row, ["cid", "CID"]));
    const placeId = normalizeKeyText(rowValue(row, ["place_id", "Place ID", "PLACE ID"]));
    const coordinates = normalizeKeyText(rowValue(row, ["coordinates", "Tọa độ", "TỌA ĐỘ"]));
    const plusCode = normalizeKeyText(rowValue(row, ["plus_code", "Plus Code", "PLUS CODE"]));
    const placeName = normalizeKeyText(rowValue(row, ["place_name", "name", "Tên địa điểm", "TÊN ĐỊA ĐIỂM"]));
    const address = normalizeKeyText(rowValue(row, ["address", "Địa chỉ", "ĐỊA CHỈ"]));
    const category = normalizeKeyText(rowValue(row, ["category", "Danh mục", "DANH MỤC"]));
    const rating = normalizeKeyText(rowValue(row, ["rating", "Đánh giá", "ĐÁNH GIÁ"]));
    const rawText = normalizeKeyText(rowValue(row, ["raw_text", "Text thô", "TEXT THÔ"]));
    const url = rowValue(row, ["google_maps_url", "url", "Google Maps", "GOOGLE MAPS"]);
    const canonicalUrl = canonicalMapsUrlKey(url);
    const stableParts = [
      cid && `cid:${cid}`,
      placeId && `place:${placeId}`,
      coordinates && placeName && `coord-name:${coordinates}|${placeName}`,
      plusCode && placeName && `plus-name:${plusCode}|${placeName}`,
      placeName && address && `name-address:${placeName}|${address}`,
      placeName && category && rating && `name-category-rating:${placeName}|${category}|${rating}`,
      placeName && rawText && `name-raw:${placeName}|${rawText.slice(0, 180)}`,
      canonicalUrl,
      normalizeKeyText(url),
    ];
    return stableParts.find(Boolean) || "";
  };

  const emptyValueMarkers = new Set(["", "-", "—", "n/a", "null", "undefined"]);
  const isBlankMapValue = (value) =>
    value === undefined || value === null || emptyValueMarkers.has(normalizeKeyText(value));
  const looksLikePriceValue = (value) =>
    /^(?:\d[\d.,]*\s*(?:-|–|—)\s*)?\d[\d.,]*\s*(?:₫|đ|vnd)?(?:\/\S+)?$/i.test(String(value || "").trim()) &&
    !/(?:\+?84|0)\s*\d/.test(String(value || ""));
  const sanitizePhoneValue = (value) => {
    const text = String(value || "").replace(/\s+/g, " ").trim();
    if (!text || looksLikePriceValue(text)) return "";
    const matches = [];
    const pattern = /(?:\+?84|0)\s?(?:3|5|7|8|9|2[0-9]|24|28|1800|1900)(?:[\s.-]?\d){6,10}\b/g;
    for (const match of text.matchAll(pattern)) {
      const raw = match[0].replace(/[^\d+]/g, "");
      const digits = raw.replace(/\D/g, "");
      if (/^(?:84(?:2\d|24|28|3|5|7|8|9)\d{7,9}|0(?:2\d|24|28|3|5|7|8|9)\d{7,9}|(?:1800|1900)\d{4,6})$/.test(digits)) {
        matches.push(match[0].replace(/\s+/g, " ").trim());
      }
    }
    return [...new Set(matches)].join(", ");
  };
  const looksLikePhoneValue = (value) => Boolean(sanitizePhoneValue(value));
  const looksLikeRatingValue = (value) =>
    /^\d(?:[,.]\d)?(?:\(\d[\d.,]*\))?$/.test(String(value || "").trim());
  const sanitizeAddressValue = (value) => {
    const text = String(value || "").replace(/\s+/g, " ").trim();
    if (!text || isBlankMapValue(text)) return "";
    if (looksLikePriceValue(text) || looksLikePhoneValue(text) || looksLikeRatingValue(text)) return "";
    if (/^https?:\/\//i.test(text)) return "";
    return text;
  };
  const preferredFieldValue = (field, current, incoming) => {
    const next = field === "phone"
      ? sanitizePhoneValue(incoming)
      : field === "address"
        ? sanitizeAddressValue(incoming)
        : String(incoming ?? "").trim();
    const existing = field === "phone"
      ? sanitizePhoneValue(current)
      : field === "address"
        ? sanitizeAddressValue(current)
        : String(current ?? "").trim();
    if (isBlankMapValue(next)) return existing || "";
    if (isBlankMapValue(existing)) return next;
    if (field === "phone") {
      const values = [...new Set(`${existing}, ${next}`.split(",").map((item) => sanitizePhoneValue(item)).filter(Boolean))];
      return values.join(", ");
    }
    if (field === "address") return next.length > existing.length ? next : existing;
    if (field === "raw_text") return next.length > existing.length ? next : existing;
    return existing.length >= next.length ? existing : next;
  };
  const mergeLocalRow = (existing = {}, incoming = {}) => {
    const merged = { ...existing, ...incoming };
    for (const field of [
      "url",
      "google_maps_url",
      "place_name",
      "rating",
      "rating_count",
      "category",
      "business_status",
      "address",
      "plus_code",
      "phone",
      "email",
      "email_source",
      "website",
      "menu_link",
      "hours",
      "coordinates",
      "place_images",
      "description",
      "prices",
      "price_level",
      "place_id",
      "cid",
      "raw_text",
      "captured_at",
    ]) {
      merged[field] = preferredFieldValue(field, existing[field], incoming[field]);
    }
    return merged;
  };
  const normalizeLocalRow = (row = {}) => mergeLocalRow({}, row);

  const dedupeLocalRows = (rows) => {
    const byKey = new Map();
    for (const originalRow of rows || []) {
      const row = normalizeLocalRow(originalRow);
      const key = stableLocalRowKey(row);
      if (!key) continue;
      if (!byKey.has(key)) byKey.set(key, row);
      else byKey.set(key, mergeLocalRow(byKey.get(key), row));
    }
    return [...byKey.values()];
  };

  const openLocalDatabase = () =>
    new Promise((resolve, reject) => {
      const request = indexedDB.open("ultimateWebScraperDB", 1);
      request.onerror = () => reject(request.error);
      request.onupgradeneeded = (event) => {
        const database = event.target.result;
        if (!database.objectStoreNames.contains("automations")) {
          database.createObjectStore("automations", {
            keyPath: "id",
            autoIncrement: true,
          });
        }
        if (!database.objectStoreNames.contains("tableData")) {
          database.createObjectStore("tableData", {
            keyPath: "id",
            autoIncrement: true,
          });
        }
        if (!database.objectStoreNames.contains("tableRows")) {
          database.createObjectStore("tableRows", {
            keyPath: "id",
            autoIncrement: true,
          });
        }
      };
      request.onsuccess = () => resolve(request.result);
    });

  const localizeMapTableColumns = async (tableId) => {
    if (!tableId) return false;
    const database = await openLocalDatabase();
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(["tableData"], "readwrite");
      const store = transaction.objectStore("tableData");
      const request = store.get(tableId);
      request.onsuccess = () => {
        const record = request.result;
        if (!record) return;
        const columns = Array.isArray(record.columns) ? record.columns : [];
        record.columns = columns.map((column) => {
          const label = dataTableColumnLabels[column.id];
          return label
            ? {
                ...column,
                name: label,
                elementName: label,
              }
            : column;
        });
        record.metadata = {
          ...(record.metadata || {}),
          adamMapLocalizedColumns: true,
        };
        record.updatedAt = Date.now();
        store.put(record);
      };
      transaction.oncomplete = () => resolve(true);
      transaction.onerror = () => reject(transaction.error);
    });
  };

  const sortStoredRows = (rows) =>
    rows.sort((left, right) => {
      const leftIndex = left.metadata?.inputIndex;
      const rightIndex = right.metadata?.inputIndex;
      if (leftIndex !== undefined && rightIndex !== undefined) {
        return leftIndex - rightIndex;
      }
      return Number(left.id || 0) - Number(right.id || 0);
    });

  const getRowsFromLocalTable = async (tableId, limit = 12, newest = true) => {
    if (!tableId) return [];
    const database = await openLocalDatabase();
    return new Promise((resolve, reject) => {
      const rows = [];
      const done = () => {
        const sorted = sortStoredRows(rows);
        const selected = newest ? sorted.slice(-limit).reverse() : sorted.slice(0, limit);
        resolve(
          selected.map((row) => ({
            ...(row.data || {}),
            _displayIndex:
              row.metadata?.inputIndex !== undefined
                ? Number(row.metadata.inputIndex) + 1
                : row.id,
          })),
        );
      };
      const transaction = database.transaction(["tableRows"], "readonly");
      const store = transaction.objectStore("tableRows");
      const cursor = store.openCursor();
      cursor.onsuccess = () => {
        const current = cursor.result;
        if (!current) return;
        if (String(current.value?.tableDataId) === String(tableId)) {
          rows.push(current.value);
        }
        current.continue();
      };
      cursor.onerror = () => reject(cursor.error);
      transaction.oncomplete = done;
      transaction.onerror = () => reject(transaction.error);
    });
  };

  const getAllRowsFromLocalTable = async (tableId) => {
    if (!tableId) return [];
    const database = await openLocalDatabase();
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(["tableRows"], "readonly");
      const store = transaction.objectStore("tableRows");
      const finish = (rows) => resolve(sortStoredRows(rows || []));
      const rows = [];
      const cursor = store.openCursor();
      cursor.onsuccess = () => {
        const current = cursor.result;
        if (!current) return finish(rows);
        if (String(current.value?.tableDataId) === String(tableId)) rows.push(current.value);
        current.continue();
      };
      cursor.onerror = () => reject(cursor.error);
    });
  };

  const compactLocalTableRows = async (tableId) => {
    if (!tableId) return 0;
    const records = await getAllRowsFromLocalTable(tableId);
    if (!records.length) return 0;
    const cleanRows = dedupeLocalRows(records.map((record) => record?.data || {}));
    const cleanRecords = cleanRows.map((row, index) => ({
      tableDataId: tableId,
      data: row,
      metadata: {
        extractionType: "google_maps_batch",
        extractedAt: Date.now(),
        inputIndex: index,
        adamMapStableKey: stableLocalRowKey(row),
      },
      dataHash: `adam-map-compact:${tableId}:${stableLocalRowKey(row)}`,
      adamMapStableKey: stableLocalRowKey(row),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }));
    const database = await openLocalDatabase();
    await new Promise((resolve, reject) => {
      const transaction = database.transaction(["tableData", "tableRows"], "readwrite");
      const rowStore = transaction.objectStore("tableRows");
      const tableStore = transaction.objectStore("tableData");
      const cursorRequest = rowStore.openCursor();
      cursorRequest.onsuccess = () => {
        const cursor = cursorRequest.result;
        if (!cursor) {
          cleanRecords.forEach((record) => {
            const { id, ...withoutId } = record;
            rowStore.add(withoutId);
          });
          const tableRequest = tableStore.get(tableId);
          tableRequest.onsuccess = () => {
            const table = tableRequest.result;
            if (!table) return;
            table.columns = columnsForResult(table.metadata || {});
            table.metadata = {
              ...(table.metadata || {}),
              totalItems: cleanRecords.length,
              totalItemsExtracted: cleanRecords.length,
              compactedAt: Date.now(),
            };
            table.updatedAt = Date.now();
            tableStore.put(table);
          };
          return;
        }
        if (String(cursor.value?.tableDataId) === String(tableId)) {
          const deleteRequest = cursor.delete();
          deleteRequest.onsuccess = () => cursor.continue();
          deleteRequest.onerror = () => reject(deleteRequest.error);
          return;
        }
        cursor.continue();
      };
      cursorRequest.onerror = () => reject(cursorRequest.error);
      transaction.oncomplete = () => resolve(true);
      transaction.onerror = () => reject(transaction.error);
    });
    return cleanRecords.length;
  };

  const extractPublicEmails = (html) => {
    const source = String(html || "")
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ");
    const candidates = [];
    const add = (value) => {
      const normalized = String(value || "")
        .replace(/\s*\[at\]\s*|\s*\(at\)\s*/gi, "@")
        .replace(/\s*\[dot\]\s*|\s*\(dot\)\s*/gi, ".")
        .replace(/\s+at\s+/gi, "@")
        .replace(/\s+dot\s+/gi, ".")
        .toLowerCase()
        .trim();
      if (/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(normalized)) candidates.push(normalized);
    };
    for (const match of source.matchAll(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi)) add(match[0]);
    for (const match of String(html || "").matchAll(/mailto:([^?"'<>\s]+)/gi)) add(match[1]);
    for (const match of source.matchAll(/[a-z0-9._%+-]+\s*(?:\[at\]|\(at\)|at)\s*[a-z0-9.-]+\s*(?:\[dot\]|\(dot\)|dot)\s*[a-z]{2,}/gi)) add(match[0]);
    return [...new Set(candidates)].slice(0, 5);
  };

  const fetchPublicEmails = async (website) => {
    let base;
    try {
      base = new URL(String(website || ""));
      if (!/^https?:$/.test(base.protocol)) return [];
    } catch {
      return [];
    }
    const candidates = [base.href];
    for (const path of ["/contact", "/contact-us", "/lien-he", "/about", "/about-us"]) {
      try { candidates.push(new URL(path, base.origin).href); } catch {}
    }
    const found = [];
    for (const url of [...new Set(candidates)]) {
      try {
        const response = await fetch(url, { credentials: "omit", redirect: "follow", signal: AbortSignal.timeout(8000) });
        if (!response.ok) continue;
        const type = response.headers.get("content-type") || "";
        if (type && !/text\/(html|plain)/i.test(type)) continue;
        const html = (await response.text()).slice(0, 1200000);
        found.push(...extractPublicEmails(html));
        if (found.length) break;
      } catch {}
    }
    return [...new Set(found)].slice(0, 5);
  };

  const enrichPublicEmails = async (tableId, runId, enabled) => {
    if (!enabled || !tableId) return { found: 0, scanned: 0 };
    const records = await getAllRowsFromLocalTable(tableId);
    const targets = records.filter((record) => record?.data?.website && !record?.data?.email);
    if (!targets.length) return { found: 0, scanned: 0 };
    await setCollectionState({
      status: "email_enriching",
      message: language() === "vi"
        ? `Đang tìm email công khai từ website: 0/${targets.length} địa điểm…`
        : `Finding public emails from websites: 0/${targets.length} places…`,
      emailScanned: 0,
      emailTotal: targets.length,
    });
    let scanned = 0;
    let found = 0;
    const updates = [];
    for (let index = 0; index < targets.length; index += 2) {
      const batch = targets.slice(index, index + 2);
      const results = await Promise.all(batch.map(async (record) => ({ record, emails: await fetchPublicEmails(record.data.website) })));
      for (const { record, emails } of results) {
        scanned += 1;
        if (emails.length) {
          record.data.email = emails.join(", ");
          record.data.email_source = "Website công khai";
          found += emails.length;
          updates.push(record);
        }
      }
      await setCollectionState({
        status: "email_enriching",
        message: language() === "vi"
          ? `Đang tìm email công khai từ website: ${scanned}/${targets.length} địa điểm…`
          : `Finding public emails from websites: ${scanned}/${targets.length} places…`,
        emailScanned: scanned,
        emailTotal: targets.length,
      });
    }
    if (updates.length) {
      const database = await openLocalDatabase();
      await new Promise((resolve, reject) => {
        const transaction = database.transaction(["tableRows"], "readwrite");
        const store = transaction.objectStore("tableRows");
        updates.forEach((record) => store.put({ ...record, updatedAt: Date.now() }));
        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error);
      });
    }
    await loadNativePreviewRows(tableId).catch(() => null);
    try { await storage.set({ adamMapEmailEnrichment: { runId, tableId, scanned, found, completedAt: Date.now() } }); } catch {}
    return { found, scanned };
  };

  const loadNativePreviewRows = async (tableId) => {
    latestDetailRows = await getRowsFromLocalTable(tableId, 12, true);
    renderCollectionResults(document.getElementById("root"));
    return latestDetailRows;
  };

  const saveRowsToLocalTable = async (result) => {
    if (!result?.rows?.length || savedResultRunId === result.runId) return null;
    const database = await openLocalDatabase();
    const tableName = tableNameForResult(result);
    const rows = dedupeLocalRows(fallbackRowsForLocalTable(result.rows, result.includeImages === true));
    const tableId = await new Promise((resolve, reject) => {
      const transaction = database.transaction(
        ["automations", "tableData", "tableRows"],
        "readwrite",
      );
      const automationRequest = transaction.objectStore("automations").add({
        type: "google_maps",
        status: "completed",
        config: {
          url: "https://www.google.com/maps",
          extractionType: "google_maps",
          keyword: result.keyword,
          region: result.region,
          market: result.market,
          includeImages: result.includeImages === true,
        },
        metadata: {
          title: tableName,
          url: "https://www.google.com/maps",
          description: "Kết quả Google Maps được thu thập và lưu cục bộ.",
          extractionType: "google_maps",
          totalItemsExtracted: rows.length,
        },
        createdAt: Date.now(),
        updatedAt: Date.now(),
      });
      let createdTableId = null;
      automationRequest.onsuccess = () => {
        const tableRequest = transaction.objectStore("tableData").add({
          name: tableName,
          columns: columnsForResult(result),
          metadata: {
            description: "Dữ liệu địa điểm Google Maps lưu cục bộ.",
            source: "Google Maps",
            extractionType: "google_maps",
            includeImages: result.includeImages === true,
            totalColumns: columnsForResult(result).length,
          },
          automationId: automationRequest.result,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        });
        tableRequest.onsuccess = () => {
          createdTableId = tableRequest.result;
          for (const [index, row] of rows.entries()) {
            transaction.objectStore("tableRows").add({
              tableDataId: createdTableId,
              data: row,
              metadata: {
                extractedAt: Date.now(),
                inputIndex: index,
                extractionType: "google_maps",
              },
              dataHash: `adam-map:${result.runId}:${stableLocalRowKey(row)}`,
              createdAt: Date.now(),
            });
          }
        };
      };
      transaction.oncomplete = () => resolve(createdTableId);
      transaction.onerror = () => reject(transaction.error);
    });
    savedResultRunId = result.runId;
    try {
      await storage.set({ adamMapSavedTableId: tableId });
    } catch {}
    return tableId;
  };

  const currentOpenTableId = () => nativeDetailRun?.tableDataId || liveTableId || null;

  const emitLiveTableRuntimeMessage = () => {
    // Adam Map writes table rows in controlled batches instead of broadcasting
    // generic AUTOMATION_* live-table events. The generic table listener can
    // append snapshots as new rows while Maps collection is running, which
    // creates duplicates. The table is refreshed from IndexedDB after each
    // safe batch/compact.
  };

  const createLivePreviewTable = async (preview, rows) => {
    const database = await openLocalDatabase();
    const tableName = tableNameForResult(preview);
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(
        ["automations", "tableData"],
        "readwrite",
      );
      let createdAutomationId = null;
      const automationRequest = transaction.objectStore("automations").add({
        type: "google_maps",
        status: "running",
        config: {
          url: "https://www.google.com/maps",
          extractionType: "google_maps_batch",
          keyword: preview.keyword,
          region: preview.region,
          market: preview.market,
          includeImages: preview.includeImages === true,
        },
        metadata: {
          title: tableName,
          url: "https://www.google.com/maps",
          description: "Bảng Adam Map cập nhật theo batch để tránh trùng lặp khi đang quét.",
          extractionType: "google_maps_batch",
          totalItemsExtracted: rows.length,
        },
        createdAt: Date.now(),
        updatedAt: Date.now(),
      });
      let createdTableId = null;
      automationRequest.onsuccess = () => {
        createdAutomationId = automationRequest.result;
        const tableRequest = transaction.objectStore("tableData").add({
          name: tableName,
          columns: columnsForResult(preview),
          metadata: {
            description: "Dữ liệu địa điểm Google Maps cập nhật theo batch ổn định.",
            source: "Google Maps",
            extractionType: "google_maps_batch",
            includeImages: preview.includeImages === true,
            totalColumns: columnsForResult(preview).length,
            totalItems: rows.length,
            adamMapRunId: preview.runId,
          },
          automationId: automationRequest.result,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        });
        tableRequest.onsuccess = () => {
          createdTableId = tableRequest.result;
        };
      };
      transaction.oncomplete = () => {
        if (createdTableId && createdAutomationId) {
          liveTableAutomationIds.set(Number(createdTableId), createdAutomationId);
          emitLiveTableRuntimeMessage("AUTOMATION_STARTED", createdTableId, createdAutomationId, rows.length);
        }
        resolve(createdTableId);
      };
      transaction.onerror = () => reject(transaction.error);
    });
  };

  const replaceLivePreviewRows = async (tableId, preview, rows) => {
    if (!tableId) return false;
    const performWrite = async () => {
      const cleanRows = dedupeLocalRows(rows);
      const database = await openLocalDatabase();
      return new Promise((resolve, reject) => {
      const transaction = database.transaction(["tableData", "tableRows"], "readwrite");
      const tableStore = transaction.objectStore("tableData");
      const rowStore = transaction.objectStore("tableRows");
      let automationId = liveTableAutomationIds.get(Number(tableId)) || null;
      const now = Date.now();
      const addRows = () => {
        cleanRows.forEach((row, index) => {
          const stableKey = stableLocalRowKey(row);
          rowStore.add({
            tableDataId: tableId,
            data: row,
            metadata: {
              extractedAt: now,
              inputIndex: index,
              extractionType: "google_maps_batch",
              adamMapRunId: preview.runId,
              adamMapStableKey: stableKey,
            },
            dataHash: `adam-map-live:${tableId}:${stableKey}`,
            adamMapStableKey: stableKey,
            createdAt: now,
            updatedAt: now,
          });
        });
        const tableRequest = tableStore.get(tableId);
        tableRequest.onsuccess = () => {
          const table = tableRequest.result;
          if (!table) return;
          automationId = table.automationId || automationId;
          if (automationId) liveTableAutomationIds.set(Number(tableId), automationId);
          table.columns = columnsForResult(preview);
          table.metadata = {
            ...(table.metadata || {}),
            source: "Google Maps",
            extractionType: "google_maps_batch",
            totalItems: cleanRows.length,
            totalItemsExtracted: cleanRows.length,
            adamMapRunId: preview.runId,
            updatedAt: now,
          };
          table.updatedAt = now;
          tableStore.put(table);
        };
      };
      const deleteByCursor = () => {
        const cursorRequest = rowStore.openCursor();
        cursorRequest.onsuccess = () => {
          const cursor = cursorRequest.result;
          if (!cursor) {
            addRows();
            return;
          }
          if (String(cursor.value?.tableDataId) === String(tableId)) {
            const deleteRequest = cursor.delete();
            deleteRequest.onsuccess = () => cursor.continue();
            deleteRequest.onerror = () => reject(deleteRequest.error);
            return;
          }
          cursor.continue();
        };
        cursorRequest.onerror = () => reject(cursorRequest.error);
      };
      deleteByCursor();
      transaction.oncomplete = () => {
        emitLiveTableRuntimeMessage("ADAM_MAP_TABLE_BATCH_SAVED", tableId, automationId, cleanRows.length);
        resolve(true);
      };
      transaction.onerror = () => reject(transaction.error);
      });
    };
    tableReplaceWritePromise = tableReplaceWritePromise.catch(() => null).then(performWrite);
    return tableReplaceWritePromise;
  };

  const ensureLiveTableFromPreview = async (preview) => {
    const rows = dedupeLocalRows(fallbackRowsForLocalTable(preview?.allRows || preview?.rows || [], preview?.includeImages === true));
    if (!preview?.runId || !rows.length) return null;
    const persisted = await storage.get({ adamMapLiveTable: null });
    if (liveTableRunId && liveTableRunId !== preview.runId) {
      liveTableId = null;
      liveTableRunId = null;
    }
    if (liveTableRunId !== preview.runId || !liveTableId) {
      if (persisted.adamMapLiveTable?.runId === preview.runId && persisted.adamMapLiveTable?.tableDataId) {
        liveTableRunId = preview.runId;
        liveTableId = persisted.adamMapLiveTable.tableDataId;
      } else {
        liveTableId = await createLivePreviewTable(preview, rows);
        liveTableRunId = preview.runId;
      }
    }
    await updateParallelDetailQueueFromPreview(preview, liveTableId, false).catch(async () => {
      await replaceLivePreviewRows(liveTableId, preview, rows);
    });
    await storage.set({
      adamMapLiveTable: {
        runId: preview.runId,
        tableDataId: liveTableId,
        updatedAt: Date.now(),
        rowCount: rows.length,
      },
    });
    return liveTableId;
  };

  const flushPendingLiveTablePreview = () => {
    if (liveTableWriteInProgress || !pendingLivePreviewForTable) return liveTableSavePromise;
    const preview = pendingLivePreviewForTable;
    pendingLivePreviewForTable = null;
    liveTableWriteInProgress = true;
    liveTableSavePromise = liveTableSavePromise
      .catch(() => null)
      .then(() => ensureLiveTableFromPreview(preview))
      .then(() => {
        lastLiveTableFlushAt = Date.now();
      })
      .then(() => renderCollectionResults(document.getElementById("root")))
      .catch(() => null)
      .finally(() => {
        liveTableWriteInProgress = false;
        if (pendingLivePreviewForTable && !liveTableSaveTimer) {
          const elapsed = lastLiveTableFlushAt ? Date.now() - lastLiveTableFlushAt : 0;
          const delay = Math.max(LIVE_TABLE_INITIAL_FLUSH_MS, LIVE_TABLE_FLUSH_INTERVAL_MS - elapsed);
          liveTableSaveTimer = setTimeout(() => {
            liveTableSaveTimer = null;
            flushPendingLiveTablePreview();
          }, delay);
        }
      });
    return liveTableSavePromise;
  };

  const scheduleLiveTableFromPreview = (preview) => {
    if (!preview?.runId) return liveTableSavePromise;
    pendingLivePreviewForTable = preview;
    if (!liveTableSaveTimer) {
      const elapsed = lastLiveTableFlushAt ? Date.now() - lastLiveTableFlushAt : Number.POSITIVE_INFINITY;
      const delay = elapsed >= LIVE_TABLE_FLUSH_INTERVAL_MS
        ? LIVE_TABLE_INITIAL_FLUSH_MS
        : Math.max(LIVE_TABLE_INITIAL_FLUSH_MS, LIVE_TABLE_FLUSH_INTERVAL_MS - elapsed);
      liveTableSaveTimer = setTimeout(() => {
        liveTableSaveTimer = null;
        flushPendingLiveTablePreview();
      }, delay);
    }
    return liveTableSavePromise;
  };

  const createCleanMapsSearchSlot = async () => {
    if (!globalThis.chrome?.tabs?.create || !globalThis.chrome?.tabs?.query) {
      throw new Error(language() === "vi" ? "Chrome Tabs API chưa sẵn sàng." : "Chrome Tabs API is not ready.");
    }
    const placeholder = await chrome.tabs.create({ url: "about:blank", active: true });
    const mapsTabs = await chrome.tabs.query({
      url: ["https://www.google.com/maps/*", "https://maps.google.com/*"],
    });
    for (const tab of mapsTabs || []) {
      if (!tab?.id || tab.id === placeholder.id) continue;
      try {
        await chrome.tabs.remove(tab.id);
      } catch {}
    }
    return placeholder;
  };

  const sendRuntimeMessage = (payload, timeoutMs = 8000) =>
    new Promise((resolve, reject) => {
      if (!globalThis.chrome?.runtime?.sendMessage) {
        reject(new Error(language() === "vi" ? "Chrome runtime chưa sẵn sàng." : "Chrome runtime is not ready."));
        return;
      }
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        reject(new Error(language() === "vi" ? "Không nhận phản hồi từ runner gốc." : "The main runner did not respond."));
      }, timeoutMs);
      try {
        chrome.runtime.sendMessage(payload, (response) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          const runtimeError = chrome.runtime.lastError;
          if (runtimeError) reject(new Error(runtimeError.message));
          else resolve(response);
        });
      } catch (error) {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        reject(error);
      }
    });

  const showCompletionNotice = (state) => {
    if (!state?.runId || lastCompletionNoticeRunId === state.runId) return;
    lastCompletionNoticeRunId = state.runId;
    const existing = document.querySelector("[data-adam-map-completion-toast]");
    existing?.remove();
    const vi = language() === "vi";
    const tableReady = Boolean(currentOpenTableId());
    const toast = document.createElement("div");
    toast.dataset.adamMapCompletionToast = "true";
    toast.setAttribute("role", "dialog");
    toast.setAttribute("aria-modal", "true");
    toast.innerHTML = `<div data-adam-map-completion-card>
      <h2>${vi ? "Đã hoàn thành tác vụ" : "Task completed"}</h2>
      <p>${vi
        ? `Đã thu thập ${Number(state.collected || 0).toLocaleString("vi-VN")} địa điểm. Dữ liệu đã được lưu cục bộ trên máy.`
        : `Collected ${Number(state.collected || 0).toLocaleString("en-US")} places. Data was saved locally on this device.`}</p>
      <div data-adam-map-completion-actions>
        <button type="button" data-close>${vi ? "Đóng" : "Close"}</button>
        <button type="button" data-open-table ${tableReady ? "" : "disabled"}>${tableReady ? (vi ? "Mở bảng dữ liệu" : "Open data table") : (vi ? "Bảng dữ liệu đang cập nhật…" : "Data table is updating…")}</button>
      </div>
    </div>`;
    toast.querySelector("[data-close]")?.addEventListener("click", () => toast.remove());
    toast.querySelector("[data-open-table]:not([disabled])")?.addEventListener("click", () => {
      toast.remove();
      openDataTable();
    });
    toast.addEventListener("click", (event) => {
      if (event.target === toast) toast.remove();
    });
    document.body.appendChild(toast);
  };

  const resumeSavedRun = async (pendingOverride = null, stateOverride = null) => {
    const vi = language() === "vi";
    let stored = {};
    try {
      stored = await storage.get({
        adamMapPendingSearch: pendingOverride,
        adamMapCollectionState: stateOverride,
        adamMapNativeDetailRun: null,
        adamMapLatestResults: null,
        adamMapLivePreview: null,
        adamMapLiveTable: null,
      });
    } catch {}
    const pending = stored.adamMapPendingSearch || pendingOverride;
    const state = stored.adamMapCollectionState || stateOverride || {};
    const detail = stored.adamMapNativeDetailRun || nativeDetailRun;
    const savedResult = stored.adamMapLatestResults || latestResults;
    const preview = stored.adamMapLivePreview || latestLivePreview;
    const runId = state.runId || pending?.runId || detail?.runId;
    if (!runId) return false;
    try {
      await storage.set({ adamMapPauseRun: null, adamMapCancelRun: null, adamMapActiveRunId: runId });
    } catch {}
    collectionState = {
      ...state,
      runId,
      status: "queued",
      message: vi ? "Đang khôi phục tác vụ từ checkpoint…" : "Resuming from the saved checkpoint…",
      updatedAt: Date.now(),
    };
    // Re-arm the exact queue checkpoint before navigating. The Maps content
    // script only resumes when this record is present and marked queued.
    const resumePending = pending ? {
      ...pending,
      runId,
      status: "queued",
      queueIndex: Number(pending.queueIndex || state.queueIndex || 0),
      // Refresh the lease timestamp so a deliberately paused run can be
      // resumed after the normal stale-run window without being discarded.
      createdAt: Date.now(),
      updatedAt: Date.now(),
    } : null;
    try {
      await storage.set({
        ...(resumePending ? { adamMapPendingSearch: resumePending } : {}),
        adamMapCollectionState: collectionState,
      });
    } catch {}
    renderCollectionResults(document.getElementById("root"));

    // A paused detail runner is resumed in its isolated helper context. It must
    // never navigate the primary Maps list tab to a place URL.
    if (detail?.runner === "isolated" && detail?.status === "paused") {
      let result = savedResult;
      if (!result?.rows?.length && preview) result = resultLikeFromPreview(preview);
      if (!result?.rows?.length && pending?.aggregateRows?.length) {
        result = { ...pending, rows: pending.aggregateRows, runId };
      }
      if (result?.rows?.length) {
        collectionState = {
          ...collectionState,
          status: "detailing",
          message: vi ? "Đang tiếp tục đọc chi tiết từ checkpoint…" : "Resuming detail extraction from the checkpoint…",
          updatedAt: Date.now(),
        };
        try { await storage.set({ adamMapCollectionState: collectionState }); } catch {}
        renderCollectionResults(document.getElementById("root"));
        try {
          await runIsolatedDetailExtraction(result, detail.tableDataId || stored.adamMapLiveTable?.tableDataId || null);
        } catch (error) {
          await setCollectionState({ status: "error", message: error?.message || (vi ? "Không thể tiếp tục tác vụ." : "Unable to resume the task.") });
        }
        return true;
      }
    }

    // Resume the list runner on the exact collector tab when possible. Do not
    // pick an arbitrary Maps tab: place/detail tabs can cause the old loop bug.
    let tab = null;
    if (pending?.collectorTabId) {
      try { tab = await chrome.tabs.get(pending.collectorTabId); } catch {}
    }
    if (!tab || !/^https?:\/\/(www\.)?google\.com\/maps\//.test(tab.url || "")) {
      try {
        const mapsTabs = await chrome.tabs.query({ url: ["https://www.google.com/maps/*", "https://maps.google.com/*"] });
        tab = mapsTabs.find((item) => item.id === pending?.collectorTabId) || mapsTabs[0] || null;
      } catch {}
    }
    const target = pending?.searchUrl || pending?.url || MAPS_URL;
    try {
      if (tab?.id) {
        if (resumePending && !resumePending.collectorTabId) {
          await storage.set({ adamMapPendingSearch: { ...resumePending, collectorTabId: tab.id } });
        }
        await chrome.tabs.update(tab.id, { url: target, active: true });
      } else {
        const created = await chrome.tabs.create({ url: target, active: true });
        if (resumePending && created?.id) {
          await storage.set({ adamMapPendingSearch: { ...resumePending, collectorTabId: created.id } });
        }
      }
      return true;
    } catch (error) {
      await setCollectionState({ status: "error", message: error?.message || (vi ? "Không thể khôi phục tab Google Maps." : "Unable to restore the Google Maps tab.") });
      return false;
    }
  };

  const showRecoveryDialog = async (pending, state) => {
    if (document.querySelector("[data-adam-map-recovery]")) return;
    const vi = language() === "vi";
    const overlay = document.createElement("div");
    overlay.dataset.adamMapRecovery = "true";
    overlay.innerHTML = `<div data-adam-map-recovery-card role="dialog" aria-modal="true">
      <h2>${vi ? "Tác vụ chưa hoàn tất" : "Unfinished task"}</h2>
      <p>${vi ? `Adam Map đã lưu tiến trình ${Number(state?.collected || 0).toLocaleString("vi-VN")} địa điểm. Bạn muốn tiếp tục hay hủy tác vụ này?` : `Adam Map saved progress for ${Number(state?.collected || 0).toLocaleString("en-US")} places. Resume or cancel this task?`}</p>
      <div data-adam-map-recovery-actions>
        <button type="button" data-cancel>${vi ? "Hủy tác vụ" : "Cancel task"}</button>
        <button type="button" data-resume>${vi ? "Tiếp tục" : "Resume"}</button>
      </div>
    </div>`;
    const finish = async (resume) => {
      overlay.remove();
      if (resume) {
        await resumeSavedRun(pending, state);
        return;
      }
      try {
        await storage.set({
          adamMapPendingSearch: null,
          adamMapCollectionState: { status: "idle", message: "", collected: 0, runId: null, updatedAt: Date.now() },
          adamMapLivePreview: null,
          adamMapLiveTable: null,
        });
      } catch {}
      collectionState = { status: "idle", message: "", collected: 0, runId: null };
      latestLivePreview = null; latestLiveRows = [];
      liveTableRunId = null; liveTableId = null;
      renderCollectionResults(document.getElementById("root"));
    };
    overlay.querySelector("[data-resume]")?.addEventListener("click", () => finish(true));
    overlay.querySelector("[data-cancel]")?.addEventListener("click", () => finish(false));
    document.body.appendChild(overlay);
  };

  const setCollectionState = async (patch, persist = true) => {
    const previousStatus = collectionState.status;
    collectionState = {
      ...collectionState,
      ...patch,
      updatedAt: Date.now(),
    };
    if (collectionState.status === "completed" && previousStatus !== "completed") {
      showCompletionNotice(collectionState);
    }
    if (persist) {
      try {
        await storage.set({ adamMapCollectionState: collectionState });
      } catch {}
    }
    renderCollectionResults(document.getElementById("root"));
  };

  const saveFallbackTable = async (result, reason = "") => {
    const tableId = await saveRowsToLocalTable(result);
    const cleanRows = dedupeLocalRows(fallbackRowsForLocalTable(result.rows, result.includeImages === true));
    latestDetailRows = cleanRows.slice(0, 12);
    nativeDetailRun = {
      runId: result.runId,
      status: "fallback",
      tableDataId: tableId,
      totalUrls: placeUrlsFromResult(result).length,
      totalItems: cleanRows.length,
      error: reason,
      includeImages: result.includeImages === true,
      includePublicEmails: result.includePublicEmails === true,
      updatedAt: Date.now(),
    };
    try {
      await storage.set({
        adamMapNativeDetailRun: nativeDetailRun,
        adamMapSavedTableId: tableId,
      });
    } catch {}
    const emailSummary = result.includePublicEmails
      ? await enrichPublicEmails(tableId, result.runId, true).catch(() => null)
      : null;
    await setCollectionState({
      runId: result.runId,
      keyword: result.keyword,
      region: result.region,
      market: result.market,
      includeImages: result.includeImages === true,
      includePublicEmails: result.includePublicEmails === true,
      status: "completed",
      collected: cleanRows.length,
      message: reason
        ? `Runner chi tiết đã tắt ở chế độ ổn định (${reason}). Đã lưu ${cleanRows.length} địa điểm không trùng từ danh sách Google Maps.${emailSummary ? ` Tìm thấy ${emailSummary.found} email công khai.` : ""}`
        : `Đã lưu ${cleanRows.length} địa điểm không trùng từ danh sách Google Maps.${emailSummary ? ` Tìm thấy ${emailSummary.found} email công khai.` : ""}`,
    });
    return tableId;
  };

  const startNativeGoogleMapsExtraction = async (result) => {
    if (!result?.rows?.length) return null;
    const urls = placeUrlsFromResult(result);
    const speedConfig = {
      safe: { maxConcurrentTabs: 1, delayBetweenRequests: 1800 },
      balanced: { maxConcurrentTabs: 2, delayBetweenRequests: 1100 },
      fast: { maxConcurrentTabs: 3, delayBetweenRequests: 900 },
    }[result.speed || "balanced"] || {
      maxConcurrentTabs: 2,
      delayBetweenRequests: 1100,
    };
    if (!urls.length) {
      return saveFallbackTable(result, "không tìm thấy URL địa điểm trong danh sách");
    }
    try {
      const persisted = await storage.get({ adamMapNativeDetailRun: null });
      const existing = persisted.adamMapNativeDetailRun;
      if (existing?.runId === result.runId) {
        nativeDetailRun = existing;
        if (detailRunActiveStatuses.includes(existing.status)) {
          await setCollectionState({
            runId: result.runId,
            keyword: result.keyword,
            region: result.region,
            market: result.market,
            includeImages: result.includeImages === true,
            includePublicEmails: result.includePublicEmails === true,
            status: "detailing",
            collected: result.rows.length,
            message:
              existing.message ||
              `Đang đọc chi tiết ${existing.processedUrls || 0}/${existing.totalUrls || urls.length} URL Google Maps bằng cơ chế gốc…`,
          });
          return existing.tableDataId || null;
        }
        if (existing.status === "completed" && existing.tableDataId) {
          savedResultRunId = result.runId;
          await localizeMapTableColumns(existing.tableDataId).catch(() => null);
          await loadNativePreviewRows(existing.tableDataId).catch(() => null);
          await setCollectionState({
            runId: result.runId,
            keyword: result.keyword,
            region: result.region,
            market: result.market,
            includeImages: result.includeImages === true,
            includePublicEmails: result.includePublicEmails === true,
            status: "completed",
            collected: existing.totalItems || result.rows.length,
            message:
              existing.message ||
              `Đã đọc chi tiết ${existing.successfulUrls || urls.length}/${existing.totalUrls || urls.length} địa điểm bằng cơ chế gốc.`,
          });
          return existing.tableDataId;
        }
        if (existing.status === "fallback" && existing.tableDataId) {
          savedResultRunId = result.runId;
          await loadNativePreviewRows(existing.tableDataId).catch(() => {
            latestDetailRows = fallbackRowsForLocalTable(result.rows, result.includeImages === true).slice(0, 12);
          });
          return existing.tableDataId;
        }
      }
    } catch {}
    if (nativeStartedRunIds.has(result.runId)) return null;
    nativeStartedRunIds.add(result.runId);

    const tableName = tableNameForResult(result);
    await setCollectionState({
      runId: result.runId,
      keyword: result.keyword,
      region: result.region,
      market: result.market,
      includeImages: result.includeImages === true,
      includePublicEmails: result.includePublicEmails === true,
      status: "detailing",
      collected: result.rows.length,
      message: `Đã tải ${result.rows.length} địa điểm từ danh sách. Đang đọc chi tiết ${urls.length} URL bằng cơ chế gốc…`,
    });

    const response = await sendRuntimeMessage({
      type: "START_AUTOMATION",
      runnerType: "pageExtractor",
      actions: [
        {
          type: "EXTRACT_PAGES_GOOGLE_MAPS",
          urls,
          config: {
            maxConcurrentTabs: speedConfig.maxConcurrentTabs,
            delayBetweenRequests: speedConfig.delayBetweenRequests,
            timeoutPerPage: 45000,
            pageLoadTimeout: 15000,
            elementWaitTimeout: 10000,
            waitForPageLoad: true,
            waitForElements: true,
            preExtractionDelayMs: 1500,
            extractionOptions: {
              placeImages: result.includeImages === true,
              extractPrices: true,
            },
          },
        },
      ],
      metadata: {
        extractionType: "google_maps",
        source: "adam_map_auto_discovery",
        adamMapRunId: result.runId,
        keyword: result.keyword,
        region: result.region,
        market: result.market,
        includeImages: result.includeImages === true,
        includePublicEmails: result.includePublicEmails === true,
        speed: result.speed || "balanced",
        totalUrls: urls.length,
        extractionMetadata: {
          title: tableName,
          url: MAPS_URL,
          favIconUrl: null,
        },
      },
    });

    if (!response?.success) {
      throw new Error(response?.error || response?.message || "Runner gốc từ chối chạy.");
    }

    nativeDetailRun = {
      runId: result.runId,
      automationId: response.automationId,
      tableDataId: response.tableDataId,
      status: "detailing",
      totalUrls: urls.length,
      processedUrls: 0,
      successfulUrls: 0,
      failedUrls: 0,
      includeImages: result.includeImages === true,
      includePublicEmails: result.includePublicEmails === true,
      startedAt: Date.now(),
      message: `Runner gốc đã khởi động. Đang đọc chi tiết 0/${urls.length} URL Google Maps…`,
    };
    try {
      await storage.set({
        adamMapNativeDetailRun: nativeDetailRun,
        adamMapSavedTableId: response.tableDataId,
      });
    } catch {}
    await setCollectionState({
      status: "detailing",
      collected: result.rows.length,
      includeImages: result.includeImages === true,
      includePublicEmails: result.includePublicEmails === true,
      message: nativeDetailRun.message,
    });
    return response.tableDataId;
  };

  const detailConcurrencyForSpeed = (speed) =>
    ({
      safe: 1,
      balanced: 2,
      // Three background detail tabs is the safe ceiling: it keeps the
      // Maps list runner responsive while still improving phone enrichment.
      fast: 3,
    }[speed || "balanced"] || 2);

  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const waitForTabReady = (tabId, timeoutMs = 25000) =>
    new Promise((resolve, reject) => {
      let settled = false;
      const finish = (error) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        try { chrome.tabs.onUpdated.removeListener(listener); } catch {}
        if (error) reject(error);
        else resolve(true);
      };
      const timer = setTimeout(() => finish(new Error("Tab chi tiết tải quá lâu.")), timeoutMs);
      const listener = (updatedTabId, changeInfo) => {
        if (updatedTabId === tabId && changeInfo.status === "complete") finish();
      };
      chrome.tabs.onUpdated.addListener(listener);
      chrome.tabs.get(tabId, (tab) => {
        if (chrome.runtime.lastError) return;
        if (tab?.status === "complete") finish();
      });
    });

  const closeTabQuietly = async (tabId) => {
    if (!tabId) return;
    try { await chrome.tabs.remove(tabId); } catch {}
  };

  const assertDetailRunAllowed = async (runId) => {
    const runtime = await storage.get({
      adamMapCancelRun: null,
      adamMapPauseRun: null,
      adamMapActiveRunId: null,
    });
    if (runtime.adamMapCancelRun === runId || runtime.adamMapActiveRunId !== runId) {
      const error = new Error("Tác vụ đã bị dừng.");
      error.code = "cancelled";
      throw error;
    }
    if (runtime.adamMapPauseRun === runId) {
      const error = new Error("Tác vụ đã tạm dừng.");
      error.code = "paused";
      throw error;
    }
  };

  const extractPlaceDetailInPage = (includeImages = false) => {
    const clean = (value) => String(value || "").replace(/\s+/g, " ").trim();
    const cleanWorkerUrl = (value) => {
      try {
        const next = new URL(value || location.href);
        next.searchParams.delete("adam_map_detail_worker");
        return next.href;
      } catch {
        return String(value || "").replace(/([?&])adam_map_detail_worker=1&?/g, "$1").replace(/[?&]$/, "");
      }
    };
    const textOf = (node) => clean(node?.innerText || node?.textContent || "");
    const fullText = textOf(document.body);
    const href = cleanWorkerUrl(location.href);
    const first = (...values) => values.map(clean).find(Boolean) || "";
    const rejectPrice = (value) =>
      /^(?:\d[\d.,]*\s*(?:-|–|—)\s*)?\d[\d.,]*\s*(?:₫|đ|vnd)?(?:\/\S+)?$/i.test(clean(value));
    const phonePattern = /(?:\+?84|0)\s?(?:3|5|7|8|9|2[0-9]|24|28|1800|1900)(?:[\s.-]?\d){6,10}\b/g;
    const phones = [];
    const addPhone = (value) => {
      const source = clean(value);
      if (!source || rejectPrice(source)) return;
      for (const match of source.matchAll(phonePattern)) {
        const digits = match[0].replace(/\D/g, "");
        if (/^(?:84(?:2\d|24|28|3|5|7|8|9)\d{7,9}|0(?:2\d|24|28|3|5|7|8|9)\d{7,9}|(?:1800|1900)\d{4,6})$/.test(digits)) {
          phones.push(clean(match[0]));
        }
      }
    };
    const ariaButtons = Array.from(document.querySelectorAll("[aria-label], [data-item-id]"));
    const ariaValue = (patterns) => {
      for (const node of ariaButtons) {
        const aria = clean(node.getAttribute("aria-label"));
        const dataId = clean(node.getAttribute("data-item-id"));
        const text = textOf(node);
        const combined = `${aria} ${dataId} ${text}`;
        if (patterns.some((pattern) => pattern.test(combined))) {
          return clean(aria.replace(/^(?:Địa chỉ|Address|Điện thoại|Phone|Website|Trang web|Menu|Thực đơn|Plus code|Mã cộng):\s*/i, "") || text);
        }
      }
      return "";
    };
    const urlFromNode = (patterns) => {
      for (const node of ariaButtons) {
        const aria = clean(node.getAttribute("aria-label"));
        const dataId = clean(node.getAttribute("data-item-id"));
        const text = textOf(node);
        if (!patterns.some((pattern) => pattern.test(`${aria} ${dataId} ${text}`))) continue;
        const anchor = node.closest("a[href]") || node.querySelector?.("a[href]");
        const url = anchor?.href || node.getAttribute("href") || "";
        if (url) return url;
      }
      return "";
    };
    const unwrapUrl = (value) => {
      try {
        const url = new URL(value, location.href);
        const nested = url.searchParams.get("q") || url.searchParams.get("url");
        if (nested && /^https?:\/\//i.test(nested)) return nested;
        return url.href;
      } catch {
        return "";
      }
    };
    const website = unwrapUrl(urlFromNode([/website|trang web/i])) ||
      Array.from(document.querySelectorAll('a[href^="http"]'))
        .map((anchor) => unwrapUrl(anchor.href))
        .find((url) => url && !/google\.|gstatic\.|ggpht\.|googleusercontent\.|schema\.org/i.test(url)) ||
      "";
    const menuLink = unwrapUrl(urlFromNode([/menu|thực đơn/i]));
    const address = ariaValue([/địa chỉ|address/i]);
    const plusCode = ariaValue([/plus code|mã cộng|oloc/i]) || (fullText.match(/\b[23456789CFGHJMPQRVWX]{4,}\+[23456789CFGHJMPQRVWX]{2,}(?:\s+[^,\n]+)?/i)?.[0] || "");
    addPhone(urlFromNode([/phone|điện thoại|tel:/i]).replace(/^tel:/i, ""));
    addPhone(ariaValue([/phone|điện thoại|tel:/i]));
    const phoneText = fullText.match(phonePattern)?.join(", ") || "";
    addPhone(phoneText);
    const ratingText =
      document.querySelector('[role="img"][aria-label*="sao"]')?.getAttribute("aria-label") ||
      document.querySelector('[role="img"][aria-label*="stars"]')?.getAttribute("aria-label") ||
      "";
    const rating =
      (ratingText.match(/\d(?:[,.]\d)?/) || fullText.match(/\b\d(?:[,.]\d)?\s*(?:sao|stars?)/i) || [])[0] ||
      "";
    const ratingCount =
      (ratingText.match(/\(([\d.,]+)\)/)?.[1]) ||
      (fullText.match(/\(([\d.,]+)\)\s*(?:bài đánh giá|reviews?)/i)?.[1]) ||
      "";
    const coordinates =
      (href.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/i)?.slice(1, 3).join(", ")) ||
      (href.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/i)?.slice(1, 3).join(", ")) ||
      "";
    const cid = href.match(/0x[0-9a-f]+:0x[0-9a-f]+/i)?.[0] || "";
    const imageUrls = includeImages
      ? Array.from(document.images || [])
          .map((image) => image.currentSrc || image.src || "")
          .filter((url) => /^https?:\/\//i.test(url) && /googleusercontent|ggpht/i.test(url))
          .slice(0, 12)
          .join(", ")
      : "";
    const hours =
      ariaValue([/giờ|hours|open|closed|mở cửa|đóng cửa/i]) ||
      (fullText.match(/(?:Đang mở cửa|Đã đóng cửa|đóng cửa|Mở cửa lúc|Open|Closed)[^\n]{0,160}/i)?.[0] || "");
    const name = first(
      document.querySelector("h1")?.innerText,
      document.querySelector('[role="main"] h1')?.innerText,
      document.title.replace(/\s*-\s*Google Maps\s*$/i, ""),
    );
    const category = first(
      document.querySelector('button[jsaction*="category"]')?.innerText,
      Array.from(document.querySelectorAll("button, a, span")).map(textOf).find((value) =>
        value && value.length <= 60 && /quán|nhà hàng|cửa hàng|cafe|coffee|restaurant|shop|dịch vụ|khách sạn/i.test(value)
      ),
    );
    const statusText = (hours.match(/(?:Bị đóng vĩnh viễn|Đã đóng cửa vĩnh viễn|Permanently closed|Đang mở cửa|Đã đóng cửa|đóng cửa)/i) || [])[0] || "";
    return {
      url: href,
      google_maps_url: href,
      place_name: name,
      rating,
      rating_count: ratingCount,
      category,
      business_status: statusText,
      address,
      plus_code: plusCode,
      phone: [...new Set(phones)].join(", "),
      website,
      menu_link: menuLink,
      hours,
      coordinates,
      place_images: imageUrls,
      cid,
      raw_text: fullText.slice(0, 4000),
      captured_at: new Date().toISOString().slice(0, 10),
    };
  };

  const detailWorkerUrl = (url) => {
    try {
      const next = new URL(url);
      next.searchParams.set("adam_map_detail_worker", "1");
      return next.href;
    } catch {
      return url;
    }
  };

  const extractPlaceDetailInTempTab = async (url, runId, includeImages = false) => {
    await assertDetailRunAllowed(runId);
    let tab = null;
    let activeTab = null;
    try {
      try {
        [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
      } catch {}
      const createOptions = {
        url: detailWorkerUrl(url),
        active: false,
      };
      if (activeTab?.windowId !== undefined) createOptions.windowId = activeTab.windowId;
      tab = await chrome.tabs.create(createOptions);
      try {
        if (activeTab?.id !== undefined) await chrome.tabs.update(activeTab.id, { active: true });
      } catch {}
      await waitForTabReady(tab.id, 30000);
      await delay(700);
      await assertDetailRunAllowed(runId);
      const [result] = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: extractPlaceDetailInPage,
        args: [includeImages === true],
      });
      return result?.result || { url, google_maps_url: url };
    } finally {
      await closeTabQuietly(tab?.id);
    }
  };

  const detailRowsFromResultLike = (result) =>
    dedupeLocalRows(fallbackRowsForLocalTable(result?.allRows || result?.rows || [], result?.includeImages === true));

  const resultLikeFromPreview = (preview) => ({
    ...preview,
    rows: preview?.allRows || preview?.rows || [],
  });

  const ensureParallelDetailState = (result, tableId) => {
    if (!result?.runId || !tableId) return null;
    if (parallelDetailRun?.runId !== result.runId || String(parallelDetailRun.tableId) !== String(tableId)) {
      parallelDetailRun = {
        runId: result.runId,
        tableId,
        result: { ...result },
        rowsByKey: new Map(),
        rowByUrlKey: new Map(),
        queued: [],
        queuedSet: new Set(),
        inFlight: new Set(),
        done: new Set(),
        activeWorkers: 0,
        workerPumps: 0,
        finalRequested: false,
        stopped: false,
        processed: 0,
        successful: 0,
        failed: 0,
        lastFlushAt: 0,
        lastFlushCount: 0,
        startedAt: Date.now(),
      };
    } else {
      parallelDetailRun.result = { ...parallelDetailRun.result, ...result };
    }
    return parallelDetailRun;
  };

  const mergeRowsIntoParallelState = (state, rows) => {
    let changed = false;
    for (const row of dedupeLocalRows(rows || [])) {
      const urlKey = canonicalMapsUrlKey(row.google_maps_url || row.url);
      const stable = stableLocalRowKey(row);
      const existing =
        (urlKey && state.rowByUrlKey.get(urlKey)) ||
        (stable && state.rowsByKey.get(stable)) ||
        null;
      const merged = existing ? mergeLocalRow(existing, row) : row;
      const mergedKey = stableLocalRowKey(merged) || stable || urlKey;
      if (!mergedKey) continue;
      if (stable && stable !== mergedKey) state.rowsByKey.delete(stable);
      state.rowsByKey.set(mergedKey, merged);
      if (urlKey) state.rowByUrlKey.set(urlKey, merged);
      changed = true;
    }
    return changed;
  };

  const enqueueParallelDetailUrls = (state, result) => {
    let added = 0;
    for (const url of placeUrlsFromResult(result)) {
      const urlKey = canonicalMapsUrlKey(url) || url;
      if (!urlKey || state.done.has(urlKey) || state.inFlight.has(urlKey) || state.queuedSet.has(urlKey)) continue;
      // The list runner already provides phone/address for many places. Do not
      // open a second tab for those rows unless the user explicitly requested
      // images or public-email enrichment.
      const existing = state.rowByUrlKey.get(urlKey);
      if (existing?.phone && !state.result.includeImages && !state.result.includePublicEmails) {
        state.done.add(urlKey);
        continue;
      }
      state.queued.push({ url, urlKey });
      state.queuedSet.add(urlKey);
      added += 1;
    }
    return added;
  };

  const rowsFromParallelState = (state) =>
    dedupeLocalRows([...state.rowsByKey.values()]);

  const flushParallelDetailState = async (state, force = false) => {
    if (!state?.tableId) return;
    const rows = rowsFromParallelState(state);
    const now = Date.now();
    if (
      !force &&
      now - state.lastFlushAt < 60000 &&
      Math.abs(rows.length - state.lastFlushCount) < 50 &&
      state.processed % 30 !== 0
    ) {
      return;
    }
    state.lastFlushAt = now;
    state.lastFlushCount = rows.length;
    await replaceLivePreviewRows(state.tableId, state.result, rows).catch(() => null);
    latestDetailRows = rows.slice(-12).reverse();
    nativeDetailRun = {
      runner: "parallel-isolated",
      runId: state.runId,
      status:
        state.finalRequested && !state.queued.length && !state.activeWorkers && !state.workerPumps
          ? "completed"
          : "detailing",
      tableDataId: state.tableId,
      totalUrls: state.done.size + state.inFlight.size + state.queued.length,
      processedUrls: state.processed,
      successfulUrls: state.successful,
      failedUrls: state.failed,
      totalItems: rows.length,
      includeImages: state.result.includeImages === true,
      includePublicEmails: state.result.includePublicEmails === true,
      updatedAt: now,
      message: `Đang quét danh sách và đọc chi tiết bằng tab phụ: ${state.processed} URL đã xử lý, ${rows.length} dòng đã gộp.`,
    };
    await storage.set({
      adamMapNativeDetailRun: nativeDetailRun,
      adamMapSavedTableId: state.tableId,
      adamMapLiveTable: {
        runId: state.runId,
        tableDataId: state.tableId,
        updatedAt: now,
        rowCount: rows.length,
      },
    }).catch(() => null);
    await loadNativePreviewRows(state.tableId).catch(() => null);
  };

  const finishParallelDetailStateIfReady = async (state) => {
    if (!state?.finalRequested || state.queued.length || state.activeWorkers || state.workerPumps || state.stopped) {
      return false;
    }
    let rows = rowsFromParallelState(state);
    await replaceLivePreviewRows(state.tableId, state.result, rows).catch(() => null);
    await compactLocalTableRows(state.tableId).catch(() => null);
    await localizeMapTableColumns(state.tableId).catch(() => null);
    if (state.result.includePublicEmails) {
      await enrichPublicEmails(state.tableId, state.runId, true).catch(() => null);
      rows = await getAllRowsFromLocalTable(state.tableId)
        .then((records) => dedupeLocalRows(records.map((record) => record.data || {})))
        .catch(() => rows);
    }
    await loadNativePreviewRows(state.tableId).catch(() => null);
    nativeDetailRun = {
      runner: "parallel-isolated",
      runId: state.runId,
      status: "completed",
      tableDataId: state.tableId,
      totalUrls: state.done.size,
      processedUrls: state.processed,
      successfulUrls: state.successful,
      failedUrls: state.failed,
      totalItems: rows.length,
      includeImages: state.result.includeImages === true,
      includePublicEmails: state.result.includePublicEmails === true,
      completedAt: Date.now(),
      message: `Hoàn tất: đã gộp ${rows.length} địa điểm, đọc chi tiết ${state.successful}/${state.done.size} URL bằng tab phụ.`,
    };
    savedResultRunId = state.runId;
    await storage.set({
      adamMapPendingSearch: null,
      adamMapNativeDetailRun: nativeDetailRun,
      adamMapSavedTableId: state.tableId,
      adamMapLiveTable: {
        runId: state.runId,
        tableDataId: state.tableId,
        updatedAt: Date.now(),
        rowCount: rows.length,
      },
    }).catch(() => null);
    await setCollectionState({
      runId: state.runId,
      keyword: state.result.keyword,
      region: state.result.region,
      market: state.result.market,
      includeImages: state.result.includeImages === true,
      includePublicEmails: state.result.includePublicEmails === true,
      status: "completed",
      detailComplete: true,
      collected: rows.length,
      message: nativeDetailRun.message,
    });
    return true;
  };

  const runParallelDetailWorkers = (state) => {
    if (!state || state.stopped) return;
    const concurrency = Math.max(1, detailConcurrencyForSpeed(state.result.speed));
    const runningPumps = Math.max(0, Number(state.workerPumps || 0));
    const pumpsToStart = Math.max(0, concurrency - runningPumps);
    if (!pumpsToStart) return;
    state.workerPumps = runningPumps + pumpsToStart;
    const pump = async () => {
      try {
        while (!state.stopped) {
          if (!state.queued.length) break;
          const item = state.queued.shift();
          state.queuedSet.delete(item.urlKey);
          if (state.done.has(item.urlKey)) continue;
          state.inFlight.add(item.urlKey);
          state.activeWorkers += 1;
          try {
            await assertDetailRunAllowed(state.runId);
            const detail = normalizeLocalRow(await extractPlaceDetailInTempTab(item.url, state.runId, state.result.includeImages === true));
            const base =
              state.rowByUrlKey.get(item.urlKey) ||
              { url: item.url, google_maps_url: item.url };
            const merged = mergeLocalRow(base, detail);
            mergeRowsIntoParallelState(state, [merged]);
            state.successful += 1;
          } catch (error) {
            if (error?.code === "paused" || error?.code === "cancelled") {
              state.stopped = true;
              break;
            }
            state.failed += 1;
          } finally {
            state.inFlight.delete(item.urlKey);
            state.done.add(item.urlKey);
            state.activeWorkers = Math.max(0, state.activeWorkers - 1);
            state.processed += 1;
            await flushParallelDetailState(state, false).catch(() => null);
      await delay(state.result.speed === "fast" ? 100 : 250);
          }
        }
      } finally {
        state.workerPumps = Math.max(0, Number(state.workerPumps || 0) - 1);
        await flushParallelDetailState(state, state.finalRequested).catch(() => null);
        await finishParallelDetailStateIfReady(state).catch(() => null);
        if (!state.stopped && state.queued.length) runParallelDetailWorkers(state);
      }
    };
    for (let index = 0; index < pumpsToStart; index += 1) pump().catch(() => null);
  };

  const updateParallelDetailQueueFromPreview = async (preview, tableId, final = false) => {
    const result = resultLikeFromPreview(preview);
    const state = ensureParallelDetailState(result, tableId);
    if (!state) return null;
    mergeRowsIntoParallelState(state, detailRowsFromResultLike(result));
    enqueueParallelDetailUrls(state, result);
    if (final) state.finalRequested = true;
    await flushParallelDetailState(state, false);
    // The detail runner is deliberately isolated in inactive temporary tabs.
    // Start it as soon as URLs arrive so phone enrichment overlaps the main
    // Maps list/ward scan. It never navigates the collector tab; a detail-tab
    // failure is recorded and the primary scan continues independently.
    runParallelDetailWorkers(state);
    return tableId;
  };

  const runIsolatedDetailExtraction = async (result, tableId) => {
    const fallbackRows = dedupeLocalRows(fallbackRowsForLocalTable(result.rows || [], result.includeImages === true));
    const urls = placeUrlsFromResult(result);
    if (!tableId) tableId = await saveRowsToLocalTable({ ...result, rows: fallbackRows });
    await replaceLivePreviewRows(tableId, result, fallbackRows).catch(() => null);
    await loadNativePreviewRows(tableId).catch(() => null);
    if (!urls.length) {
      await compactLocalTableRows(tableId).catch(() => null);
      return tableId;
    }
    const concurrency = detailConcurrencyForSpeed(result.speed);
    const byUrlKey = new Map();
    const byStableKey = new Map();
    for (const row of fallbackRows) {
      const canonical = canonicalMapsUrlKey(row.google_maps_url || row.url);
      const stable = stableLocalRowKey(row);
      if (canonical) byUrlKey.set(canonical, row);
      if (stable) byStableKey.set(stable, row);
    }
    const mergedByKey = new Map();
    for (const row of fallbackRows) {
      const key = stableLocalRowKey(row);
      if (key) mergedByKey.set(key, row);
    }
    let nextIndex = 0;
    let processed = 0;
    let successful = 0;
    let failed = 0;
    let lastFlushAt = 0;
    const total = urls.length;
    const flush = async (force = false) => {
      if (!force && Date.now() - lastFlushAt < 60000 && processed % 30 !== 0) return;
      lastFlushAt = Date.now();
      const rows = dedupeLocalRows([...mergedByKey.values()]);
      await replaceLivePreviewRows(tableId, result, rows).catch(() => null);
      latestDetailRows = rows.slice(-12).reverse();
      nativeDetailRun = {
        runner: "isolated",
        runId: result.runId,
        status: "detailing",
        tableDataId: tableId,
        totalUrls: total,
        processedUrls: processed,
        successfulUrls: successful,
        failedUrls: failed,
        totalItems: rows.length,
        includeImages: result.includeImages === true,
        includePublicEmails: result.includePublicEmails === true,
        updatedAt: Date.now(),
        message: `Đang đọc chi tiết bằng tab phụ: ${processed}/${total} địa điểm. Đã lưu tạm ${rows.length} dòng.`,
      };
      try {
        await storage.set({
          adamMapNativeDetailRun: nativeDetailRun,
          adamMapSavedTableId: tableId,
          adamMapLiveTable: {
            runId: result.runId,
            tableDataId: tableId,
            updatedAt: Date.now(),
            rowCount: rows.length,
          },
        });
      } catch {}
      await setCollectionState({
        runId: result.runId,
        keyword: result.keyword,
        region: result.region,
        market: result.market,
        includeImages: result.includeImages === true,
        includePublicEmails: result.includePublicEmails === true,
        status: "detailing",
        collected: rows.length,
        message: nativeDetailRun.message,
      });
    };
    await setCollectionState({
      runId: result.runId,
      keyword: result.keyword,
      region: result.region,
      market: result.market,
      includeImages: result.includeImages === true,
      includePublicEmails: result.includePublicEmails === true,
      status: "detailing",
      collected: fallbackRows.length,
      message: `Đã quét danh sách ${fallbackRows.length} địa điểm. Đang đọc chi tiết bằng ${concurrency} tab phụ…`,
    });
    try {
      await storage.set({
      adamMapNativeDetailRun: {
        runner: "isolated",
        runId: result.runId,
          status: "detailing",
          tableDataId: tableId,
          totalUrls: total,
          processedUrls: 0,
          successfulUrls: 0,
          failedUrls: 0,
          totalItems: fallbackRows.length,
          includeImages: result.includeImages === true,
          includePublicEmails: result.includePublicEmails === true,
          startedAt: Date.now(),
        },
        adamMapSavedTableId: tableId,
      });
    } catch {}
    const worker = async () => {
      while (nextIndex < urls.length) {
        const index = nextIndex++;
        const url = urls[index];
        await assertDetailRunAllowed(result.runId);
        try {
          const detail = normalizeLocalRow(await extractPlaceDetailInTempTab(url, result.runId, result.includeImages === true));
          const urlKey = canonicalMapsUrlKey(url);
          const detailKey = stableLocalRowKey(detail);
          const base =
            byUrlKey.get(urlKey) ||
            byStableKey.get(detailKey) ||
            { url, google_maps_url: url };
          const merged = mergeLocalRow(base, detail);
          const mergedKey = stableLocalRowKey(merged) || urlKey || detailKey || `url:${index}`;
          mergedByKey.set(mergedKey, merged);
          if (urlKey) byUrlKey.set(urlKey, merged);
          if (detailKey) byStableKey.set(detailKey, merged);
          successful += 1;
        } catch (error) {
          if (error?.code === "paused" || error?.code === "cancelled") throw error;
          failed += 1;
        } finally {
          processed += 1;
          await flush(false);
          await delay(500);
        }
      }
    };
    try {
      await Promise.all(Array.from({ length: Math.max(1, concurrency) }, () => worker()));
      let finalRows = dedupeLocalRows([...mergedByKey.values()]);
      await replaceLivePreviewRows(tableId, result, finalRows).catch(() => null);
      await compactLocalTableRows(tableId).catch(() => null);
      await localizeMapTableColumns(tableId).catch(() => null);
      if (result.includePublicEmails) {
        await enrichPublicEmails(tableId, result.runId, true).catch(() => null);
        finalRows = await getAllRowsFromLocalTable(tableId).then((records) => dedupeLocalRows(records.map((record) => record.data || {}))).catch(() => finalRows);
      }
      await loadNativePreviewRows(tableId).catch(() => null);
      nativeDetailRun = {
        runner: "isolated",
        runId: result.runId,
        status: "completed",
        tableDataId: tableId,
        totalUrls: total,
        processedUrls: processed,
        successfulUrls: successful,
        failedUrls: failed,
        totalItems: finalRows.length,
        includeImages: result.includeImages === true,
        includePublicEmails: result.includePublicEmails === true,
        completedAt: Date.now(),
        message: `Hoàn tất: đã gộp ${finalRows.length} địa điểm, đọc chi tiết ${successful}/${total} URL bằng tab phụ.`,
      };
      savedResultRunId = result.runId;
      await storage.set({
        adamMapPendingSearch: null,
        adamMapNativeDetailRun: nativeDetailRun,
        adamMapSavedTableId: tableId,
        adamMapLiveTable: {
          runId: result.runId,
          tableDataId: tableId,
          updatedAt: Date.now(),
          rowCount: finalRows.length,
        },
      });
      await setCollectionState({
        runId: result.runId,
        keyword: result.keyword,
        region: result.region,
        market: result.market,
        includeImages: result.includeImages === true,
        includePublicEmails: result.includePublicEmails === true,
        status: "completed",
        collected: finalRows.length,
        message: nativeDetailRun.message,
      });
    } catch (error) {
      const rows = dedupeLocalRows([...mergedByKey.values()]);
      await replaceLivePreviewRows(tableId, result, rows).catch(() => null);
      await compactLocalTableRows(tableId).catch(() => null);
      if (error?.code === "paused") {
        nativeDetailRun = {
          runner: "isolated",
          runId: result.runId,
          status: "paused",
          tableDataId: tableId,
          totalUrls: total,
          processedUrls: processed,
          successfulUrls: successful,
          failedUrls: failed,
          totalItems: rows.length,
          updatedAt: Date.now(),
          message: `Đã tạm dừng và lưu checkpoint: ${processed}/${total} URL, ${rows.length} dòng.`,
        };
        await storage.set({ adamMapNativeDetailRun: nativeDetailRun, adamMapSavedTableId: tableId });
        await setCollectionState({
          status: "paused",
          collected: rows.length,
          message: nativeDetailRun.message,
        });
        return tableId;
      }
      nativeDetailRun = {
        runner: "isolated",
        runId: result.runId,
        status: "cancelled",
        tableDataId: tableId,
        totalUrls: total,
        processedUrls: processed,
        successfulUrls: successful,
        failedUrls: failed,
        totalItems: rows.length,
        updatedAt: Date.now(),
        message: `Đã dừng tác vụ. Đã lưu ${rows.length} dòng hiện có.`,
      };
      await storage.set({
        adamMapPendingSearch: null,
        adamMapNativeDetailRun: nativeDetailRun,
        adamMapSavedTableId: tableId,
      });
      await setCollectionState({
        status: "idle",
        collected: rows.length,
        message: nativeDetailRun.message,
      });
    }
    return tableId;
  };

  const ensureDetailedTable = async (result) => {
    // The Maps runner writes a preview result and advances the ward queue in
    // separate storage events. Never start detail extraction (or show
    // completion) while the persisted queue is still moving to another ward.
    try {
      const runtime = await storage.get({
        adamMapCollectionState: null,
        adamMapPendingSearch: null,
      });
      const state = runtime.adamMapCollectionState;
      const pending = runtime.adamMapPendingSearch;
      if (
        state?.runId === result?.runId &&
        ["preparing", "scrolling", "queued"].includes(state.status)
      ) {
        return null;
      }
      if (
        pending?.runId === result?.runId &&
        Number(pending.queueIndex || 0) < Number(pending.queueTotal || pending.coverageQueue?.length || 1) - 1
      ) {
        return null;
      }
    } catch {}
    if (
      Array.isArray(result?.coverageQueue) &&
      Number(result.queueIndex || 0) < result.coverageQueue.length - 1
    ) {
      await setCollectionState({
        status: "queued",
        collected: result.rows?.length || 0,
        message: `Đã thu thập khu vực ${Number(result.queueIndex || 0) + 1}/${result.coverageQueue.length}; đang chuyển sang khu vực tiếp theo…`,
      });
      return null;
    }
    // Stable mode: do not hand the run to the generic page-detail extractor.
    // Detail pages are read in separate inactive tabs so the main Maps search
    // tab remains on the list feed and can continue scrolling safely.
    try {
      await sendRuntimeMessage({ type: "STOP_AUTOMATION" }, 1500);
    } catch {}
    try {
      const persisted = await storage.get({ adamMapLiveTable: null });
      const live = persisted.adamMapLiveTable;
      if (live?.runId === result?.runId && live?.tableDataId) {
        await updateParallelDetailQueueFromPreview(
          { ...result, allRows: result.rows || [] },
          live.tableDataId,
          true,
        ).catch(() => null);
        return live.tableDataId;
      }
    } catch {}
    if (nativeStartedRunIds.has(result.runId)) return currentOpenTableId();
    nativeStartedRunIds.add(result.runId);
    const fallbackRows = dedupeLocalRows(fallbackRowsForLocalTable(result.rows || [], result.includeImages === true));
    const tableId = await saveRowsToLocalTable({ ...result, rows: fallbackRows });
    if (tableId) {
      await updateParallelDetailQueueFromPreview(
        { ...result, allRows: result.rows || [] },
        tableId,
        true,
      ).catch(() => null);
    }
    return tableId;
  };

  const nativeProgressDetails = (data = {}) =>
    data.lastResult?.lastResult?.details ||
    data.lastResult?.details ||
    data.details ||
    data.result?.summary ||
    data.summary ||
    data;

  const formatNativeProgressMessage = (details = {}) => {
    const total = details.totalUrls || nativeDetailRun?.totalUrls || 0;
    const successful = Number(details.successfulUrls || 0);
    const failed = Number(details.failedUrls || 0);
    const processed =
      Number(details.processedUrls ?? details.processed ?? successful + failed) ||
      0;
    const extracted = Number(details.extractedItems || details.totalItems || 0);
    const processedPart = total ? `${Math.min(processed, total)}/${total}` : processed;
    const successPart =
      language() === "vi"
        ? `${successful} thành công, ${failed} lỗi`
        : `${successful} successful, ${failed} failed`;
    const itemPart =
      extracted && language() === "vi"
        ? `, ${extracted} dòng đã lưu`
        : extracted
          ? `, ${extracted} saved rows`
          : "";
    return language() === "vi"
      ? `Đang đọc chi tiết bằng cơ chế gốc: ${processedPart} URL (${successPart}${itemPart}).`
      : `Reading details with the original runner: ${processedPart} URLs (${successPart}${itemPart}).`;
  };

  const messageBelongsToNativeRun = (data = {}) => {
    if (!nativeDetailRun) return false;
    if (nativeDetailRun.runner === "isolated") return false;
    return Boolean(
      (nativeDetailRun.automationId &&
        data.automationId === nativeDetailRun.automationId) ||
        (nativeDetailRun.tableDataId &&
          data.tableDataId === nativeDetailRun.tableDataId) ||
        (nativeDetailRun.runId && data.metadata?.adamMapRunId === nativeDetailRun.runId),
    );
  };

  const handleNativeAutomationMessage = async (message) => {
    if (!message?.type?.startsWith?.("AUTOMATION_")) return;
    const data = message.data || {};
    if (
      message.type === "AUTOMATION_STARTED" &&
      data.metadata?.source === "adam_map_auto_discovery"
    ) {
      nativeDetailRun = {
        runId: data.metadata.adamMapRunId,
        automationId: data.automationId,
        tableDataId: data.tableDataId,
        status: "detailing",
        totalUrls: data.metadata.totalUrls || 0,
        includeImages: data.metadata.includeImages === true,
        includePublicEmails: data.metadata.includePublicEmails === true,
        startedAt: Date.now(),
      };
      try {
        await storage.set({ adamMapNativeDetailRun: nativeDetailRun });
      } catch {}
      return;
    }
    if (!messageBelongsToNativeRun(data)) return;

    const details = nativeProgressDetails(data);
    const total =
      details.totalUrls ||
      data.metadata?.totalUrls ||
      nativeDetailRun.totalUrls ||
      latestResults?.rows?.length ||
      0;
    const successful = Number(details.successfulUrls || 0);
    const failed = Number(details.failedUrls || 0);
    const processed =
      Number(details.processedUrls ?? details.processed ?? successful + failed) ||
      0;
    const extracted = Number(details.extractedItems || details.totalItems || 0);

    if (message.type === "AUTOMATION_PROGRESS") {
      nativeDetailRun = {
        ...nativeDetailRun,
        status: "detailing",
        totalUrls: total,
        processedUrls: processed,
        successfulUrls: successful,
        failedUrls: failed,
        extractedItems: extracted,
        tableDataId: data.tableDataId || nativeDetailRun.tableDataId,
        automationId: data.automationId || nativeDetailRun.automationId,
        message: formatNativeProgressMessage(details),
        updatedAt: Date.now(),
      };
      try {
        await storage.set({
          adamMapNativeDetailRun: nativeDetailRun,
          adamMapSavedTableId: nativeDetailRun.tableDataId,
        });
      } catch {}
      if (nativeDetailRun.tableDataId && processed > 0) {
        await loadNativePreviewRows(nativeDetailRun.tableDataId).catch(() => null);
      }
      await setCollectionState({
        status: "detailing",
        collected: latestResults?.rows?.length || collectionState.collected || 0,
        message: nativeDetailRun.message,
      });
      return;
    }

    if (message.type === "AUTOMATION_COMPLETED") {
      const summary = data.result?.summary || details;
      const totalUrls = summary.totalUrls || total;
      const successfulUrls =
        Number(summary.successfulUrls ?? successful ?? totalUrls) || 0;
      const failedUrls = Number(summary.failedUrls ?? failed) || 0;
      const totalItems =
        Number(summary.totalItems || summary.extractedItems || extracted) || 0;
      nativeDetailRun = {
        ...nativeDetailRun,
        status: "completed",
        totalUrls,
        successfulUrls,
        failedUrls,
        totalItems,
        tableDataId: data.tableDataId || nativeDetailRun.tableDataId,
        automationId: data.automationId || nativeDetailRun.automationId,
        message:
          language() === "vi"
            ? `Đã đọc chi tiết ${successfulUrls}/${totalUrls} địa điểm bằng cơ chế gốc.`
            : `Read details for ${successfulUrls}/${totalUrls} places with the original runner.`,
        completedAt: Date.now(),
      };
      savedResultRunId = nativeDetailRun.runId;
      await localizeMapTableColumns(nativeDetailRun.tableDataId).catch(() => null);
      await loadNativePreviewRows(nativeDetailRun.tableDataId).catch(() => null);
      const emailSummary = nativeDetailRun.includePublicEmails
        ? await enrichPublicEmails(nativeDetailRun.tableDataId, nativeDetailRun.runId, true).catch(() => null)
        : null;
      if (emailSummary) {
        nativeDetailRun = {
          ...nativeDetailRun,
          message:
            language() === "vi"
              ? `Đã đọc chi tiết ${successfulUrls}/${totalUrls} địa điểm bằng cơ chế gốc. Tìm thấy ${emailSummary.found} email công khai.`
              : `Read details for ${successfulUrls}/${totalUrls} places with the original runner. Found ${emailSummary.found} public emails.`,
          emailSummary,
        };
      }
      try {
        await storage.set({
          adamMapPendingSearch: null,
          adamMapNativeDetailRun: nativeDetailRun,
          adamMapSavedTableId: nativeDetailRun.tableDataId,
        });
      } catch {}
      await setCollectionState({
        status: "completed",
        collected: totalItems || latestResults?.rows?.length || collectionState.collected,
        message: nativeDetailRun.message,
      });
      return;
    }

    if (message.type === "AUTOMATION_ERROR" || message.type === "AUTOMATION_STOPPED") {
      const reason =
        data.error ||
        data.message ||
        (message.type === "AUTOMATION_STOPPED"
          ? "runner gốc đã dừng"
          : "runner gốc báo lỗi");
      nativeDetailRun = {
        ...nativeDetailRun,
        status: message.type === "AUTOMATION_STOPPED" ? "stopped" : "failed",
        error: reason,
        updatedAt: Date.now(),
      };
      try {
        await storage.set({ adamMapNativeDetailRun: nativeDetailRun });
      } catch {}
      if (latestResults?.runId === nativeDetailRun.runId) {
        await saveFallbackTable(latestResults, reason);
      } else {
        await setCollectionState({
          status: "error",
          message: reason,
        });
      }
    }
  };

  const openDataTable = async () => {
    try {
      const tableId = currentOpenTableId();
      if (!tableId) {
        const status = document.querySelector("[data-adam-map-collector-status]");
        if (status) {
          status.textContent = language() === "vi"
            ? "Bảng dữ liệu của lượt này chưa sẵn sàng. Hãy tiếp tục tác vụ hoặc chờ hoàn tất bước đọc chi tiết."
            : "This run's data table is not ready yet. Resume the task or wait for detail extraction to finish.";
        }
        return;
      }
      await compactLocalTableRows(tableId).catch(() => null);
      const tableUrl = chrome.runtime.getURL("table.html");
      const targetUrl = `${tableUrl}?tableId=${encodeURIComponent(tableId)}`;
      try {
        if (chrome.tabs?.query && chrome.tabs?.update) {
          const tabs = await chrome.tabs.query({ currentWindow: true, url: `${tableUrl}*` });
          const existing = tabs.find((tab) => {
            try {
              return new URL(tab.url || "").searchParams.get("tableId") === String(tableId);
            } catch {
              return false;
            }
          });
          if (existing?.id !== undefined) {
            await chrome.tabs.update(existing.id, { active: true });
            return;
          }
        }
      } catch {}
      await chrome.tabs.create({
        url: targetUrl,
        active: true,
      });
    } catch {}
  };

  const refreshStandaloneOpenTableButton = (root = document.getElementById("root")) => {
    const button = root?.querySelector?.("[data-adam-map-collector-shell-open-table]");
    if (!button) return;
    const workflow = copy[language()].workflow;
    const tableReady = Boolean(currentOpenTableId());
    button.disabled = !tableReady;
    button.textContent = tableReady
      ? workflow.openTable
      : (language() === "vi" ? "Bảng dữ liệu đang cập nhật…" : "Data table is updating…");
    button.onclick = tableReady ? openDataTable : null;
  };

  const renderStandaloneCollectorShell = (root) => {
    if (!root) return;
    if (root.querySelector("[data-adam-map-collector-shell]")) {
      refreshStandaloneOpenTableButton(root);
      return;
    }
    const workflow = copy[language()].workflow;
    const logo = chrome.runtime?.getURL?.("public/logo-48.png") || "public/logo-48.png";
    root.dataset.adamMapStandalone = "true";
    root.innerHTML = `
      <main data-adam-map-collector-shell>
        <header data-adam-map-collector-shell-header>
          <div data-adam-map-collector-shell-brand>
            <img src="${logo}" alt="">
            <div>
              <span>${language() === "vi" ? "Trích xuất dữ liệu Google Maps cục bộ" : "Local Google Maps extraction"}</span>
            </div>
          </div>
          <button type="button" data-adam-map-collector-shell-open-table ${currentOpenTableId() ? "" : "disabled"}>${currentOpenTableId() ? workflow.openTable : (language() === "vi" ? "Bảng dữ liệu đang cập nhật…" : "Data table is updating…")}</button>
        </header>
        <section data-adam-map-collector-shell-body>
          <div class="p-3" data-adam-map-shell-source>
            <h2>Select URLs</h2>
          </div>
        </section>
      </main>
    `;
    refreshStandaloneOpenTableButton(root);
  };

  const startCollection = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    // A new search owns the runner lifecycle. Stop orphaned detail automation
    // from a previous search before replacing its checkpoint.
    try {
      await sendRuntimeMessage({ type: "STOP_AUTOMATION" }, 2500);
    } catch {}
    const keyword = form.querySelector("[name=keyword]")?.value.trim() || "";
    const province = form.querySelector("[name=region]")?.value.trim() || "";
    const wardSelect = form.querySelector('[name="ward"]');
    const explicitWardSelection = wardSelect?.dataset.explicitSelection === "true";
    const selectedWards = [
      ...(explicitWardSelection ? wardSelect?.selectedOptions || [] : []),
    ]
      .map((option) => option.value.trim())
      .filter(Boolean);
    const selectAllWards = !explicitWardSelection || selectedWards.includes("__ALL__");
    if (selectAllWards) selectedWards.length = 0;
    const region = selectedWards.length ? `${selectedWards[0]}, ${province}` : province;
    const market = form.querySelector("[name=market]")?.value || "Việt Nam";
    const includeImages =
      form.querySelector("[name=include_images]")?.checked === true;
    let includePublicEmails =
      form.querySelector("[name=include_public_emails]")?.checked === true;
    if (includePublicEmails && chrome.permissions?.request) {
      try {
        // Permission prompts can remain pending in a side panel. Never let
        // optional public-email access block the core Maps collection.
        const granted = await Promise.race([
          chrome.permissions.request({ origins: ["https://*/*", "http://*/*"] }),
          new Promise((resolve) => setTimeout(() => resolve(false), 2000)),
        ]);
        if (!granted) includePublicEmails = false;
      } catch {
        includePublicEmails = false;
      }
    }
    const splitCoverage =
      form.querySelector("[name=split_coverage]")?.checked === true;
    const speed = form.querySelector('[name="speed"]')?.value || "balanced";
    const status = form.querySelector("[data-adam-map-collector-status]");
    if (!keyword || !region) {
      if (status) status.textContent =
        language() === "vi"
          ? "Nhập cả từ khóa và khu vực trước khi chạy."
          : "Enter both a keyword and an area before running.";
      form.querySelector("[name=keyword]")?.focus();
      return;
    }
    const runId = `maps-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const startedAt = Date.now();
    // Every new search is a fresh run. Clear stale runtime state here instead
    // of requiring the user to open Giới thiệu and press Đặt lại first. Keep
    // saved data tables intact; only the active task/checkpoint/preview is
    // replaced. Signal the old runner before clearing its state so it exits
    // cleanly when a previous Maps tab is still alive.
    try {
      const previous = await storage.get({
        adamMapCollectionState: null,
        adamMapPendingSearch: null,
      });
      const previousRunId = previous.adamMapCollectionState?.runId || previous.adamMapPendingSearch?.runId;
      const activeStatuses = ["preparing", "scrolling", "queued", "detailing", "paused", "stopping"];
      if (previousRunId && activeStatuses.includes(previous.adamMapCollectionState?.status)) {
        await storage.set({ adamMapCancelRun: previousRunId });
        await new Promise((resolve) => setTimeout(resolve, 250));
      }
      await storage.set({
        adamMapPauseRun: null,
        adamMapCancelRun: null,
        adamMapActiveRunId: runId,
        adamMapPendingSearch: null,
        adamMapCollectionState: { status: "idle", message: "", collected: 0, runId: null, updatedAt: Date.now() },
        adamMapLatestResults: null,
        adamMapNativeDetailRun: null,
        adamMapLivePreview: null,
        adamMapLiveTable: null,
      });
    } catch {}
    // Clear in-memory runtime state before rendering the new run as well.
    // This prevents an old preview, completion dialog, or runner id from
    // leaking into the next search while storage listeners settle.
    collectionState = { status: "idle", message: "", collected: 0, runId: null };
    latestResults = null;
    latestLivePreview = null;
    latestLiveRows = [];
    liveTableRunId = null;
    liveTableId = null;
    latestDetailRows = [];
    nativeDetailRun = null;
    savedResultRunId = null;
    nativeStartedRunIds.clear();
    lastCompletionNoticeRunId = null;
    document.querySelector("[data-adam-map-completion-toast]")?.remove();
    let coverageQueue = [region];
    if ((splitCoverage || selectAllWards || selectedWards.length > 1) && market === "Việt Nam") {
      try {
        const catalogue = await window.__ADAM_MAP_ADMIN_DIVISIONS__;
        const normalize = (value) =>
          String(value || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .replace(/^(thanh pho|tinh)\s+/, "")
            .trim();
        const wanted = normalize(region);
        const province = (catalogue?.province || []).find(
          (item) => normalize(item.name) === wanted || normalize(item.name).includes(wanted),
        );
        const wards = (catalogue?.commune || [])
          .filter((item) => item.idProvince === province?.idProvince)
          .map((item) => item.name)
          .filter(Boolean);
        const wantedWards = selectedWards.length > 0 ? selectedWards : wards;
        if (wantedWards.length) {
          coverageQueue = wantedWards.map((ward) => `${ward}, ${province.name}`);
        }
      } catch {}
    }
    const query = [keyword, coverageQueue[0], market].filter(Boolean).join(", ");
    const searchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    const pending = {
      runId,
      keyword,
      region,
      market,
      includeImages,
      includePublicEmails,
      splitCoverage,
      coverageQueue,
      queueIndex: 0,
      queueTotal: coverageQueue.length,
      aggregateRows: [],
      speed,
      searchUrl,
      startedAt,
      createdAt: startedAt,
    };
    latestResults = null;
    latestDetailRows = [];
    nativeDetailRun = null;
    savedResultRunId = null;
    let mapsSlot = null;
    try {
      mapsSlot = await createCleanMapsSearchSlot();
      pending.collectorTabId = mapsSlot.id || null;
    } catch (error) {
      collectionState = {
        ...pending,
        status: "error",
        collected: 0,
        includeImages,
        includePublicEmails,
        message: error?.message || "Không thể chuẩn bị tab Google Maps sạch.",
      };
      renderCollectionResults(document.getElementById("root"));
      return;
    }
    let liveTableRecord = null;
    try {
      liveTableId = await createLivePreviewTable(pending, []);
      liveTableRunId = runId;
      liveTableRecord = {
        runId,
        tableDataId: liveTableId,
        updatedAt: Date.now(),
        rowCount: 0,
      };
    } catch {
      liveTableId = null;
      liveTableRunId = null;
    }
    await storage.set({
      adamMapActiveRunId: runId,
      adamMapPendingSearch: pending,
      adamMapLatestResults: null,
      adamMapNativeDetailRun: null,
      adamMapLivePreview: null,
      adamMapLiveTable: liveTableRecord,
    });
    collectionState = {
      ...pending,
      status: "preparing",
      collected: 0,
      includeImages,
      includePublicEmails,
      message: copy[language()].workflow.running,
    };
    renderCollectionResults(document.getElementById("root"));
    try {
      const tab = await chrome.tabs.update(mapsSlot.id, { url: searchUrl, active: true });
      mapsTabState = {
        found: true,
        url: tab?.url || searchUrl,
        tabId: tab?.id || mapsSlot.id || null,
      };
      focusMapUi();
    } catch (error) {
      collectionState = {
        ...collectionState,
        status: "error",
        message: error?.message || "Không thể mở Google Maps.",
      };
      renderCollectionResults(document.getElementById("root"));
    }
  };

  const compactUrlLabel = (value) => {
    if (!value) return "";
    try {
      return new URL(value).hostname.replace(/^www\./, "");
    } catch {
      return String(value);
    }
  };

  const displayRating = (row) => {
    const rating = row.rating || "";
    const count = row.rating_count || row.reviews_count || "";
    return rating ? `${rating}${count ? ` (${count})` : ""}` : "—";
  };

  const resultCell = (value, title = value) =>
    `<td title="${escapeHtml(title || value || "")}">${escapeHtml(value || "—")}</td>`;

  const renderCollectionResults = (root) => {
    if (!root) return;
    const hero = root.querySelector("[data-adam-map-workflow-hero]");
    const host = hero?.parentElement;
    if (!hero || !host) return;
    const workflow = copy[language()].workflow;
    const form = hero.querySelector("[data-adam-map-collector-form]");
    const statusNode = form?.querySelector("[data-adam-map-collector-status]");
    const elapsedNode = form?.querySelector("[data-adam-map-elapsed]");
    const submit = form?.querySelector("[data-adam-map-collector-submit]");
    const keywordInput = form?.querySelector("[data-adam-map-keyword]");
    const keywordField = form?.querySelector("[data-adam-map-keyword-field]");
    const keywordValue = String(keywordInput?.value || "").trim();
    const hasKeyword = keywordValue.length > 0;
    if (keywordField) keywordField.dataset.empty = hasKeyword ? "false" : "true";
    if (keywordInput) {
      keywordInput.setAttribute("aria-invalid", hasKeyword ? "false" : "true");
      if (!keywordInput.dataset.bound) {
        keywordInput.dataset.bound = "true";
        keywordInput.addEventListener("input", () => renderCollectionResults(document.getElementById("root")));
      }
    }
    const localizeRuntimeMessage = (message) => {
      if (!message || language() === "vi") return message || workflow.noResults;
      const text = String(message);
      const replacements = [
        [/Đã dừng theo yêu cầu\. Checkpoint đã được lưu\.?/i, "Paused by request. Checkpoint saved."],
        [/Đã tạm dừng và lưu checkpoint:/i, "Paused and saved checkpoint:"],
        [/Đã tạm dừng\. Có thể tiếp tục từ checkpoint\.?/i, "Paused. You can resume from the checkpoint."],
        [/Đã dừng hẳn\. Không còn mở tab hoặc nạp kết quả nền\.?/i, "Stopped. No background tabs or result loading will continue."],
        [/Đã dừng tác vụ\. Đã lưu/i, "Task stopped. Saved"],
        [/Đang chuẩn bị danh sách Google Maps/i, "Preparing the Google Maps list"],
        [/Đang cuộn Google Maps/i, "Scrolling Google Maps"],
        [/Đã thu thập/i, "Collected"],
        [/địa điểm/i, "places"],
        [/dòng/i, "rows"],
        [/Đã dừng do lỗi/i, "Stopped because of an error"],
      ];
      return replacements.reduce((value, [pattern, replacement]) => value.replace(pattern, replacement), text);
    };
    const rawStatusMessage = localizeRuntimeMessage(collectionState.message) || workflow.noResults;
    const progressNode = form?.querySelector("[data-adam-map-progress]");
    const progressBar = progressNode?.querySelector("[data-adam-map-progress-bar]");
    const progressLabel = progressNode?.querySelector("[data-adam-map-progress-label]");
    const queueTotal = Number(collectionState.queueTotal || 0);
    const queueDone = Math.min(Number(collectionState.queueIndex || 0), queueTotal);
    const detailTotal = Number(nativeDetailRun?.totalUrls || 0);
    const detailDone = Number(nativeDetailRun?.processedUrls || nativeDetailRun?.successfulUrls || 0);
    const startedAt = Number(collectionState.startedAt || collectionState.createdAt || 0);
    const elapsedSeconds = startedAt ? Math.floor(Math.max(0, Date.now() - startedAt) / 1000) : 0;
    const elapsedClock = [Math.floor(elapsedSeconds / 3600), Math.floor((elapsedSeconds % 3600) / 60), elapsedSeconds % 60]
      .map((value) => String(value).padStart(2, "0")).join(":");
    const timedStatuses = ["preparing", "scrolling", "queued", "detailing", "email_enriching", "paused", "stopping"];
    const statusMessage = timedStatuses.includes(collectionState.status)
      ? `⏱ ${elapsedClock} · ${rawStatusMessage}`
      : rawStatusMessage;
    if (elapsedNode) {
      const showElapsed = timedStatuses.includes(collectionState.status) || collectionState.status === "completed" || collectionState.status === "error";
      elapsedNode.hidden = !showElapsed;
      elapsedNode.textContent = showElapsed ? `⏱ ${elapsedClock}` : "";
    }
    if (statusNode && statusNode.textContent !== statusMessage) {
      statusNode.textContent = statusMessage;
    }
    let progressPercent = 0;
    let progressText = language() === "vi" ? "Chưa bắt đầu" : "Not started";
    let indeterminate = false;
    if (["preparing", "scrolling", "queued"].includes(collectionState.status)) {
      progressPercent = queueTotal ? Math.round((queueDone / queueTotal) * 85) : 8;
      progressText = queueTotal
        ? (language() === "vi" ? `⏱ ${elapsedClock} · Đang chạy khu vực ${Math.min(queueDone + 1, queueTotal)}/${queueTotal} · ${Number(collectionState.collected || 0).toLocaleString("vi-VN")} địa điểm` : `⏱ ${elapsedClock} · Area ${Math.min(queueDone + 1, queueTotal)}/${queueTotal} · ${Number(collectionState.collected || 0).toLocaleString("en-US")} places`)
        : rawStatusMessage;
      indeterminate = true;
    } else if (collectionState.status === "detailing") {
      progressPercent = detailTotal ? Math.round((detailDone / detailTotal) * 100) : 65;
      progressText = language() === "vi" ? `⏱ ${elapsedClock} · Đang đọc chi tiết ${detailDone}/${detailTotal || "…"} địa điểm` : `⏱ ${elapsedClock} · Reading details ${detailDone}/${detailTotal || "…"} places`;
      indeterminate = !detailTotal;
    } else if (collectionState.status === "email_enriching") {
      const emailDone = Number(collectionState.emailScanned || 0);
      const emailTotal = Number(collectionState.emailTotal || 0);
      progressPercent = emailTotal ? Math.round((emailDone / emailTotal) * 100) : 0;
      progressText = language() === "vi"
        ? `⏱ ${elapsedClock} · Đang tìm email công khai ${emailDone}/${emailTotal || "…"} website`
        : `⏱ ${elapsedClock} · Finding public emails ${emailDone}/${emailTotal || "…"} websites`;
      indeterminate = !emailTotal;
    } else if (collectionState.status === "paused") {
      progressText = language() === "vi" ? `⏱ ${elapsedClock} · Đã tạm dừng · checkpoint đã lưu` : `⏱ ${elapsedClock} · Paused · checkpoint saved`;
    } else if (collectionState.status === "stopping") {
      progressText = language() === "vi" ? `⏱ ${elapsedClock} · Đang dừng · đang lưu checkpoint…` : `⏱ ${elapsedClock} · Stopping · saving checkpoint…`;
      indeterminate = true;
    } else if (collectionState.status === "completed") {
      progressPercent = 100;
      progressText = language() === "vi" ? `⏱ ${elapsedClock} · Hoàn tất · ${Number(collectionState.collected || 0).toLocaleString("vi-VN")} địa điểm` : `⏱ ${elapsedClock} · Complete · ${Number(collectionState.collected || 0).toLocaleString("en-US")} places`;
    } else if (collectionState.status === "error") {
      progressText = language() === "vi" ? "Đã dừng do lỗi" : "Stopped because of an error";
    } else if (collectionState.status === "stopped") {
      progressText = language() === "vi" ? "Đã dừng hẳn · không còn tác vụ nền" : "Stopped · no background task is running";
    }
    if (progressNode) {
      progressNode.dataset.indeterminate = indeterminate ? "true" : "false";
      if (progressBar) progressBar.style.width = `${progressPercent}%`;
      if (progressLabel) progressLabel.textContent = progressText;
    }
    if (submit) {
    const running = ["preparing", "scrolling", "detailing", "email_enriching", "queued"].includes(
        collectionState.status,
      );
      submit.disabled = running || !hasKeyword;
      submit.title = !hasKeyword
        ? (language() === "vi" ? "Nhập từ khóa để bắt đầu" : "Enter a keyword to begin")
        : "";
      const submitText =
        collectionState.status === "detailing"
          ? workflow.detailing
          : running
            ? workflow.running
            : workflow.run;
      if (submit.textContent !== submitText) submit.textContent = submitText;
    }
    const pauseButton = form?.querySelector("[data-pause]");
    const stopButton = form?.querySelector("[data-stop]");
    const running = ["preparing", "scrolling", "detailing", "email_enriching", "queued"].includes(collectionState.status);
    if (pauseButton) {
      pauseButton.disabled = !running && collectionState.status !== "paused";
      const viControls = language() === "vi";
      pauseButton.textContent = collectionState.status === "paused"
        ? (viControls ? "Tiếp tục" : "Resume")
        : (viControls ? "Tạm dừng" : "Pause");
      pauseButton.onclick = async () => {
        if (collectionState.status === "paused") {
          await resumeSavedRun(null, collectionState);
        } else if (collectionState.runId) {
          await storage.set({ adamMapPauseRun: collectionState.runId });
          await setCollectionState({
            status: "paused",
            message: language() === "vi"
              ? "Đã tạm dừng. Có thể tiếp tục từ checkpoint."
              : "Paused. You can resume from the checkpoint.",
          });
        }
      };
    }
    if (stopButton) {
      stopButton.disabled = !running && collectionState.status !== "paused";
      stopButton.onclick = async () => {
        const requestedRunId = collectionState.runId;
        if (requestedRunId) {
          // Hard stop: cancel the Maps list loop, stop the native detail
          // runner, and remove the pending queue so no next ward can open.
          await storage.set({
            adamMapCancelRun: requestedRunId,
            adamMapPauseRun: null,
            adamMapPendingSearch: null,
          });
        }
        try { await sendRuntimeMessage({ type: "STOP_AUTOMATION" }, 2500); } catch {}
        await setCollectionState({
          status: "stopped",
          message: language() === "vi"
            ? "Đã dừng hẳn. Không còn mở tab hoặc nạp kết quả nền."
            : "Stopped. No background tabs or result loading will continue.",
        });
      };
    }
    const resetButton = form?.querySelector("[data-adam-map-reset]");
    if (resetButton) {
      const recoverable = ["paused", "error", "stopped"].includes(collectionState.status)
        || nativeDetailRun?.status === "paused";
      resetButton.hidden = !recoverable;
      resetButton.title = language() === "vi" ? "Xóa tiến trình đã lưu" : "Clear saved run";
      resetButton.textContent = language() === "vi" ? "Xóa tiến trình đã lưu" : "Clear saved run";
      resetButton.onclick = resetAdamMap;
    }
    let panel = host.querySelector(":scope > [data-adam-map-collector-results]");
    if (!panel) {
      panel = document.createElement("section");
      panel.dataset.adamMapCollectorResults = "true";
      panel.dataset.adamMapI18nIgnore = "true";
      host.insertBefore(panel, hero.nextSibling);
    }
    const nativePreviewAvailable =
      latestDetailRows.length > 0 &&
      ["detailing", "completed", "fallback"].includes(nativeDetailRun?.status);
    const livePreviewAvailable =
      !nativePreviewAvailable &&
      latestLiveRows.length > 0 &&
      latestLivePreview?.runId === collectionState.runId;
    const rows = nativePreviewAvailable
      ? latestDetailRows
      : livePreviewAvailable
        ? latestLiveRows
        : latestResults?.rows || [];
    const rowCount = nativePreviewAvailable
      ? nativeDetailRun?.totalItems ||
        nativeDetailRun?.successfulUrls ||
        latestResults?.rows?.length ||
        latestDetailRows.length
      : livePreviewAvailable
        ? latestLivePreview.total || collectionState.collected || latestLiveRows.length
      : latestResults?.rows?.length || collectionState.collected || 0;
    const previewSource = nativePreviewAvailable
      ? nativeDetailRun?.status === "detailing"
        ? language() === "vi"
          ? "Đang cập nhật các dòng chi tiết mới nhất từ runner gốc."
          : "Updating the newest detailed rows from the original runner."
        : nativeDetailRun?.status === "completed"
        ? language() === "vi"
          ? "Preview đang dùng dữ liệu chi tiết từ runner gốc."
          : "Preview is using detailed rows from the original runner."
        : language() === "vi"
          ? "Preview đang dùng dữ liệu fallback từ danh sách Google Maps."
          : "Preview is using fallback rows from the Google Maps list."
      : livePreviewAvailable
        ? language() === "vi"
          ? "Đang hiển thị các địa điểm mới nhất vừa thấy trên Google Maps."
          : "Showing the newest places just seen on Google Maps."
      : "";
    refreshStandaloneOpenTableButton(document.getElementById("root"));
    const renderKey = `${language()}:${collectionState.status}:${collectionState.runId}:${rowCount}:${rows.length}:${savedResultRunId || ""}:${nativeDetailRun?.status || ""}:${nativeDetailRun?.processedUrls || 0}:${nativeDetailRun?.tableDataId || ""}:${liveTableId || ""}:${latestDetailRows[0]?.url || ""}:${latestLivePreview?.updatedAt || ""}`;
    if (panel.dataset.renderKey === renderKey) return;
    panel.dataset.renderKey = renderKey;
    const tableReady = Boolean(currentOpenTableId());
    const openTableLabel = tableReady
      ? workflow.openTable
      : (language() === "vi" ? "Bảng dữ liệu đang cập nhật…" : "Data table is updating…");
    panel.innerHTML = `
      <div data-adam-map-results-head>
        <strong>${workflow.resultTitle}</strong>
        <span>${rowCount} ${language() === "vi" ? "địa điểm" : "places"}</span>
      </div>
      ${rows.length ? `
        <div data-adam-map-results-table-wrap>
          <table data-adam-map-results-table>
            <thead><tr><th>#</th><th>${language() === "vi" ? "Tên" : "Name"}</th><th>${language() === "vi" ? "Địa chỉ" : "Address"}</th><th>${language() === "vi" ? "Điện thoại" : "Phone"}</th><th>Email</th><th>Website</th><th>${language() === "vi" ? "Giờ" : "Hours"}</th><th>${language() === "vi" ? "Tọa độ" : "Coordinates"}</th><th>${language() === "vi" ? "Đánh giá" : "Rating"}</th></tr></thead>
            <tbody>${rows.slice(0, 8).map((row, index) => {
              const website = row.website || "";
              const hours = row.hours || row.business_status || row.open_status || "";
              const coordinates = row.coordinates || "";
              return `<tr><td>${escapeHtml(row._displayIndex || index + 1)}</td>${resultCell(row.place_name)}${resultCell(row.address)}${resultCell(row.phone)}${resultCell(row.email)}${resultCell(compactUrlLabel(website), website)}${resultCell(hours)}${resultCell(coordinates)}${resultCell(displayRating(row))}</tr>`;
            }).join("")}</tbody>
          </table>
        </div>
        <div data-adam-map-results-note>${previewSource ? `${previewSource} ` : ""}${workflow.saveHint} ${rowCount > 8 ? `(${rowCount - 8} ${language() === "vi" ? "dòng khác" : "more rows"})` : ""}</div>
        <button type="button" data-adam-map-results-open ${tableReady ? "" : "disabled"}>${openTableLabel}</button>
      ` : `<div data-adam-map-results-note>${workflow.noResults}</div>`}
    `;
    panel.querySelector("[data-adam-map-results-open]")?.addEventListener("click", openDataTable);
  };

  const renderMapWorkflowHero = (root) => {
    const workflow = copy[language()].workflow;
    const headings = root.querySelectorAll("h1, h2, h3");
    let sourceHeading = Array.from(headings).find((element) => {
      const text = normalize(element.textContent);
      return [
        "select urls",
        normalize(copy.vi.workflow.sourceTitle),
        normalize(copy.en.workflow.sourceTitle),
      ].includes(text);
    });
    if (!sourceHeading) {
      renderStandaloneCollectorShell(root);
      sourceHeading = Array.from(root.querySelectorAll("h1, h2, h3")).find(
        (element) => normalize(element.textContent) === "select urls",
      );
    }
    if (!sourceHeading) return;

    if (sourceHeading.textContent !== workflow.sourceTitle) {
      sourceHeading.textContent = workflow.sourceTitle;
    }
    const host = sourceHeading.closest("div.p-3") || sourceHeading.parentElement;
    if (!host) return;

    let hero = host.querySelector(":scope > [data-adam-map-workflow-hero]");
    if (!hero) {
      hero = document.createElement("section");
      hero.dataset.adamMapWorkflowHero = "true";
      hero.dataset.adamMapI18nIgnore = "true";
      host.insertBefore(hero, host.children[1] || null);
    }

    const renderKey = `${language()}:${mapsTabState.found}`;
    if (hero.dataset.renderKey === renderKey) return;
    hero.dataset.renderKey = renderKey;
    hero.innerHTML = `
      <div data-adam-map-workflow-map aria-hidden="true">
        <b data-adam-map-map-label="city">HÀ NỘI</b>
        <b data-adam-map-map-label="route">ĐƯỜNG CHÍNH</b>
        <span>GOOGLE MAPS → ADAM MAP</span>
      </div>
      <div data-adam-map-workflow-content>
        <div data-adam-map-workflow-eyebrow>${workflow.eyebrow}</div>
        <h3>${workflow.currentTitle}</h3>
        <p>${workflow.currentBody}</p>
        <div data-adam-map-workflow-status data-found="${mapsTabState.found}">
          ${mapsTabState.found ? workflow.detected : workflow.waiting}
        </div>
        <div data-adam-map-workflow-steps>
          ${workflow.steps
            .map((step, index) => `<span>${index + 1}. ${step}</span>`)
            .join("")}
        </div>
        <button type="button" data-adam-map-workflow-open>${workflow.open}</button>
        <form data-adam-map-collector-form>
          <div data-adam-map-collector-field data-adam-map-keyword-field data-empty="true">
            <label>${workflow.keywordLabel}</label>
            <input name="keyword" data-adam-map-keyword required placeholder="${workflow.keywordPlaceholder}" autocomplete="off">
          </div>
          <div data-adam-map-collector-field>
            <label>${workflow.marketLabel}</label>
            <select name="market" required aria-label="${workflow.marketLabel}">
              ${marketOptions.map(renderOption).join("")}
            </select>
          </div>
          <div data-adam-map-collector-field>
            <label>${workflow.regionLabel}</label>
            <select name="region" required aria-label="${workflow.regionLabel}">
              ${vietnamRegionOptions.map(renderOption).join("")}
            </select>
          </div>
          <div data-adam-map-collector-field>
            <label>${workflow.wardLabel}</label>
            <select name="ward" multiple size="4" aria-label="${workflow.wardLabel}">
              <option value="__ALL__" selected>${language() === "vi" ? "Tất cả phường/xã" : "All wards/communes"}</option>
            </select>
          </div>
          <label data-adam-map-collector-check>
            <input type="checkbox" name="include_images">
            <div>
              ${workflow.includeImagesLabel}
              <span>${workflow.includeImagesHint}</span>
            </div>
          </label>
          <label data-adam-map-collector-check>
            <input type="checkbox" name="include_public_emails">
            <div>
              ${workflow.includeEmailsLabel}
              <span>${workflow.includeEmailsHint}</span>
            </div>
          </label>
          <label data-adam-map-collector-check>
            <input type="checkbox" name="split_coverage" checked>
            <div>
              ${workflow.coverageLabel}
              <span>${workflow.coverageHint}</span>
            </div>
          </label>
          <div data-adam-map-collector-field>
            <label>${workflow.speedLabel}</label>
            <select name="speed" aria-label="${workflow.speedLabel}">
              <option value="safe">${workflow.speedSafe}</option>
              <option value="balanced">${workflow.speedBalanced}</option>
              <option value="fast" selected>${workflow.speedFast}</option>
            </select>
          </div>
          <button type="submit" data-adam-map-collector-submit>${workflow.run}</button>
          <div data-adam-map-run-controls>
            <button type="button" data-pause disabled>${language() === "vi" ? "Tạm dừng" : "Pause"}</button>
            <button type="button" data-stop disabled>${language() === "vi" ? "Dừng hẳn" : "Stop"}</button>
            <button type="button" data-adam-map-reset hidden>${language() === "vi" ? "Xóa tiến trình đã lưu" : "Clear saved run"}</button>
          </div>
          <div data-adam-map-elapsed hidden aria-live="polite"></div>
          <div data-adam-map-collector-status>${collectionState.message || workflow.noResults}</div>
          <div data-adam-map-progress data-indeterminate="false" aria-live="polite">
            <div data-adam-map-progress-track><div data-adam-map-progress-bar></div></div>
            <div data-adam-map-progress-label>${language() === "vi" ? "Chưa bắt đầu" : "Not started"}</div>
          </div>
        </form>
      </div>
    `;
    hero
      .querySelector("[data-adam-map-workflow-open]")
      .addEventListener("click", openMapsTab);
    hero
      .querySelector("[data-adam-map-collector-form]")
      .addEventListener("submit", startCollection);
    bindAdministrativePicker(hero.querySelector("[data-adam-map-collector-form]"));
    loadCurrentAdministrativeOptions();
    renderCollectionResults(root);
  };

  const focusMapUi = () => {
    const root = document.getElementById("root");
    if (!root) return;

    const strings =
      language() === "vi"
        ? {
            title: "GOOGLE MAPS EXTRACTOR",
            description:
              "Thu thập tên, địa chỉ, điện thoại, website, đánh giá, giờ mở cửa và toạ độ",
          }
        : {
            title: "GOOGLE MAPS EXTRACTOR",
            description:
              "Collect names, addresses, phones, websites, ratings, hours, and coordinates",
          };
    const workflow = copy[language()].workflow;

    replaceExactText(root, "PAGE EXTRACTOR", strings.title);
    replaceExactText(root, "TRÍCH XUẤT TRANG", strings.title);
    replaceExactText(
      root,
      "Thu thập tên, địa chỉ, điện thoại, website, đánh giá, giờ mở cửa và toạ độ",
      strings.description,
    );
    replaceExactText(
      root,
      "Collect names, addresses, phones, websites, ratings, hours, and coordinates",
      strings.description,
    );
    replaceExactText(
      root,
      "Bulk-extract data from a collection of similar pages",
      strings.description,
    );
    replaceExactText(
      root,
      "Trích xuất hàng loạt từ nhiều trang có cấu trúc giống nhau",
      strings.description,
    );
    for (const previous of [copy.vi.workflow, copy.en.workflow]) {
      replaceExactText(root, previous.sourceTitle, workflow.sourceTitle);
      replaceExactText(
        root,
        previous.sourceDescription,
        workflow.sourceDescription,
      );
      replaceExactText(root, previous.importTitle, workflow.importTitle);
      replaceExactText(
        root,
        previous.importDescription,
        workflow.importDescription,
      );
      replaceExactText(root, previous.savedTitle, workflow.savedTitle);
      replaceExactText(
        root,
        previous.savedDescription,
        workflow.savedDescription,
      );
      replaceExactText(root, previous.fieldsTitle, workflow.fieldsTitle);
      replaceExactText(root, previous.addFields, workflow.addFields);
      replaceExactText(root, previous.selectHint, workflow.selectHint);
    }
    replaceExactText(root, "Select URLs", workflow.sourceTitle);
    replaceExactText(
      root,
      "Choose how to provide URLs for bulk extraction",
      workflow.sourceDescription,
    );
    replaceExactText(root, "Upload CSV", workflow.importTitle);
    replaceExactText(
      root,
      "Bulk import from file",
      workflow.importDescription,
    );
    replaceExactText(root, "Data Source", workflow.savedTitle);
    replaceExactText(root, "From local database", workflow.savedDescription);
    replaceExactText(root, "Select What To Extract", workflow.fieldsTitle);
    replaceExactText(root, "Action", workflow.addFields);
    replaceExactText(root, "Click to Select Elements", workflow.selectHint);

    renderMapWorkflowHero(root);
    renderCollectionResults(root);

    const sourceHost = root
      .querySelector("[data-adam-map-workflow-hero]")
      ?.parentElement;
    if (sourceHost) {
      const sourceOptions = [
        copy.vi.workflow.importTitle,
        copy.en.workflow.importTitle,
        copy.vi.workflow.savedTitle,
        copy.en.workflow.savedTitle,
        "Upload CSV",
        "Data Source",
        "Sitemap Explorer",
        "Khám phá sơ đồ trang",
      ].map(normalize);
      for (const button of sourceHost.querySelectorAll("button")) {
        if (button.closest("[data-adam-map-workflow-hero]")) continue;
        if (sourceOptions.some((phrase) => normalize(button.textContent).includes(phrase))) {
          hideTool(button);
        }
      }
      for (const paragraph of sourceHost.querySelectorAll("p")) {
        if (normalize(paragraph.textContent) === normalize(workflow.sourceDescription)) {
          hideTool(paragraph);
        }
      }
    }
    const fieldsHeading = Array.from(root.querySelectorAll("h1, h2, h3")).find((element) =>
      [normalize(copy.vi.workflow.fieldsTitle), normalize(copy.en.workflow.fieldsTitle)].includes(
        normalize(element.textContent),
      ),
    );
    if (fieldsHeading) {
      hideTool(fieldsHeading.closest("div.p-3") || fieldsHeading.parentElement);
    }

    const directEntry = root.querySelector("#pagesExtractionButton");
    if (
      directEntry &&
      !root.querySelector("[data-adam-map-workflow-hero]") &&
      Date.now() - directEntryClickAt > 900 &&
      normalize(directEntry.textContent).includes("google maps extractor")
    ) {
      directEntryClickAt = Date.now();
      setTimeout(() => directEntry.click(), 80);
      setTimeout(() => {
        const latestRoot = document.getElementById("root");
        if (latestRoot && !latestRoot.querySelector("[data-adam-map-workflow-hero]")) {
          renderStandaloneCollectorShell(latestRoot);
          renderMapWorkflowHero(latestRoot);
          renderCollectionResults(latestRoot);
        }
      }, 700);
    }
    if (root.querySelector("[data-adam-map-workflow-hero]")) {
      if (directEntry) hideTool(directEntry);
      for (const element of root.querySelectorAll("button, a, [role='button']")) {
        if (
          element.closest(
            "[data-adam-map-workflow-hero], [data-adam-map-collector-results], [data-adam-map-guide-dialog], [data-adam-map-tutorial]",
          )
        ) {
          continue;
        }
        const text = normalize(element.textContent);
        if (
          text.includes("extract: google maps") ||
          text.includes("trích xuất: google maps")
        ) {
          hideTool(clickableContainer(element));
        }
      }
    }

    const hiddenSectionPhrases = [
      "configuration",
      "cấu hình",
      "faster extraction",
      "extract data 5x faster",
      "recipes",
      "recipe",
      "công thức",
      "chưa có công thức",
      "import a recipe",
      "what's new",
      "có gì mới",
      "latest updates",
      "connect with claude",
      "page extractor 2.0",
      "redesigned progress",
      "image extractor",
    ];
    for (const element of root.querySelectorAll("h1, h2, h3, h4, p, button, a")) {
      if (
        element.closest(
          "[data-adam-map-workflow-hero], [data-adam-map-collector-results], [data-adam-map-collector-shell], [data-adam-map-guide-dialog], [data-adam-map-tutorial]",
        )
      ) {
        continue;
      }
      const text = normalize(
        element.getAttribute("aria-label") ||
          element.getAttribute("title") ||
          element.textContent,
      );
      if (hiddenSectionPhrases.some((phrase) => text.includes(phrase))) {
        hideTool(sectionContainer(element));
      }
    }

    for (const element of root.querySelectorAll("button, a, [role='button']")) {
      if (
        element.closest(
          "[data-adam-map-guide-dialog], [data-adam-map-tutorial], [data-adam-map-language-switch]",
        )
      ) {
        continue;
      }
      const text = normalize(
        element.getAttribute("aria-label") ||
          element.getAttribute("title") ||
          element.textContent,
      );
      if (
        hiddenTools.some(
          (phrase) =>
            text === phrase ||
            text.startsWith(`${phrase} `) ||
            (phrase === "list extractor" &&
              text.includes("extract data from lists, tables")),
        )
      ) {
        hideTool(element);
      }
    }

    for (const element of root.querySelectorAll("h1, h2, h3, p, span")) {
      const text = normalize(element.textContent);
      if (
        hiddenTools.some(
          (phrase) => text === phrase || text.startsWith(`${phrase} `),
        )
      ) {
        hideTool(clickableContainer(element));
      }
    }

    for (const quickButton of root.querySelectorAll(
      'button[class*="FFE100"], button[class*="yellow-400"]',
    )) {
      const text = normalize(
        quickButton.getAttribute("aria-label") ||
          quickButton.getAttribute("title") ||
          quickButton.textContent,
      );
      if (!text || hiddenTools.some((phrase) => text.includes(phrase))) {
        hideTool(quickButton);
      }
    }
  };

  const openMapsTab = async () => {
    try {
      const tabs = await chrome.tabs.query({
        url: [
          "https://www.google.com/maps/*",
          "https://maps.google.com/*",
        ],
      });
      if (tabs.length && tabs[0].id !== undefined) {
        await chrome.tabs.update(tabs[0].id, { active: true });
        mapsTabState = {
          found: true,
          url: tabs[0].url || MAPS_URL,
          tabId: tabs[0].id,
        };
      } else {
        const tab = await chrome.tabs.create({ url: MAPS_URL, active: true });
        mapsTabState = {
          found: true,
          url: tab?.url || MAPS_URL,
          tabId: tab?.id || null,
        };
      }
    } catch {
      // The standalone test harness has no chrome.tabs API.
    }
    focusMapUi();
  };

  const start = async () => {
    document.body.dataset.adamMapModeActive = "true";
    updateStaticCopy();
    document.querySelectorAll("[data-adam-map-mode-badge], [data-adam-map-local-badge]").forEach((element) => element.remove());
    document.body.append(topDock, supportDock);
    topDock.append(
      ...[
        document.querySelector("[data-adam-map-language-switch]"),
        document.querySelector("[data-adam-map-guide-button]"),
        tutorialButton,
        aboutButton,
      ].filter(Boolean),
    );
    try {
      chrome.runtime.onMessage.addListener((message) => {
        handleNativeAutomationMessage(message).catch(() => null);
        return false;
      });
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area !== "local") return;
        if (changes.adamMapCollectionState?.newValue) {
          const nextState = changes.adamMapCollectionState.newValue;
          const previousState = collectionState;
          collectionState = nextState;
          if (
            nextState.status === "completed" &&
            nextState.detailComplete === true &&
            previousState.status !== "completed"
          ) {
            showCompletionNotice(nextState);
          }
        }
        if (changes.adamMapNativeDetailRun?.newValue === null) {
          nativeDetailRun = null;
          latestDetailRows = [];
        } else if (changes.adamMapNativeDetailRun?.newValue) {
          nativeDetailRun = changes.adamMapNativeDetailRun.newValue;
        }
        if (changes.adamMapLivePreview?.newValue === null) {
          latestLivePreview = null;
          latestLiveRows = [];
        } else if (changes.adamMapLivePreview?.newValue) {
          latestLivePreview = changes.adamMapLivePreview.newValue;
          latestLiveRows = latestLivePreview.rows || [];
          scheduleLiveTableFromPreview(latestLivePreview);
        }
        if (changes.adamMapLiveTable?.newValue === null) {
          if (!latestLivePreview && !nativeDetailRun?.tableDataId) {
            liveTableRunId = null;
            liveTableId = null;
          }
        } else if (changes.adamMapLiveTable?.newValue?.tableDataId) {
          liveTableRunId = changes.adamMapLiveTable.newValue.runId || null;
          liveTableId = changes.adamMapLiveTable.newValue.tableDataId;
        }
        if (changes.adamMapLatestResults?.newValue === null) {
          latestResults = null;
          latestDetailRows = [];
        } else if (changes.adamMapLatestResults?.newValue) {
          latestResults = changes.adamMapLatestResults.newValue;
          ensureDetailedTable(latestResults)
            .catch(() => null)
            .finally(() => renderCollectionResults(document.getElementById("root")));
        }
        focusMapUi();
      });
    } catch {}
    // Always provide a local collector shell, even if the bundled legacy UI has not mounted yet.
    // This prevents a blank side panel when React/legacy rendering is delayed or unavailable.
    renderStandaloneCollectorShell(document.getElementById("root"));
    focusMapUi();
    const uiObserver = new MutationObserver(() => {
      focusMapUi();
      if (document.querySelector("[data-adam-map-workflow-hero]")) {
        uiObserver.disconnect();
      }
    });
    uiObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    const settings = await storage.get({
      [TUTORIAL_ENABLED_KEY]: true,
      [TUTORIAL_COMPLETED_KEY]: false,
    });
    tutorialEnabled = settings[TUTORIAL_ENABLED_KEY] !== false;
    if (tutorialEnabled && !settings[TUTORIAL_COMPLETED_KEY]) {
      setTimeout(() => openTutorial(0), 700);
    }
    const persisted = await storage.get({
      adamMapPendingSearch: null,
      adamMapCollectionState: null,
      adamMapLatestResults: null,
      adamMapNativeDetailRun: null,
      adamMapSavedTableId: null,
      adamMapLivePreview: null,
      adamMapLiveTable: null,
    });
    if (persisted.adamMapCollectionState) {
      collectionState = persisted.adamMapCollectionState;
    }
    if (persisted.adamMapNativeDetailRun) {
      nativeDetailRun = persisted.adamMapNativeDetailRun;
    }
    if (
      !nativeDetailRun?.tableDataId &&
      persisted.adamMapSavedTableId &&
      persisted.adamMapCollectionState?.status === "completed"
    ) {
      nativeDetailRun = {
        runId: persisted.adamMapCollectionState.runId,
        status: "completed",
        tableDataId: persisted.adamMapSavedTableId,
        updatedAt: Date.now(),
      };
    }
    if (persisted.adamMapLivePreview) {
      latestLivePreview = persisted.adamMapLivePreview;
      latestLiveRows = latestLivePreview.rows || [];
    }
    if (persisted.adamMapLiveTable?.tableDataId) {
      liveTableRunId = persisted.adamMapLiveTable.runId || null;
      liveTableId = persisted.adamMapLiveTable.tableDataId;
    }
    if (persisted.adamMapLivePreview) {
      scheduleLiveTableFromPreview(persisted.adamMapLivePreview);
    }
    if (persisted.adamMapLatestResults) {
      latestResults = persisted.adamMapLatestResults;
      const activeStatuses = ["preparing", "scrolling", "queued", "detailing", "paused", "stopping"];
      const hasUnfinishedRun = activeStatuses.includes(persisted.adamMapCollectionState?.status);
      if (!hasUnfinishedRun) ensureDetailedTable(latestResults).catch(() => null);
      else setTimeout(() => showRecoveryDialog(persisted.adamMapPendingSearch, persisted.adamMapCollectionState), 250);
    } else if (["preparing", "scrolling", "queued", "detailing"].includes(persisted.adamMapCollectionState?.status)) {
      setTimeout(() => showRecoveryDialog(persisted.adamMapPendingSearch, persisted.adamMapCollectionState), 250);
    }
    renderCollectionResults(document.getElementById("root"));
    await openMapsTab();
  };

  window.__ADAM_MAP_MODE__ = Object.freeze({
    mapsOnly: true,
    mapsUrl: MAPS_URL,
    openTutorial,
    openMapsTab,
  });

  let startupStarted = false;
  const startSafely = () => {
    if (startupStarted) return;
    startupStarted = true;
    return start().catch((error) => {
      console.error("Adam Map startup failed", error);
      const root = document.getElementById("root");
      renderStandaloneCollectorShell(root);
      focusMapUi();
    });
  };
  // Keep the elapsed collection timer live even when no new runner event arrives.
  // This is deliberately lightweight: it only re-renders the progress/status area
  // while a collection is active, so it does not add work to the Maps runner.
  window.setInterval(() => {
    const activeStatuses = ["preparing", "scrolling", "queued", "detailing", "email_enriching", "stopping"];
    if (activeStatuses.includes(collectionState.status)) {
      const root = document.getElementById("root");
      if (root) renderCollectionResults(root);
    }
  }, 1000);
  // Let the deferred legacy bundle mount first; starting earlier would let React clear our shell.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startSafely, { once: true });
  } else {
    startSafely();
  }
  // Safety net for a delayed bundle without racing its normal mount.
  window.setTimeout(() => {
    if (!startupStarted) startSafely();
  }, 1800);
})();
