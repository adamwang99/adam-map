(() => {
  "use strict";

  if (window.top !== window) return;

  const LOGIN_URL =
    "https://accounts.google.com/ServiceLogin?continue=https%3A%2F%2Fwww.google.com%2Fmaps";
  const DISMISSED_KEY = "adamMapLoginPromptDismissed";
  const HOST_ID = "adam-map-login-assistant";
  let promptHost = null;
  let language = "vi";

  const copy = {
    vi: {
      eyebrow: "ADAM MAP • CHUẨN BỊ",
      title: "Google Maps chưa đăng nhập",
      body:
        "Đăng nhập giúp tải danh sách địa điểm ổn định và đầy đủ hơn. Bạn sẽ đăng nhập trực tiếp trên trang Google chính thức.",
      privacy: "Adam Map không đọc hoặc lưu mật khẩu Google.",
      signIn: "Đăng nhập Google",
      later: "Để sau",
      close: "Đóng thông báo",
    },
    en: {
      eyebrow: "ADAM MAP • PREPARE",
      title: "Google Maps is not signed in",
      body:
        "Signing in usually makes place lists load more consistently. You will sign in directly on Google's official page.",
      privacy: "Adam Map never reads or stores your Google password.",
      signIn: "Sign in with Google",
      later: "Not now",
      close: "Close notice",
    },
  };

  const storageGet = async (defaults, area = "local") => {
    try {
      return await chrome.storage[area].get(defaults);
    } catch {
      return defaults;
    }
  };

  const storageSet = async (values, area = "session") => {
    try {
      await chrome.storage[area].set(values);
    } catch {}
  };

  const hasAccountControl = () =>
    Boolean(
      document.querySelector(
        '[aria-label*="Google Account"], [aria-label*="Tài khoản Google"], a[href*="SignOutOptions"], a[href*="/ManageAccount"]',
      ),
    );

  const hasSignInControl = () => {
    if (
      document.querySelector(
        'a[href*="accounts.google.com/ServiceLogin"], a[href*="accounts.google.com/signin"]',
      )
    ) {
      return true;
    }
    return [...document.querySelectorAll("a, button")].some((element) => {
      const text = String(
        element.getAttribute("aria-label") || element.textContent || "",
      )
        .replace(/\s+/g, " ")
        .trim()
        .toLowerCase();
      return text === "sign in" || text === "đăng nhập";
    });
  };

  const removePrompt = () => {
    promptHost?.remove();
    promptHost = null;
  };

  const showPrompt = () => {
    if (promptHost || document.getElementById(HOST_ID)) return;
    const strings = copy[language];
    promptHost = document.createElement("div");
    promptHost.id = HOST_ID;
    const shadow = promptHost.attachShadow({ mode: "open" });
    shadow.innerHTML = `
      <style>
        :host {
          position: fixed;
          top: 74px;
          right: 18px;
          z-index: 2147483647;
          width: min(360px, calc(100vw - 36px));
          color: #e5eefc;
          font-family: ui-sans-serif, system-ui, sans-serif;
        }
        article {
          position: relative;
          box-sizing: border-box;
          padding: 16px;
          border: 1px solid rgba(56, 189, 248, .5);
          border-radius: 16px;
          background:
            radial-gradient(circle at 90% 0%, rgba(14, 165, 233, .18), transparent 34%),
            rgba(7, 17, 38, .98);
          box-shadow: 0 18px 60px rgba(0, 0, 0, .42);
        }
        [data-eyebrow] {
          color: #38bdf8;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: .11em;
        }
        h2 {
          margin: 5px 28px 7px 0;
          color: #f8fafc;
          font-size: 18px;
          line-height: 1.25;
        }
        p {
          margin: 0;
          color: #cbd5e1;
          font-size: 12px;
          line-height: 1.5;
        }
        [data-privacy] {
          margin-top: 9px;
          color: #a5f3fc;
          font-size: 11px;
          font-weight: 700;
        }
        [data-actions] {
          display: flex;
          justify-content: flex-end;
          gap: 7px;
          margin-top: 13px;
        }
        a, button {
          min-height: 34px;
          box-sizing: border-box;
          padding: 9px 12px;
          border: 1px solid rgba(71, 85, 105, .75);
          border-radius: 9px;
          color: #dbeafe;
          background: rgba(15, 23, 42, .8);
          cursor: pointer;
          font: 800 11px/1 ui-sans-serif, system-ui, sans-serif;
          text-decoration: none;
        }
        a {
          border: 0;
          color: #06283b;
          background: linear-gradient(135deg, #22d3ee, #60a5fa);
        }
        [data-close] {
          position: absolute;
          top: 10px;
          right: 10px;
          width: 30px;
          min-height: 30px;
          padding: 0;
          font-size: 16px;
        }
        a:focus-visible, button:focus-visible {
          outline: 2px solid #facc15;
          outline-offset: 2px;
        }
      </style>
      <article role="dialog" aria-labelledby="adam-map-login-title">
        <button type="button" data-close aria-label="${strings.close}">×</button>
        <div data-eyebrow>${strings.eyebrow}</div>
        <h2 id="adam-map-login-title">${strings.title}</h2>
        <p>${strings.body}</p>
        <div data-privacy>${strings.privacy}</div>
        <div data-actions>
          <button type="button" data-later>${strings.later}</button>
          <a href="${LOGIN_URL}" target="_blank" rel="noopener noreferrer">${strings.signIn}</a>
        </div>
      </article>
    `;
    const dismiss = async () => {
      await storageSet({ [DISMISSED_KEY]: true });
      removePrompt();
    };
    shadow.querySelector("[data-close]").addEventListener("click", dismiss);
    shadow.querySelector("[data-later]").addEventListener("click", dismiss);
    document.documentElement.appendChild(promptHost);
  };

  const checkLogin = async () => {
    if (hasAccountControl()) {
      removePrompt();
      return;
    }
    const dismissed = await storageGet({ [DISMISSED_KEY]: false }, "session");
    if (!dismissed[DISMISSED_KEY] && hasSignInControl()) showPrompt();
  };

  const COLLECTION_STATE_KEY = "adamMapCollectionState";
  const COLLECTION_RESULT_KEY = "adamMapLatestResults";
  const COLLECTION_LIVE_PREVIEW_KEY = "adamMapLivePreview";
  let activeCollection = null;
  const interruptedRuns = new Set();

  // React to the side-panel controls immediately, even while Maps is in a
  // throttled network wait. The next checkpoint boundary then persists the
  // exact rows already collected.
  try {
    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName !== "local") return;
      const pauseRun = changes.adamMapPauseRun?.newValue;
      const cancelRun = changes.adamMapCancelRun?.newValue;
      if (pauseRun) interruptedRuns.add(pauseRun);
      if (cancelRun) interruptedRuns.add(cancelRun);
    });
  } catch {}

  const wait = (milliseconds, runId = null) =>
    new Promise((resolve) => {
      const started = Date.now();
      const tick = () => {
        if (runId && interruptedRuns.has(runId)) return resolve();
        const remaining = milliseconds - (Date.now() - started);
        if (remaining <= 0) return resolve();
        setTimeout(tick, Math.min(remaining, 120));
      };
      tick();
    });

  const cleanText = (value) =>
    String(value || "")
      .replace(/\u00a0/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  const cleanLines = (value) =>
    String(value || "")
      .split(/\n+/)
      .map(cleanText)
      .filter(Boolean);

  // Only accept phone-shaped values. The previous broad numeric regex also
  // captured Google Maps price ranges such as “1-100.000” as phone numbers.
  const phonePattern = /(?:\+?84[\s().-]?|0)(?:\d[\s().-]?){8,10}\b|(?:1800|1900)[\s().-]?(?:\d[\s().-]?){4,8}\b/;
  const emailPattern = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
  const ratingPattern =
    /(?:^|\s)([0-5](?:[.,]\d)?)(?:\s*\(|\s*(?:sao|stars?))/i;
  const reviewPattern = /([\d.,]+)\s*(?:đánh giá|reviews?)/i;

  const isReviewQuote = (line) => /^[“"']|[”"']$/.test(line.trim());

  const isAddressLike = (line) =>
    !isReviewQuote(line) &&
    !phonePattern.test(line) &&
    !/đang mở|mở cửa|đóng cửa|open|closed|reviews?|đánh giá/i.test(line) &&
    (line.includes(",") ||
      /\b(?:đ\.|đường|phố|p\.|quận|huyện|tp\.|thành phố|district|street|road|avenue|lane|hà nội|hồ chí minh|đà nẵng|hải phòng|cần thơ)\b/i.test(
        line,
      ) ||
      /^\d+[\w\s./-]+/i.test(line));

  const detailPartsFromLines = (lines) => {
    const detailLine = lines.find((line) => {
      if (!/[·•]/.test(line)) return false;
      if (phonePattern.test(line) || isReviewQuote(line)) return false;
      return !/đang mở|mở cửa|đóng cửa|open|closed/i.test(line);
    });
    if (!detailLine) return [];
    return detailLine
      .split(/[·•]/)
      .map(cleanText)
      .filter(Boolean);
  };

  const stableHash = (value) => {
    let hash = 0;
    for (const character of String(value || "")) {
      hash = (hash << 5) - hash + character.charCodeAt(0);
      hash |= 0;
    }
    return Math.abs(hash).toString(36);
  };

  const cardToPlace = (card, index) => {
    const lines = cleanLines(card.innerText || card.textContent);
    const heading = cleanText(
      card.querySelector('[role="heading"]')?.textContent ||
        card.querySelector('a[href*="/maps/place/"]')?.textContent ||
        lines[0] ||
        `Địa điểm Google Maps ${index + 1}`,
    );
    const placeLink = card.querySelector('a[href*="/maps/place/"]');
    const mapsUrl = placeLink?.href || "";
    const labelledText = [
      ...card.querySelectorAll("[aria-label]"),
    ]
      .map((element) => element.getAttribute("aria-label"))
      .filter(Boolean)
      .join(" | ");
    const fullText = `${lines.join(" | ")} | ${labelledText}`;
    const detailParts = detailPartsFromLines(lines);
    const phone = fullText.match(phonePattern)?.[0]?.trim() || "";
    const email = fullText.match(emailPattern)?.[0]?.trim() || "";
    const rating = fullText.match(ratingPattern)?.[1] || "";
    const reviews = fullText.match(reviewPattern)?.[1] || "";
    const openStatus =
      fullText.match(/(?:Đang mở|Mở cửa|Đóng cửa|Open|Closed)[^|]*/i)?.[0]?.trim() ||
      "";
    const website =
      [...card.querySelectorAll("a[href]")]
        .map((link) => link.href)
        .find(
          (href) =>
            /^https?:/i.test(href) &&
            !/google\.(?:com|vn)\/maps/i.test(href) &&
            !/accounts\.google\.com/i.test(href),
        ) || "";
    const address =
      [...detailParts].reverse().find(isAddressLike) ||
      lines.find((line) => line !== heading && isAddressLike(line)) ||
      "";
    const category =
      detailParts.find(
        (line) =>
          line !== address &&
          line.length < 70 &&
          !/^\d|₫|đ$|reviews?|đánh giá/i.test(line),
      ) ||
      lines.find(
        (line) =>
          line !== heading &&
          line !== address &&
          line.length < 70 &&
          !isReviewQuote(line) &&
          !/đang mở|mở cửa|đóng cửa|open|closed|reviews?|đánh giá|\d[\d\s().-]{7,}\d/i.test(
            line,
          ),
      );
    const key = mapsUrl || `${heading}|${address}`;
    return {
      url: mapsUrl,
      place_name: heading,
      category: category || "",
      address,
      phone,
      email,
      rating,
      rating_count: reviews,
      reviews_count: reviews,
      business_status: openStatus,
      open_status: openStatus,
      hours: openStatus,
      website,
      google_maps_url: mapsUrl,
      raw_text: lines.join("\n"),
      captured_at: new Date().toISOString().slice(0, 10),
      _key: stableHash(key),
    };
  };

  const isRelevantToKeyword = (place, keyword) => {
    const permanentlyClosed = /(?:bị\s+đóng\s+vĩnh\s+viễn|đã\s+đóng\s+vĩnh\s+viễn|permanently\s+(?:closed|shut)|permanently\s+out\s+of\s+business)/i;
    if (permanentlyClosed.test([place.business_status, place.open_status, place.hours, place.raw_text].filter(Boolean).join(" "))) {
      return false;
    }
    const query = cleanText(keyword).toLocaleLowerCase("vi-VN");
    const haystack = cleanText(
      [place.place_name, place.category, place.address].filter(Boolean).join(" "),
    ).toLocaleLowerCase("vi-VN");
    // Google Maps often mixes institutions and nearby landmarks into a category search.
    // Remove obvious non-business/institution cards unless the query explicitly names them.
    const unrelated = /(?:ủy ban|uy ban|cơ quan|co quan|văn phòng|van phong|đảng|dang cong san|trường học|truong hoc|bệnh viện|benh vien|công an|cong an|sở giáo dục|so giao duc|phòng khám|phong kham|nhà thờ|nha tho|chùa|chùa|di tích|di tich)/i;
    if (unrelated.test(haystack) && !query.split(/\s+/).some((token) => token.length > 2 && haystack.includes(token))) {
      return false;
    }
    return true;
  };

  // Keep the primary selector narrow. The broad mouseover selector also
  // matches map markers and page wrappers, which can make the scroll target
  // jump from the results feed to the map canvas.
  const cardSelector = '[role="article"], .Nv2PK';

  const placeCardNodes = (root = document) => {
    const direct = [...(root?.querySelectorAll?.(cardSelector) || [])];
    if (direct.length) return direct;
    // Google Maps has experiments where result cards keep only the
    // mouseover action marker. This fallback is intentionally scoped to the
    // already-identified feed, never the whole document/map canvas.
    if (root?.getAttribute?.("role") === "feed") {
      const scoped = [...(root.querySelectorAll?.('div[jsaction*="mouseover:pane"]') || [])]
        .filter((node) => (node.innerText || "").trim().length >= 20);
      if (scoped.length) return scoped;
    }
    const nodes = new Set();
    for (const link of root?.querySelectorAll?.('a[href*="/maps/place/"]') || []) {
      const card = link.closest('[role="article"], .Nv2PK');
      if (card) {
        nodes.add(card);
        continue;
      }
      // Fallback for Maps experiments that remove the card class/role: walk
      // upward until the link is inside a reasonably sized result item.
      let parent = link.parentElement;
      for (let depth = 0; parent && depth < 7; depth += 1, parent = parent.parentElement) {
        const textLength = (parent.innerText || "").trim().length;
        if (textLength >= 20 && textLength <= 1800) {
          nodes.add(parent);
          break;
        }
      }
    }
    return [...nodes];
  };

  const currentFeed = () => {
    const candidates = [
      ...document.querySelectorAll('div[role="feed"], [aria-label*="Results"], [aria-label*="Kết quả"]'),
    ];
    const roleFeed = candidates.find(
      (candidate) => candidate.getAttribute("role") === "feed" && placeCardNodes(candidate).length > 0,
    );
    if (roleFeed) return roleFeed;
    // Google occasionally moves the aria-label from the scroll feed to its
    // heading. Choose the candidate that actually contains the most place
    // cards, with the scrollable feed as the final fallback.
    let best = null;
    let bestCount = 0;
    for (const candidate of candidates) {
      const count = placeCardNodes(candidate).length;
      if (count > bestCount) {
        best = candidate;
        bestCount = count;
      }
    }
    if (best) return best;
    const firstCard = placeCardNodes(document)[0];
    if (firstCard) {
      let ancestor = firstCard.parentElement;
      for (let depth = 0; ancestor && depth < 8; depth += 1, ancestor = ancestor.parentElement) {
        if (ancestor.scrollHeight > ancestor.clientHeight + 40) return ancestor;
      }
    }
    const feedCandidate = candidates.find((candidate) => candidate.getAttribute("role") === "feed");
    // Do not accept a heading/toolbar merely because it has an aria-label.
    // Wait until Google has actually rendered at least one place card.
    if (feedCandidate && placeCardNodes(feedCandidate).length > 0) return feedCandidate;
    return null;
  };

  const collectVisibleCards = (results, feed) => {
    const cards = placeCardNodes(feed).length ? placeCardNodes(feed) : placeCardNodes(document);
    cards.forEach((card, index) => {
      const place = cardToPlace(card, index);
      if (place.place_name && place._key && isRelevantToKeyword(place, results.__keyword || "")) {
        results.set(place._key, place);
      }
    });
  };

  const scrollContainerFor = (feed) => {
    const candidates = [];
    let current = feed;
    for (let depth = 0; current && depth < 8; depth += 1) {
      candidates.push(current);
      current = current.parentElement;
    }
    for (const element of document.querySelectorAll('div[role="feed"], [aria-label*="Kết quả"], [aria-label*="Results"]')) {
      candidates.push(element);
    }
    candidates.push(document.scrollingElement, document.documentElement);
    const unique = candidates.filter((element, index, all) => element && all.indexOf(element) === index);
    const overflowing = unique.filter((element) => Number(element.scrollHeight) > Number(element.clientHeight) + 40);
    // Prefer the feed itself and its nearest scrollable ancestor. Never pick
    // the document just because its total page height is larger.
    return overflowing[0] || feed;
  };

  const reachedEndOfMapsList = () => {
    const text = cleanText(document.body.innerText || document.body.textContent);
    return /(?:bạn đã đến cuối danh sách|you'?ve reached the end of the list|end of results|end of list)/i.test(
      text,
    );
  };

  const forceScrollResults = (feed) => {
    const container = scrollContainerFor(feed);
    if (!container) return { top: 0, height: 0 };
    const beforeTop = container.scrollTop;
    const beforeHeight = container.scrollHeight;
    try {
      const step = Math.max(700, Math.floor(container.clientHeight * 0.85) || 900);
      container.scrollBy?.({ top: step, left: 0, behavior: "auto" });
      container.scrollTop = Math.min(container.scrollHeight, beforeTop + step);
      container.dispatchEvent(
        new WheelEvent("wheel", {
          bubbles: true,
          cancelable: true,
          deltaY: Math.max(900, container.clientHeight || 900),
        }),
      );
      container.dispatchEvent(new Event("scroll", { bubbles: true }));
      const cards = placeCardNodes(feed);
      cards?.[cards.length - 1]?.scrollIntoView({
        block: "end",
        inline: "nearest",
      });
      feed?.lastElementChild?.scrollIntoView({
        block: "end",
        inline: "nearest",
      });
    } catch {}
    return { top: beforeTop, height: beforeHeight };
  };

  const publishCollectionState = async (state) => {
    try {
      await chrome.storage.local.set({
        [COLLECTION_STATE_KEY]: {
          ...state,
          updatedAt: Date.now(),
        },
      });
    } catch {}
  };

  const previewRowsFromResults = (results, limit = 12) => {
    const rows = [...results.values()].map(({ _key, ...row }, index) => ({
      ...row,
      _displayIndex: index + 1,
    }));
    return rows.slice(-limit).reverse();
  };

  const publishLivePreview = async ({
    runId,
    keyword,
    region,
    market,
    includeImages,
    includePublicEmails,
    speed = "balanced",
    results,
  }) => {
    try {
      await chrome.storage.local.set({
        [COLLECTION_LIVE_PREVIEW_KEY]: {
          runId,
          keyword,
          region,
          market,
          includeImages: includeImages === true,
          includePublicEmails: includePublicEmails === true,
          speed,
          total: results.size,
          rows: previewRowsFromResults(results),
          updatedAt: Date.now(),
        },
      });
    } catch {}
  };

  const runCollection = async ({
    keyword,
    region,
    market,
    includeImages,
    runId,
    coverageQueue = [],
    queueIndex = 0,
    aggregateRows = [],
    checkpointRows = [],
    checkpointRound = 0,
    speed = "balanced",
  }) => {
    if (activeCollection) return;
    activeCollection = runId;
      const results = new Map(
        (Array.isArray(checkpointRows) ? checkpointRows : []).map((row) => [
          row.google_maps_url || row.url || `${row.place_name}|${row.address}`,
          row,
        ]),
      );
      results.__keyword = keyword;
      const cumulativeRows = () => {
        const merged = new Map(
          (Array.isArray(aggregateRows) ? aggregateRows : []).map((row) => [
            row.google_maps_url || row.url || `${row.place_name}|${row.address}`,
            row,
          ]),
        );
        for (const row of results.values()) {
          const key = row.google_maps_url || row.url || `${row.place_name}|${row.address}`;
          merged.set(key, row);
        }
        return [...merged.values()];
      };
    try {
      await publishCollectionState({
        runId,
        status: "preparing",
        message: "Đang chuẩn bị danh sách Google Maps…",
        collected: 0,
        keyword,
        region,
        market,
        includeImages: includeImages === true,
      });
      for (let attempt = 0; attempt < 30 && !currentFeed(); attempt += 1) {
        await wait(500);
      }
      if (!hasAccountControl() && hasSignInControl()) {
        await publishCollectionState({
          runId,
          status: "needs_login",
          message: "Hãy đăng nhập Google Maps để tiếp tục thu thập.",
          collected: 0,
          keyword,
          region,
          market,
          includeImages: includeImages === true,
          includePublicEmails: includePublicEmails === true,
        });
        showPrompt();
        return;
      }
      // Keep the checkpoint until the whole queue and detail runner finish.
      // Maps can render the place cards before it assigns role="feed" to the
      // scroll container. Start on the document immediately; each round below
      // upgrades to the real feed as soon as Google exposes it.
      let feed = currentFeed() || document;
      if (!feed) {
        const firstCard = placeCardNodes(document)[0];
        let ancestor = firstCard?.parentElement || null;
        for (let depth = 0; ancestor && depth < 8; depth += 1, ancestor = ancestor.parentElement) {
          if (Number(ancestor.scrollHeight) > Number(ancestor.clientHeight) + 40) {
            feed = ancestor;
            break;
          }
        }
        if (!feed && firstCard) feed = firstCard.parentElement || document;
      }
      if (!feed) feed = document;
      let stalled = 0;
      let lastCount = 0;
      let endedByMarker = false;
      for (let round = Number(checkpointRound) || 0; round < 240 && stalled < 30; round += 1) {
        // Maps virtualizes/replaces the results container while loading more
        // cards. Re-resolve it every round instead of retaining a stale node.
        feed = currentFeed() || feed;
        const control = await storageGet({ adamMapPauseRun: null, adamMapCancelRun: null }, "local");
        if (control.adamMapCancelRun === runId) {
          await publishCollectionState({ runId, status: "paused", message: "Đã dừng theo yêu cầu. Checkpoint đã được lưu.", collected: cumulativeRows().length, keyword, region, market });
          return;
        }
        if (control.adamMapPauseRun === runId) {
          await publishCollectionState({ runId, status: "paused", message: "Đã tạm dừng. Checkpoint đã được lưu.", collected: cumulativeRows().length, keyword, region, market });
          return;
        }
        collectVisibleCards(results, feed);
        const reachedEnd = reachedEndOfMapsList();
        endedByMarker = endedByMarker || reachedEnd;
        const cumulative = cumulativeRows();
        await publishLivePreview({
          runId,
          keyword,
          region,
          market,
          includeImages,
          includePublicEmails,
          results: new Map(cumulative.map((row) => [row.google_maps_url || row.url || `${row.place_name}|${row.address}`, row])),
        });
        await publishCollectionState({
          runId,
          status: "scrolling",
          message: reachedEnd
            ? `Google Maps đã báo hết danh sách. Đang kiểm tra lại… đã gộp ${cumulative.length} địa điểm`
            : `Đang tự cuộn Google Maps… đã gộp ${cumulative.length} địa điểm`,
          collected: cumulative.length,
          round: round + 1,
          keyword,
          region,
          market,
          includeImages: includeImages === true,
          includePublicEmails: includePublicEmails === true,
        });
        try {
          await chrome.storage.local.set({
            adamMapPendingSearch: {
              runId, keyword, region, market, includeImages: includeImages === true,
              includePublicEmails: includePublicEmails === true,
              coverageQueue, queueIndex, aggregateRows,
              checkpointRows: [...results.values()], checkpointRound: round,
              speed, createdAt: Date.now(),
            },
          });
        } catch {}
        const before = forceScrollResults(feed);
        await wait(reachedEnd ? 1200 : 900, runId);
        collectVisibleCards(results, feed);
        const container = scrollContainerFor(feed);
        const scrollUnchanged =
          !container ||
          (container.scrollTop === before.top &&
            container.scrollHeight === before.height);
        if (results.size === lastCount && scrollUnchanged) stalled += 1;
        else stalled = 0;
        lastCount = results.size;
        if (endedByMarker && stalled >= 5) break;
      }
      collectVisibleCards(results, feed);
      const finalCumulative = cumulativeRows();
      await publishLivePreview({
        runId,
        keyword,
        region,
        market,
          includeImages,
          includePublicEmails,
        results: new Map(finalCumulative.map((row) => [row.google_maps_url || row.url || `${row.place_name}|${row.address}`, row])),
      });
      const rows = [...results.values()].map(({ _key, ...row }) => row);
      const merged = new Map(
        (Array.isArray(aggregateRows) ? aggregateRows : []).map((row) => [
          row.google_maps_url || row.url || `${row.place_name}|${row.address}`,
          row,
        ]),
      );
      rows.forEach((row) => {
        const key = row.google_maps_url || row.url || `${row.place_name}|${row.address}`;
        merged.set(key, row);
      });
      const mergedRows = [...merged.values()];
      const nextIndex = Number(queueIndex) + 1;
      if (Array.isArray(coverageQueue) && nextIndex < coverageQueue.length) {
        const nextRegion = coverageQueue[nextIndex];
        const nextPending = {
          runId,
          keyword,
          region: nextRegion,
          market,
          includeImages: includeImages === true,
          includePublicEmails: includePublicEmails === true,
          coverageQueue,
          queueIndex: nextIndex,
          aggregateRows: mergedRows,
          checkpointRows: [],
          checkpointRound: 0,
          createdAt: Date.now(),
        };
        await chrome.storage.local.set({
          adamMapPendingSearch: nextPending,
          [COLLECTION_RESULT_KEY]: {
            runId,
            keyword,
            region,
            market,
            includeImages: includeImages === true,
            includePublicEmails: includePublicEmails === true,
            speed,
            queueIndex,
            queueTotal: coverageQueue.length,
            rows: mergedRows,
            completedAt: Date.now(),
          },
          [COLLECTION_STATE_KEY]: {
            ...nextPending,
            status: "queued",
            collected: mergedRows.length,
            message: `Đã xong ${nextIndex}/${coverageQueue.length} khu vực. Đang mở ${nextRegion}…`,
            updatedAt: Date.now(),
          },
        });
        await wait(700, runId);
        window.location.href = `https://www.google.com/maps/search/${encodeURIComponent(
          [keyword, nextRegion, market].filter(Boolean).join(", "),
        )}`;
        return;
      }
      const finalMessage = endedByMarker
        ? `Đã thu thập ${mergedRows.length} địa điểm Google Maps.`
        : `Đã thu thập ${mergedRows.length} địa điểm Google Maps. Google Maps không tải thêm kết quả mới sau nhiều lần cuộn.`;
      await chrome.storage.local.set({
        adamMapPendingSearch: null,
        [COLLECTION_RESULT_KEY]: {
          runId,
          keyword,
          region,
          market,
          includeImages: includeImages === true,
          includePublicEmails: includePublicEmails === true,
          speed,
          coverageQueue,
          queueIndex,
          queueTotal: coverageQueue.length || 1,
          rows: mergedRows,
          completedAt: Date.now(),
        },
        [COLLECTION_STATE_KEY]: {
            runId,
            // The Maps list scan is complete, but detail extraction is still
            // running in background tabs. Do not show the final completion
            // dialog until the native detail runner reports completion.
            status: "detailing",
            message: finalMessage,
          collected: mergedRows.length,
          keyword,
          region,
          market,
          includeImages: includeImages === true,
          updatedAt: Date.now(),
        },
      });
    } catch (error) {
      await publishCollectionState({
        runId,
        status: "error",
        message: error?.message || "Không thể thu thập dữ liệu Google Maps.",
        collected: results.size,
        keyword,
        region,
        market,
        includeImages: includeImages === true,
        includePublicEmails: includePublicEmails === true,
      });
    } finally {
      activeCollection = null;
    }
  };

  const checkPendingCollection = async () => {
    const values = await storageGet({ adamMapPendingSearch: null, [COLLECTION_STATE_KEY]: null }, "local");
    const pending = values.adamMapPendingSearch;
    if (!pending || Date.now() - Number(pending.createdAt || 0) > 1800000) return;
    // The list checkpoint remains available while the detail runner works.
    // Never restart Maps scrolling during detailing or after completion.
    if (["detailing", "completed"].includes(values[COLLECTION_STATE_KEY]?.status)) return;
    await runCollection(pending);
  };

  const start = async () => {
    const settings = await storageGet({ adamMapLanguage: "vi" });
    language = settings.adamMapLanguage === "en" ? "en" : "vi";
    await checkLogin();
    await checkPendingCollection();
    let queued = false;
    new MutationObserver(() => {
      if (queued) return;
      queued = true;
      setTimeout(async () => {
        queued = false;
        await checkLogin();
      }, 500);
    }).observe(document.body, { childList: true, subtree: true });
    try {
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area === "local" && changes.adamMapLanguage) {
          language =
            changes.adamMapLanguage.newValue === "en" ? "en" : "vi";
          if (promptHost) {
            removePrompt();
            checkLogin();
          }
        }
      });
    } catch {}
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
