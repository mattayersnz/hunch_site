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
    test(`${name} has no email address on it, and every section has its own link`, () => {
        const page = renderDocs(read(name));
        assert.doesNotMatch(page.html, /mailto:|@hunch/);
        assert.ok(page.sections.length > 3);
        assert.equal(new Set(page.sections.map((section) => section.id)).size, page.sections.length);
    });
}

test("the privacy policy names who runs the contact form, and links to it", () => {
    assert.match(read("privacy"), /Formspree/);
    assert.match(read("privacy"), /\(\/support#contact\)/);
    assert.match(readFileSync(new URL("../site/app/contact-form.tsx", import.meta.url), "utf8"), /https:\/\/formspree\.io\//);
});
