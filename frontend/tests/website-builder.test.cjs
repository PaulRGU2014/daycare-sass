const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const ts = require("typescript");

const { resolveTheme } = require("../../shared/themes.ts");

test("resolves a selected theme and falls back for missing or unknown values", () => {
  assert.equal(resolveTheme("ocean").value, "ocean");
  assert.equal(resolveTheme(undefined).value, "honey");
  assert.equal(resolveTheme("not-a-theme").value, "honey");
});

test("repeated page blocks render their own content and retain their keys", () => {
  const source = fs.readFileSync(
    path.join(__dirname, "../src/components/ComponentLoader.tsx"),
    "utf8",
  );
  const compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  const componentModule = { exports: {} };
  const mockRequire = (name) => {
    if (name.startsWith(".")) {
      return { __esModule: true, default: ({ content }) => React.createElement("span", null, content.title) };
    }
    return require(name);
  };
  new Function("require", "module", "exports", compiled)(
    mockRequire,
    componentModule,
    componentModule.exports,
  );
  const ComponentLoader = componentModule.exports.default;
  const blocks = [
    { _type: "basicHero", _key: "first", title: "First" },
    { _type: "basicHero", _key: "second", title: "Second" },
  ];
  const result = ComponentLoader({ components: blocks });
  assert.deepEqual(result.props.children.map((child) => child.key), ["first", "second"]);
  assert.equal(renderToStaticMarkup(result), "<span>First</span><span>Second</span>");
});
