// Agents follow the docs to the letter, so their example has to be a map Hunch will run and
// the rules they state have to be the ones the page and the demo keep.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";
import { renderDocs } from "../site/lib/docs.ts";

const markdown = readFileSync(new URL("../site/public/docs.md", import.meta.url), "utf8");
const example = markdown.match(/```html\n([\s\S]*?)\n```/)?.[1] ?? "";

test("the example is one offline file with valid script", () => {
    assert.ok(example.startsWith("<!doctype html>") && example.endsWith("</html>"));
    assert.doesNotMatch(example, /https?:|\bfetch\(|<link|src=|@import|innerHTML|localStorage/);
    new vm.Script(example.slice(example.indexOf("<script>") + 8, example.indexOf("</script>")));
});

test("the example uses only calls the docs describe", () => {
    const documented = new Set([...markdown.matchAll(/^\| `(?:await )?hunch\.(\w+)\(/gm)].map((match) => match[1]));
    assert.deepEqual([...documented].sort(), [
        "append", "collections", "lines", "links", "notes", "onChange", "onNotesChange",
        "prepend", "read", "replace", "search", "write",
    ]);
    for (const [, call] of example.matchAll(/\bhunch\.(\w+)\(/g)) assert.ok(documented.has(call), call);
});

test("the page has every section of the file, each with its own link", () => {
    const docs = renderDocs(markdown);
    const headings = [...markdown.replace(/```[\s\S]*?```/g, "").matchAll(/^## (.+)$/gm)].map((match) => match[1]);
    assert.deepEqual(docs.sections.map((section) => section.title), headings);
    assert.equal(new Set(docs.sections.map((section) => section.id)).size, headings.length);
    for (const { id } of docs.sections) assert.ok(docs.html.includes(`id="${id}"`));
    assert.ok(docs.html.includes("&lt;!doctype html&gt;"));
});
