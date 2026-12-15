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
  const details = document.querySelector(".nav-dropdown");
  details.open = true;
  await act(async () =>
    document.dispatchEvent(
      new window.KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    ),
  );
  assert(!details.open);
  assert.equal(document.activeElement, details.querySelector("summary"));
  details.open = true;
  await act(async () =>
    document.body.dispatchEvent(
      new window.Event("pointerdown", { bubbles: true }),
    ),
  );
  assert(!details.open);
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
  const dropdowns = document.querySelectorAll(".nav-dropdown");
  assert.equal(dropdowns.length, 1, "What’s included dropdown");
  assert(dropdowns[0].querySelector("summary").textContent.startsWith("What"));
  const panelLinks = dropdowns[0].querySelectorAll(".nav-dropdown__panel a");
  assert.equal(panelLinks.length, 13, "overview plus 12 services");
  for (const href of ["/whats-included", "/whats-included/growth-strategy", "/whats-included/ai-search"]) {
    assert(document.querySelector(`.nav-dropdown__panel a[href="${href}"]`), href);
  }
  const labels = [...document.querySelectorAll(".site-nav > ul > li")].map((li) => li.textContent.trim());
  for (const label of ["Pricing", "Results", "Workshops", "Resources", "Tools", "Newsletter", "Book a call"]) {
    assert(labels.includes(label), label);
  }
  assert(document.querySelector('.site-nav a.btn[href="/contact"]'), "Book a call button");
  // A service page marks its group as current.
  pathname = "/whats-included/seo";
  await act(async () => rootNode.render(React.createElement(Header)));
  assert(dropdowns[0].querySelector("summary").classList.contains("is-current"));
  await act(async () => rootNode.unmount());
  console.log(
    "PASS: mobile toggle, Escape and focus return, desktop dropdown dismissal, route-change reset, current page, the What’s included dropdown, all nav items and the Book a call button.",
  );
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
