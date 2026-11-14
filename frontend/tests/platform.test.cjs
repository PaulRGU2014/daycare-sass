const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const ts = require("typescript");

function loadComponent(relativePath, mocks) {
  const source = fs.readFileSync(path.join(__dirname, relativePath), "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  const componentModule = { exports: {} };
  const mockRequire = (name) => name in mocks ? mocks[name] : require(name);
  new Function("require", "module", "exports", compiled)(
    mockRequire,
    componentModule,
    componentModule.exports,
  );
  return componentModule.exports;
}

test("school tracking stays off platform routes and remains on for school routes", () => {
  let pathname = "/platform";
  const marker = () => React.createElement("span", null, "tracker");
  const { default: SchoolTracking } = loadComponent(
    "../src/components/SchoolTracking/SchoolTracking.tsx",
    {
      "next/navigation": { usePathname: () => pathname },
      "@next/third-parties/google": { GoogleAnalytics: marker },
      "@vercel/analytics/next": { Analytics: marker },
      "@/utils/CookieBanner/CookieBanner": { __esModule: true, default: marker },
    },
  );
  assert.equal(SchoolTracking({}), null);
  pathname = "/platform/example";
  assert.equal(SchoolTracking({}), null);
  pathname = "/programs";
  assert.equal(renderToStaticMarkup(SchoolTracking({})), "<span>tracker</span>".repeat(3));
});

test("the pre-launch landing page is not indexed or presented as a live signup", () => {
  const { default: PlatformPage, metadata } = loadComponent(
    "../src/app/platform/page.tsx",
    {
      "next/link": {
        __esModule: true,
        default: ({ children, ...props }) => React.createElement("a", props, children),
      },
      "./platform.module.scss": { __esModule: true, default: {} },
    },
  );
  assert.deepEqual(metadata.robots, { index: false, follow: false });
  const html = renderToStaticMarkup(React.createElement(PlatformPage));
  assert.match(html, /Sign-up is not yet available/);
  assert.match(html, /not available services/);
  assert.doesNotMatch(html, /<form/);
});
