#!/usr/bin/env python3
import argparse
import base64
import json
import time
import urllib.request
from pathlib import Path

from websockets.sync.client import connect


def get_json(url: str):
    with urllib.request.urlopen(url, timeout=5) as response:
        return json.load(response)


class Cdp:
    def __init__(self, websocket_url: str):
        self.socket = connect(websocket_url, max_size=None)
        self.next_id = 1

    def call(self, method: str, params=None):
        request_id = self.next_id
        self.next_id += 1
        self.socket.send(
            json.dumps(
                {"id": request_id, "method": method, "params": params or {}}
            )
        )
        while True:
            message = json.loads(self.socket.recv())
            if message.get("id") == request_id:
                if "error" in message:
                    raise RuntimeError(message["error"])
                return message.get("result", {})

    def close(self):
        self.socket.close()


DEEP_TEXT = r"""
(() => {
  const lines = [];
  const visit = (root) => {
    for (const node of root.querySelectorAll('*')) {
      if (node.matches('script, style, noscript')) continue;
      if (node.shadowRoot) visit(node.shadowRoot);
      if (node.children.length === 0) {
        const text = (node.textContent || '').replace(/\s+/g, ' ').trim();
        if (text) lines.push(text);
      }
    }
  };
  visit(document);
  return [...new Set(lines)].join('\n');
})()
"""


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", type=int, default=9363)
    parser.add_argument(
        "--screenshot",
        default="/private/tmp/adam-map-extensions.png",
    )
    parser.add_argument("--url-contains", default="chrome://extensions/")
    parser.add_argument("--click-language", choices=("vi", "en"))
    parser.add_argument("--open-guide", action="store_true")
    parser.add_argument("--hover-selector")
    parser.add_argument("--click-selector", action="append", default=[])
    parser.add_argument("--reload", action="store_true")
    parser.add_argument("--inspect-map-hidden", action="store_true")
    args = parser.parse_args()
    base = f"http://127.0.0.1:{args.port}"

    targets = get_json(f"{base}/json/list")
    target = next(
        (
            item
            for item in targets
            if args.url_contains in item.get("url", "")
        ),
        None,
    )
    if not target:
        raise RuntimeError(f"Target containing {args.url_contains!r} was not found")

    cdp = Cdp(target["webSocketDebuggerUrl"])
    try:
        cdp.call("Runtime.enable")
        cdp.call("Page.enable")
        if args.reload:
            cdp.call("Page.reload", {"ignoreCache": True})
            time.sleep(1.2)
        time.sleep(1)

        if args.hover_selector:
            expression = f"""
              (() => {{
                const target = document.querySelector({json.dumps(args.hover_selector)});
                if (!target) throw new Error("Hover target not found");
                target.dispatchEvent(new MouseEvent("mouseover", {{
                  bubbles: true,
                  relatedTarget: null
                }}));
              }})()
            """
            cdp.call("Runtime.evaluate", {"expression": expression})
            time.sleep(0.2)

        if args.open_guide:
            cdp.call(
                "Runtime.evaluate",
                {
                    "expression": (
                        "document.querySelector("
                        "'[data-adam-map-guide-button]'"
                        ").click()"
                    )
                },
            )
            time.sleep(0.3)

        for selector in args.click_selector:
            expression = f"""
              (() => {{
                const target = document.querySelector({json.dumps(selector)});
                if (!target) throw new Error("Click target not found");
                target.click();
              }})()
            """
            cdp.call("Runtime.evaluate", {"expression": expression})
            time.sleep(0.25)

        result = cdp.call(
            "Runtime.evaluate",
            {"expression": DEEP_TEXT, "returnByValue": True},
        )
        text = result["result"].get("value", "")
        print(text)

        if args.inspect_map_hidden:
            hidden = cdp.call(
                "Runtime.evaluate",
                {
                    "expression": r"""
                      [...document.querySelectorAll('[data-adam-map-map-hidden="true"]')]
                        .map((node) => ({
                          tag: node.tagName,
                          id: node.id,
                          text: (node.textContent || '').replace(/\s+/g, ' ').trim(),
                          className: String(node.className || '')
                        }))
                    """,
                    "returnByValue": True,
                },
            )
            print(
                "\nMap-hidden nodes:\n"
                + json.dumps(
                    hidden["result"].get("value", []),
                    ensure_ascii=False,
                    indent=2,
                )
            )
            layout = cdp.call(
                "Runtime.evaluate",
                {
                    "expression": r"""
                      [...document.querySelector('#root').children].map((node) => {
                        const rect = node.getBoundingClientRect();
                        return {
                          tag: node.tagName,
                          id: node.id,
                          text: (node.textContent || '').replace(/\s+/g, ' ').trim(),
                          display: getComputedStyle(node).display,
                          hidden: node.dataset.adamMapMapHidden || '',
                          rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height }
                        };
                      })
                    """,
                    "returnByValue": True,
                },
            )
            print(
                "\nRoot layout:\n"
                + json.dumps(
                    layout["result"].get("value", []),
                    ensure_ascii=False,
                    indent=2,
                )
            )

        capture = cdp.call(
            "Page.captureScreenshot",
            {"format": "png", "captureBeyondViewport": False},
        )
        Path(args.screenshot).write_bytes(base64.b64decode(capture["data"]))
        print(f"\nScreenshot: {args.screenshot}")

        if args.click_language:
            expression = (
                "document.querySelector("
                f"'[data-adam-map-language-switch] [data-language=\"{args.click_language}\"]'"
                ").click()"
            )
            cdp.call("Runtime.evaluate", {"expression": expression})
            time.sleep(0.2)
            switched = cdp.call(
                "Runtime.evaluate",
                {"expression": DEEP_TEXT, "returnByValue": True},
            )
            print(
                f"\nAfter switching to {args.click_language.upper()}:\n"
                f"{switched['result'].get('value', '')}"
            )
    finally:
        cdp.close()


if __name__ == "__main__":
    main()
