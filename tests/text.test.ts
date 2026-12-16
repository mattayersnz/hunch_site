// The App Store and the app's Settings both link to these pages, and the privacy policy has
// to name everyone an agent can send notes to.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { renderDocs } from "../site/lib/docs.ts";

const read = (name: string) => readFileSync(new URL(`../site/content/${name}.md`, import.meta.url), "utf8");

test("the privacy policy names every company an agent can send notes to", () => {
    for (const company of ["Apple", "Anthropic", "OpenAI", "Google"]) assert.match(read("privacy"), new RegExp(`\\| ${company}\\b`));
});

for (const name of ["privacy", "support"]) {
    test(`${name} says how to get in touch, and every section has its own link`, () => {
        const page = renderDocs(read(name));
        assert.ok(page.html.includes('href="mailto:matt@hunch.tech"'));
        assert.ok(page.sections.length > 3);
        assert.equal(new Set(page.sections.map((section) => section.id)).size, page.sections.length);
    });
}
