(() => {
  "use strict";
  // Local copy of the two-level administrative catalogue effective 01/07/2025.
  const assetUrl =
    chrome?.runtime?.getURL?.("admin-divisions-2025.json") ||
    "admin-divisions-2025.json";
  window.__ADAM_MAP_ADMIN_DIVISIONS__ = fetch(assetUrl).then((response) => {
    if (!response.ok) throw new Error("Không tải được danh mục hành chính.");
    return response.json();
  });
})();
