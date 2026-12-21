const { createRequire } = require("node:module");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const root = require("node:path").resolve(__dirname, "..");
const repoRequire = createRequire(root + "/package.json");
const { JSDOM } = require("jsdom");
const ts = repoRequire("typescript");
const Module = require("node:module");
const originalResolve = Module._resolveFilename;
Module._resolveFilename = function (id, ...rest) {
  return originalResolve.call(
    this,
    id.startsWith("@/") ? root + "/" + id.slice(2) : id,
    ...rest,
  );
};
for (const ext of [".tsx", ".ts"])
  require.extensions[ext] = (module, file) => {
    const out = ts.transpileModule(fs.readFileSync(file, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        jsx: ts.JsxEmit.ReactJSX,
        esModuleInterop: true,
      },
    }).outputText;
    module._compile(out, file);
  };
const React = repoRequire("react");
const { act } = React;

const dom = new JSDOM(
  '<!DOCTYPE html><html><body><div id="app"></div></body></html>',
  { url: "https://example.test" },
);
global.window = dom.window;
global.document = dom.window.document;
global.navigator = dom.window.navigator;
global.HTMLElement = dom.window.HTMLElement;
global.IS_REACT_ACT_ENVIRONMENT = true;
global.FormData = dom.window.FormData;
global.self = dom.window;
const { createRoot } = repoRequire("react-dom/client");

let pathname = "/";
const originalLoad = Module._load;
Module._load = function (id, ...rest) {
  if (id === "next/navigation") return { usePathname: () => pathname };
  return originalLoad.call(this, id, ...rest);
};
const Header = repoRequire(root + "/components/site/Header.tsx").default;
const rootNode = createRoot(document.getElementById("app"));
(async () => {
  await act(async () => rootNode.render(React.createElement(Header)));
  const toggle = document.querySelector(".menu-toggle");
  const mobile = document.getElementById("mobile-nav");
  assert.equal(toggle.getAttribute("aria-expanded"), "false");
  assert(mobile.hidden);
  await act(async () => toggle.click());
  assert.equal(toggle.getAttribute("aria-expanded"), "true");
  assert(!mobile.hidden);
  await act(async () =>
    document.dispatchEvent(
      new window.KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    ),
  );
  assert(mobile.hidden);
  assert.equal(document.activeElement, toggle);
  await act(async () => toggle.click());
  assert(!mobile.hidden);
  pathname = "/pricing";
  await act(async () => rootNode.render(React.createElement(Header)));
  assert(mobile.hidden);
  assert.equal(
    document
      .querySelector('.site-nav a[aria-current="page"]')
      .getAttribute("href"),
    "/pricing",
  );
  assert(document.querySelector('.skip-link[href="#main"]'));
  assert.equal(document.querySelectorAll(".nav-dropdown").length, 0, "no dropdowns in the new menu");
  const labels = [...document.querySelectorAll(".site-nav > ul > li")].map((li) => li.textContent.trim());
  assert.deepEqual(labels, ["How it works", "What’s included", "Pricing", "Results", "FAQ", "Free audit"], "menu order");
  assert(document.querySelector('.site-nav a.btn[href="/audit"]'), "Free audit button");
  assert(document.querySelector('.mobile-nav a.btn[href="/audit"]'), "Free audit button on mobile");
  for (const gone of ["/workshops", "/resources", "/tools", "/newsletter", "/contact"]) {
    assert(!document.querySelector(`.site-nav a[href="${gone}"]`), `${gone} left the main menu`);
  }
  pathname = "/audit";
  await act(async () => rootNode.render(React.createElement(Header)));
  assert.equal(document.querySelector('.site-nav a[aria-current="page"]').getAttribute("href"), "/audit");
  await act(async () => rootNode.unmount());
  console.log(
    "PASS: mobile toggle, Escape and focus return, route-change reset, current page, menu order and the Free audit button.",
  );
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
