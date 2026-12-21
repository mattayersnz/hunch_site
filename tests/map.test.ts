// The docs link to the demo's map as an example, so it has to be a map Hunch will run: one offline
// file that uses only the documented API and leaves the rest of the note alone.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";
import { addMessage, messages, nextMessage } from "../site/lib/garden.ts";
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

const gardenHtml = read("garden.html");
const garden = read("garden.md");

interface Line { index: number; area: string; who: string; what: string; job: boolean; done: boolean; up: boolean }
interface Group { name: string; items: Line[] }
interface GardenRules {
    readLines: (text: string) => Line[];
    changeJob: (text: string, index: number, change: { done?: boolean; up?: boolean }) => string;
    group: (lines: Line[], way: "area" | "who") => Group[];
}

const gardenScript = gardenHtml.slice(gardenHtml.indexOf("<script>") + 8, gardenHtml.indexOf("// --- drawing"));
const gardenRules = vm.runInNewContext(`${gardenScript}; ({ readLines, changeJob, group })`) as GardenRules;
const linesIn = (text: string): Line[] => JSON.parse(JSON.stringify(gardenRules.readLines(text)));
const endings = (text: string) => [text, text.replaceAll("\n", "\r\n"), text.trimEnd()];

test("the garden's page reads every line, however the note ends its lines", () => {
    const written = garden.split("\n").filter((line) => /^(\[|\. |\/\/)/.test(line)).length;
    for (const text of endings(garden)) {
        const lines = linesIn(text);
        assert.equal(lines.length, written);
        assert.deepEqual(lines, linesIn(garden));
        assert.ok(lines.every((line) => line.who !== "Anyone"));
    }
    assert.deepEqual(linesIn(garden).filter((line) => line.up).map((line) => line.what),
        ["fix the tap by the gate", "ask Joan how she's doing", "decide what the day is really for"]);
    assert.equal(linesIn("[ ] no name").at(0)?.who, "Anyone");
});

test("both ways of grouping hold the same lines", () => {
    const lines = linesIn(garden);
    const held = (way: "area" | "who") => [...gardenRules.group(lines, way)].flatMap((group) => [...group.items]).map((line) => line.index).sort((a, b) => a - b);
    assert.deepEqual(held("area"), held("who"));
    assert.equal(held("area").length, lines.filter((line) => !line.up).length);
    assert.equal([...gardenRules.group(lines, "area")].length, 5);
    assert.equal([...gardenRules.group(lines, "who")].length, 6);
    // Bringing a job up, or putting it back, never moves the groups around.
    const names = (text: string) => [...gardenRules.group(linesIn(text), "who")].map((group) => group.name);
    for (const { index, up } of lines.filter((line) => line.job)) assert.deepEqual(names(gardenRules.changeJob(garden, index, { up: !up })), names(garden));
});

test("ticking a job or bringing it up changes only its own line, and undoes exactly", () => {
    for (const text of endings(garden)) {
        for (const { index, done, up } of linesIn(text).filter((line) => line.job)) {
            for (const [change, back] of [[{ done: !done }, { done }], [{ up: !up }, { up }]]) {
                const after = gardenRules.changeJob(text, index, change);
                assert.deepEqual(linesIn(after)[linesIn(text).findIndex((line) => line.index === index)], { ...linesIn(text).find((line) => line.index === index), ...change });
                after.split("\n").forEach((line, i) => { if (i !== index) assert.equal(line, text.split("\n")[i]); });
                assert.equal(gardenRules.changeJob(after, index, back), text);
            }
        }
    }
});

test("each message joins its area, and nothing else moves", () => {
    for (let text of endings(garden)) {
        const original = text.split("\n").map((line) => line.trim()), arrived: string[] = [];
        for (let next = nextMessage(text); next; next = nextMessage(text)) {
            text = addMessage(text, next);
            arrived.push(next.line);
            const line = linesIn(text).find(({ index }) => text.split("\n")[index].trim() === next?.line);
            assert.equal(line?.area, next.area);
        }
        assert.equal(arrived.length, messages.length);
        assert.deepEqual(text.split("\n").map((line) => line.trim()).filter((line) => !arrived.includes(line)), original);
        assert.ok(!text.includes("\r") || text.split("\n").slice(0, -1).every((line) => line.endsWith("\r")));
    }
});

test("a message whose area has gone is added at the end", () => {
    assert.equal(addMessage("# T\nhello\n", messages[0]), `# T\nhello\n${messages[0].line}\n`);
    assert.equal(addMessage("# T", messages[0]), `# T\n${messages[0].line}`);
});

test("the garden's page is offline, valid and uses only the documented API", () => {
    assert.doesNotMatch(gardenHtml.replace("http://www.w3.org/2000/svg", ""), /https?:|\bfetch\(|<link|src=|@import|innerHTML|localStorage/);
    new vm.Script(gardenHtml.slice(gardenHtml.indexOf("<script>") + 8, gardenHtml.indexOf("</script>")));
    const calls = new Set([...gardenHtml.matchAll(/hunch\.(\w+)/g)].map((match) => match[1]));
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
