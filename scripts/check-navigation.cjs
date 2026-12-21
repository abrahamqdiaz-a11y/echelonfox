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
  const dropdowns = document.querySelectorAll(".nav-dropdown");
  assert.equal(dropdowns.length, 2, "Product and Solutions dropdowns");
  const [product, solutions] = dropdowns;
  const listLinks = (d) => [...d.querySelectorAll(".nav-dropdown__list a")].map((a) => a.getAttribute("href"));
  assert.deepEqual(
    [...product.querySelectorAll(".nav-dropdown__list strong")].map((s) => s.textContent),
    ["AI Customer Service", "Lead Generation", "Sales Automation", "Search & AI Visibility", "Analytics & Reporting"],
    "the five product categories, in order",
  );
  assert.deepEqual(listLinks(product), ["/services/answer-day-and-night", "/services/catch-every-lead", "/services/follow-up", "/services/get-found", "/how-it-works#report"]);
  assert.deepEqual(listLinks(solutions), ["/how-it-works", "/services/sell-more-online", "/services/hire-faster"], "solutions lead to real pages");
  // Every one of the seven service pages is reachable from the menu (desktop and mobile).
  const services = ["get-found", "catch-every-lead", "answer-day-and-night", "follow-up", "signs-that-talk-back", "sell-more-online", "hire-faster"];
  for (const slug of services) {
    assert(document.querySelector(`.site-nav a[href="/services/${slug}"]`), `/services/${slug} in the desktop menu`);
    assert(document.querySelector(`.mobile-nav a[href="/services/${slug}"]`), `/services/${slug} in the mobile menu`);
  }
  // Escape closes an open dropdown and returns focus to its toggle.
  const details = product;
  details.open = true;
  await act(async () => document.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape", bubbles: true })));
  assert(!details.open);
  assert.equal(document.activeElement, details.querySelector("summary"));
  // Opening one dropdown closes the other.
  details.open = true;
  solutions.open = true;
  await act(async () => solutions.dispatchEvent(new window.Event("toggle")));
  assert(!details.open && solutions.open, "only one dropdown open at a time");
  solutions.open = false;
  const labels = [...document.querySelectorAll(".site-nav > ul > li")].map((li) => li.querySelector("summary, a").textContent.trim());
  assert.deepEqual(labels, ["Product", "Solutions", "Pricing", "About", "Get a free audit"], "menu order");
  assert(document.querySelector('.site-nav a.btn[href="/audit"]'), "Free audit button");
  assert(document.querySelector('.mobile-nav a.btn[href="/audit"]'), "Free audit button on mobile");
  assert.equal(document.querySelectorAll(".mobile-nav details").length, 2, "expandable groups in the mobile menu");
  for (const gone of ["/workshops", "/resources", "/tools", "/newsletter", "/contact"]) {
    assert(!document.querySelector(`.site-nav a[href="${gone}"]`), `${gone} left the main menu`);
  }
  // Same-page anchors (/#product) don't change the pathname, so a
  // link click itself must close the mobile menu and the dropdown.
  const stopNav = (e) => e.preventDefault();
  document.addEventListener("click", stopNav, true);
  await act(async () => toggle.click());
  assert(!mobile.hidden);
  await act(async () => mobile.querySelector('a[href="/#product"]').click());
  assert(mobile.hidden, "mobile menu closes when a same-page link is followed");
  details.open = true;
  await act(async () => details.querySelector('a[href="/#product"]').click());
  assert(!details.open, "dropdown closes when a link is followed");
  document.removeEventListener("click", stopNav, true);
  pathname = "/services/follow-up";
  await act(async () => rootNode.render(React.createElement(Header)));
  assert(details.querySelector("summary").classList.contains("is-current"), "service page marks Product as current");
  assert.equal(details.querySelector('a[aria-current="page"]').getAttribute("href"), "/services/follow-up");
  pathname = "/services/hire-faster";
  await act(async () => rootNode.render(React.createElement(Header)));
  assert(solutions.querySelector("summary").classList.contains("is-current"), "add-on page marks Solutions as current");
  assert(!details.querySelector("summary").classList.contains("is-current"));
  pathname = "/audit";
  await act(async () => rootNode.render(React.createElement(Header)));
  assert.equal(document.querySelector('.site-nav a[aria-current="page"]').getAttribute("href"), "/audit");
  await act(async () => rootNode.unmount());
  console.log(
    "PASS: mobile toggle, Escape and focus return, route-change reset, closing on same-page links, current page and section, the Product and Solutions dropdowns (desktop and mobile), one dropdown at a time, all seven service pages reachable, menu order and the free audit button.",
  );
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
