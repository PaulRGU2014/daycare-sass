const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const ts = require("typescript");
const { parse, evaluate } = require("groq-js");
const { getLanguage } = require("../src/site/language.ts");

const source = fs.readFileSync(path.join(__dirname, "../src/sanity/schoolContent.ts"), "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS },
}).outputText;
const loaded = { exports: {} };
let documents = [];
const sanityFetch = async ({ query, params }) => {
  const tree = parse(query);
  return (await evaluate(tree, { dataset: documents, params })).get();
};
new Function("require", "module", "exports", compiled)(
  (name) => name === "./client" ? { sanityFetch } : require(name),
  loaded,
  loaded.exports,
);
const { getSchoolPage, getSchoolNavigation } = loaded.exports;

test("language preference accepts Spanish and defaults to English", () => {
  assert.equal(getLanguage("es"), "es");
  assert.equal(getLanguage("en"), "en");
  assert.equal(getLanguage(undefined), "en");
  assert.equal(getLanguage("invalid"), "en");
});

test("page and navigation queries select Spanish and fall back to legacy English", async () => {
  documents = [
    { _id: "english", _type: "pages", page_url: { current: "/" }, page_title: "Hello" },
    { _id: "spanish", _type: "pages", language: "es", page_url: { current: "/" }, page_title: "Hola" },
    { _id: "header", _type: "header", menu_name: "English menu" },
    { _id: "header-es", _type: "header", language: "es", menu_name: "Menú" },
    { _id: "footer", _type: "footer", footer_title: "English footer" },
  ];
  assert.equal((await getSchoolPage("/", "es")).page_title, "Hola");
  assert.equal((await getSchoolPage("/", "en")).page_title, "Hello");
  const spanishNavigation = await getSchoolNavigation("es");
  assert.equal(spanishNavigation.header.menu_name, "Menú");
  assert.equal(spanishNavigation.footer.footer_title, "English footer");
  documents = documents.filter((document) => document._id !== "spanish");
  assert.equal((await getSchoolPage("/", "es")).page_title, "Hello");
  assert.equal(await getSchoolPage("/missing", "es"), null);
});

test("page URL is unique per language, including legacy documents and drafts", async () => {
  const schemaSource = fs.readFileSync(
    path.join(__dirname, "../../cms/src/sanity/schemaTypes/pages.ts"),
    "utf8",
  );
  const schemaCode = ts.transpileModule(schemaSource, {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText;
  const schemaModule = { exports: {} };
  new Function("require", "module", "exports", schemaCode)(
    (name) => name === "sanity" ? { defineField: (v) => v, defineType: (v) => v } : require(name),
    schemaModule,
    schemaModule.exports,
  );
  const field = schemaModule.exports.pages.fields.find((item) => item.name === "page_url");
  const client = {
    withConfig: () => client,
    fetch: async (query, params) => (await evaluate(parse(query), { dataset: documents, params })).get(),
  };
  const check = (id, language) => field.options.isUnique("/", {
    document: { _id: id, language },
    getClient: () => client,
  });
  documents = [
    { _id: "english", _type: "pages", page_url: { current: "/" } },
    { _id: "drafts.english", _type: "pages", page_url: { current: "/" } },
    { _id: "spanish", _type: "pages", language: "es", page_url: { current: "/" } },
  ];
  assert.equal(await check("english", "en"), true);
  assert.equal(await check("spanish", "es"), true);
  assert.equal(await check("other", "en"), false);
  assert.equal(await check("other", "es"), false);
});
