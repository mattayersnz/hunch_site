// The docs link to the demo's map as an example, so it has to be a map Hunch will run: one offline
// file that uses only the documented API and leaves the rest of the note alone.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";
import { answer, mapDocument } from "../site/lib/hunch-shim.ts";

const read = (name: string) => readFileSync(new URL(`../site/public/maps/${name}`, import.meta.url), "utf8");
const html = read("studio.html");
const note = read("studio.md");

interface Option { index: number; name: string; place: string }
interface MapRules {
    readOptions: (text: string) => Option[];
    placeOption: (text: string, index: number, place: string) => string;
}

const script = html.slice(html.indexOf("<script>") + 8, html.indexOf("// --- drawing"));
const rules = vm.runInNewContext(`${script}; ({ readOptions, placeOption })`) as MapRules;
const options = (text: string): Option[] => JSON.parse(JSON.stringify(rules.readOptions(text)));

test("the note lists three directions and where each one feels", () => {
    assert.deepEqual(options(note).map(({ name, place }) => [name, place]), [
        ["the small room by the river", "near"],
        ["a desk in someone else's office", "far"],
        ["keep working from home", "middle"],
    ]);
});

test("the note's name is its title, so the downloaded pair matches in Hunch", () => {
    assert.ok(note.startsWith("# Where the studio goes next\n"));
});

test("moving one changes its own line and nothing else", () => {
    for (const text of [note, note.replaceAll("\n", "\r\n"), note.trimEnd()]) {
        for (const { index } of options(text)) {
            const before = text.split("\n");
            const after = rules.placeOption(text, index, "far").split("\n");
            assert.equal(after.length, before.length);
            before.forEach((line, i) => { if (i !== index) assert.equal(after[i], line); });
            assert.equal(options(after.join("\n")).find((option) => option.index === index)?.place, "far");
        }
    }
});

test("a line nobody has placed starts far away, and placing it keeps its words", () => {
    const [option] = options("# T\n. a boat $& 🪴");
    assert.deepEqual(option, { index: 1, name: "a boat $& 🪴", place: "far" });
    assert.equal(rules.placeOption("# T\n. a boat $& 🪴", 1, "near"), "# T\n. a boat $& 🪴 :: near");
});

test("the map is offline and uses only the documented API", () => {
    assert.doesNotMatch(html, /https?:|\bfetch\(|<link|src=|@import|innerHTML/);
    const calls = new Set([...html.matchAll(/hunch\.(\w+)/g)].map((match) => match[1]));
    assert.deepEqual([...calls].sort(), ["onChange", "read", "write"]);
});

const weekHtml = read("week.html");
const week = read("week.md");

interface Hours { index: number; name: string; hours: number }
interface WeekRules {
    readHours: (text: string) => Hours[];
    setHours: (text: string, index: number, hours: number) => string;
}

const weekScript = weekHtml.slice(weekHtml.indexOf("<script>") + 8, weekHtml.indexOf("// --- drawing"));
const weekRules = vm.runInNewContext(`${weekScript}; ({ readHours, setHours })`) as WeekRules;
const hoursIn = (text: string): Hours[] => JSON.parse(JSON.stringify(weekRules.readHours(text)));

test("the week's page reads each line's hours, and changes only that line's number", () => {
    assert.deepEqual(hoursIn(week).map(({ name, hours }) => [name, hours]), [["drawing", 6], ["meetings", 11], ["walking", 3], ["email", 8]]);
    for (const text of [week, week.replaceAll("\n", "\r\n"), week.trimEnd()]) {
        for (const { index, hours } of hoursIn(text)) {
            const after = weekRules.setHours(text, index, 14);
            const expected = text.split("\n");
            expected[index] = expected[index].replace(`${hours}h`, "14h");
            assert.equal(after, expected.join("\n"));
            assert.equal(weekRules.setHours(after, index, hours), text);
        }
    }
});

test("the week's page is offline, valid and uses only the documented API", () => {
    assert.doesNotMatch(weekHtml, /https?:|\bfetch\(|<link|src=|@import|innerHTML|localStorage/);
    new vm.Script(weekHtml.slice(weekHtml.indexOf("<script>") + 8, weekHtml.indexOf("</script>")));
    const calls = new Set([...weekHtml.matchAll(/hunch\.(\w+)/g)].map((match) => match[1]));
    assert.deepEqual([...calls].sort(), ["onChange", "read", "write"]);
});

test("a stale write is refused and the note is kept", () => {
    const written = answer({ hunch: "write", id: 1, base: "a", text: "b" }, "a");
    assert.deepEqual(written, { reply: { hunch: "reply", id: 1, text: "b" }, note: "b" });
    const stale = answer({ hunch: "write", id: 2, base: "a", text: "c" }, "b");
    assert.deepEqual(stale, { reply: { hunch: "refused", id: 2, reason: "conflict" }, note: "b" });
});

test("the page adds the API without changing the map", () => {
    const page = mapDocument(html);
    assert.ok(page.includes("window.hunch ="));
    assert.ok(page.endsWith(html.slice(html.indexOf("<head>") + 6)));
    // Only a page that fills a window is told where its buttons are.
    assert.ok(!page.slice(0, page.indexOf("<script>")).includes("--hunch-top"));
    assert.ok(mapDocument(html, true).includes("--hunch-top:56px"));
});
