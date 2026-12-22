# Making an HTML page for a Hunch note

Instructions for an AI agent, or a person, writing an HTML page that Hunch can open.

Hunch is a Markdown notes app for Mac and iPhone. A note can have an **HTML page** of its own, made for that one note, that shows its words in a shape you can see and change. The Markdown file holds the data. The page reads it, and writes back to it.

HTML pages need Hunch 19.4.0 or later.

## The short version

1. Read the note first, and ask what the person wants to see or do if they haven’t said.
2. Write one self-contained HTML file. No network, no external files.
3. Save it as `.hunch/html/<note name>.html` in the same folder as the note.
4. Get the note’s text from `hunch.read()` when the page runs. Never copy the note into the HTML.
5. Save with `hunch.write(newText, original)`, changing only the lines you mean to change.
6. The page fills the window, with buttons over its top corners. [Keep those clear](#filling-the-window).
7. Tell the person how to open it: open the note in Hunch, press the switch beside the menu (⌘E on Mac), then choose Allow.

## Where to save it

A collection is a flat folder of `.md` files. Its HTML pages live in a hidden folder inside it.

```text
Notes/
  Studio move.md
  .hunch/
    html/
      Studio move.html
```

- Match the note’s filename exactly, including spaces and capitals. Only the extension changes.
- Create `.hunch/html/` if it isn’t there.
- One note has one page. If a page already exists, change it only when the person asks, and keep a copy of the old one.
- Use a regular file. Hunch won’t follow a symbolic link.
- If the note is renamed, rename its page to match.
- Leave everything else in `.hunch/` alone.

If you can’t write files, give the person the whole HTML document and tell them this path.

## What a page can do

- Show the note as a board, a timeline, a chart, a drawing, a form, or anything else HTML, CSS, SVG, canvas and JavaScript can draw.
- Let the person drag, tick, type, sort and filter.
- Save what they change into the note, as ordinary Markdown.
- Update itself when the note changes.

## What a page can’t do

Hunch runs the page offline in a sandbox. A trusted page can read and edit notes in all open collections, including collections opened later. Older approvals cover just the paired note until the person grants wider access.

| Not available | Do this instead |
| --- | --- |
| Network requests, CDNs, web fonts, remote images | Put all CSS and JavaScript inline. Use system fonts. Embed images as `data:` URLs or draw them with SVG. |
| `localStorage`, cookies, IndexedDB | Keep anything worth keeping in the note. |
| `alert`, `confirm`, `prompt`, new windows | Show messages and questions in the page. |
| Links to other pages, iframes, submitting a form to a URL | Stay on one page. `#anchors` work, and so does a form handled with `preventDefault()`. |
| Filesystem paths and arbitrary files | Use the note handles Hunch supplies. |

## Filling the window

The page fills the whole window, up to its top edge. Buttons sit over its top corners and stay there while the page scrolls:

- **Top right:** Hunch’s switch, which returns to the note, and its menu.
- **Top left, on Mac:** the close, minimise and zoom buttons (the traffic lights). iPhone and iPad have nothing there.

Hunch sets three CSS lengths on the root element before the page loads. Use them instead of fixed numbers, which differ between devices.

| Property | What it measures | Mac | iOS |
| --- | --- | --- | --- |
| `--hunch-top` | Height of both corners | `56px` | `60px` |
| `--hunch-left` | Width of the top left corner | `86px` | `0px` |
| `--hunch-right` | Width of the top right corner | `104px` | `124px` |

Always give a `0px` fallback. In Hunch 19.5.2 and earlier the page starts below the buttons and these lengths aren’t set.

Let backgrounds, canvases and pictures run right to the top. Keep text and controls clear in one of two ways.

**Start below the corners.** This suits most pages, and a sidebar down the left.

```css
body { padding-top: max(24px, var(--hunch-top, 0px)); }
```

**Put a header between them**, so it reads as the window’s toolbar. At 64px tall with centred items, it lines up with the buttons on Mac. On a phone, leave room for only a short title and put tabs on a second row.

```css
header {
  display: flex; align-items: center; box-sizing: border-box; height: 64px;
  padding-left: max(20px, var(--hunch-left, 0px));
  padding-right: max(20px, var(--hunch-right, 0px));
}
```

- Check everything that can reach a top corner, including sticky headers, drawers, full-height dialogs and their close buttons.
- On a map or canvas that pans, keep the starting view’s labels and pins out of the corners.
- Don’t draw your own window buttons, menu or switch back to the note, and don’t add an empty band across the top to hold Hunch’s.
- On Mac, dragging empty space in the top 40px moves the window. Start panning and drag handles lower than that. Links, buttons, form fields and labels there still work. Anything else clickable needs `role="button"` or `cursor: pointer`.
- On iPhone and iPad the page’s background also runs behind the status bar and the home indicator, while its content starts clear of them. Give `html` a background colour so those strips match. With `viewport-fit=cover` the content runs behind them too, so add `env(safe-area-inset-top)` to `--hunch-top` and keep controls above `env(safe-area-inset-bottom)`.

## The API

Hunch adds `window.hunch` before your first script runs. It isn’t there in an ordinary browser, so check for it.

| Call | What it does |
| --- | --- |
| `await hunch.read()` | Returns the paired note as a string. Hunch asks for permission if needed. |
| `await hunch.write(text, original)` | Replaces the whole note, only if it still matches `original` exactly. Returns the saved text. |
| `await hunch.lines(text)` | Reads Markdown the way Hunch does and returns one row per line. Changes nothing. Call `read()` first. |
| `await hunch.append(text)` | Adds text to the end of the note. Include your own line breaks. |
| `await hunch.prepend(text)` | Adds text at the very start, above the title. You rarely want this. |
| `await hunch.replace(before, after)` | Replaces the first exact match of `before`. Fails if there isn’t one. |
| `hunch.onChange(fn)` | Calls `fn(text)` each time the note changes, including after your own saves. Returns a function that stops it. Not async. |

`original` is optional in `write`. Without it, Hunch compares against the last text you read or saved. Pass it whenever time may have passed since you read the note.

Wait for each call to finish before starting the next.

### Working with multiple notes

Available in Hunch 19.5.6 and later. Check for `hunch.notes` before using these methods.

The original methods above still target the paired note. These calls use the
open collections. No wikilinks are required.

| Call | Result |
| --- | --- |
| `await hunch.collections()` | Open collections with `id` and `name`. |
| `await hunch.notes()` | Indexed Markdown notes, including the paired note. |
| `await hunch.search("Beacon")` | Notes matching a filename or line of Markdown. |
| `await hunch.links()` | Existing notes linked directly from the paired note. |
| `hunch.onNotesChange(refresh)` | Run `refresh` after index changes. Returns an unsubscribe function. |

Pass `{collection: collection.id}` to notes or links, or as the second argument
to search. Each note has an opaque `id` for this loaded page, `title` (filename
without extension), `collection` (display name), `collectionId`, `primary`
and `modified` (milliseconds since 1970). Distinguish duplicate names by ID.

Use `await note.read()`, `await note.write(updated, original)`,
`await note.append(text)` and `await note.replace(before, after)`. The last
two read fresh text first. Subscribe with `const stop = note.onChange(render)`
to receive the new text when that note changes. Call `stop()` when done.

One click, tap or drop allows one immediate edit to another note. Start the
save within one second or Hunch rejects it with `interactionRequired`.
Never write on load, on a timer or in a refresh callback. Re-read on conflict
and let the person decide. Closing a collection makes its notes unavailable.

### Rows from `hunch.lines`

| Field | Meaning |
| --- | --- |
| `index` | The line’s position, starting at 0. Matches `text.split("\n")`. |
| `raw` | The line exactly as written. |
| `text` | The line’s words, without its marks. |
| `kind` | `title`, `section`, `label`, `bullet`, `ordered`, `task`, `dialogue`, `comment`, `property`, `prose`, `blank`, `rule`, `fence` or `code`. |
| `section` | The heading the line sits under, or an empty string. |
| `done` | Tasks only. `true` or `false`. |
| `toggled` | Tasks only. The line with its tick switched, ready to write back. |

Use `lines` rather than your own patterns. People can change how Hunch spells a task, a bullet or a comment, and `lines` follows their settings.

### When a call fails

Every call can reject. Catch it and tell the person in the page.

| Message | Meaning | What to do |
| --- | --- | --- |
| `denied` | The person didn’t allow access. | Say the page needs permission. They can reopen the note to be asked again. |
| `interactionRequired` | Editing another note needs a fresh action. | Offer a button that starts one save immediately. |
| `conflict` | The note changed since you read it. | Read it again and redraw. Let the person repeat the change. Never save the old text over the new. |
| `unavailable` | The note isn’t open, or is being saved. | Ask them to try again. |
| `saveFailed` | The file couldn’t be written. | Say it wasn’t saved. Keep what they typed. |

## How a note is written

These are Hunch’s defaults. A person can change most of them in Settings.

```markdown
# Studio move

🔥 Next
[ ] call the landlord
[x] measure the room
. a bullet
.. a nested bullet
:budget: 400 a week
this matters today !
// a comment
[words in square brackets are another voice]
See [[Another note]]
```

- `# Title` on the first line is the note’s filename. Don’t change it.
- A line that starts with an emoji opens a section.
- A line in square brackets is dialogue: something the writer heard from another voice. Never reword, merge or invent these.
- Other agents sign their comments, as in `// Name: text`. Leave those alone.

If you want to store something new, such as a position or a rating, put it at the end of the line it belongs to, in words a person can read and type. Hunch’s own near and far page writes `. a small studio by the river :: near`.

## Rules for a good page

**Keep the note safe**

- Change only the lines the person acted on. Leave every other character as it was.
- Split on `"\n"` and join with `"\n"`. Some notes have `\r\n` line endings, and this keeps them.
- Don’t write when the page loads. Write only when the person does something.
- Put note text on the page with `textContent` or a form field’s `value`. Never use `innerHTML` or `eval` with it.

**Make it work everywhere**

- It runs in WebKit, on Mac and iPhone. Design for a 375px wide screen as well as a desktop window.
- Support light and dark with `color-scheme: light dark`.
- Anything you can drag should also work with a tap or the keyboard.
- Handle an empty note, a long note, and lines you don’t recognise.

**Help the person notice**

Hunch is for forming intuition, the sense you have in your body about a piece of work. The page gives someone something to respond to. It doesn’t decide for them.

- Answer one question with one shape. Which of these pulls me? What am I avoiding? What keeps coming back?
- Let them move things and see the result straight away.
- Don’t score, rank or summarise how they feel. Leave the conclusion to them.

## A complete page

This shows the note’s tasks, open and done, and saves each tick. Save it as `.hunch/html/<note name>.html`.

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tasks</title>
<style>
:root { color-scheme: light dark; }
* { box-sizing: border-box; }
body { max-width: 760px; margin: auto; padding: 24px; padding-top: max(24px, var(--hunch-top, 0px)); font: 16px/1.5 system-ui; }
main { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; }
h2 { font-size: 14px; }
label { display: flex; gap: 10px; padding: 12px; margin-bottom: 8px; border: 1px solid GrayText; border-radius: 10px; }
</style>
</head>
<body>
<h1>Tasks</h1>
<p id="status" role="status"></p>
<p id="empty" hidden>Add a task to the note, such as “[ ] call Sam”.</p>
<main>
  <section><h2>Open</h2><div id="open"></div></section>
  <section><h2>Done</h2><div id="done"></div></section>
</main>
<script>
const statusLine = document.getElementById("status");
const say = text => { statusLine.textContent = text; };
let drawing = 0;

async function render(text) {
  const turn = ++drawing;
  const rows = await hunch.lines(text);
  if (turn !== drawing) return; // A newer change arrived first.
  const tasks = rows.filter(row => row.kind === "task");
  document.querySelector("h1").textContent = rows.find(row => row.kind === "title")?.text || "Tasks";
  for (const done of [false, true]) {
    const items = tasks.filter(row => row.done === done).map(row => taskRow(row, text));
    document.getElementById(done ? "done" : "open").replaceChildren(...items);
  }
  document.getElementById("empty").hidden = tasks.length > 0;
}

function taskRow(row, original) {
  const label = document.createElement("label");
  const box = document.createElement("input");
  box.type = "checkbox";
  box.checked = row.done;
  box.onchange = async () => {
    box.disabled = true;
    const lines = original.split("\n");
    lines[row.index] = row.toggled;
    try {
      await render(await hunch.write(lines.join("\n"), original));
      say("");
    } catch (error) {
      say("Not saved. " + problem(error));
      try { await render(await hunch.read()); } catch { box.disabled = false; }
    }
  };
  label.append(box, row.text);
  return label;
}

function problem(error) {
  const message = String(error?.message ?? error);
  if (message.includes("conflict")) return "The note changed. Here is the latest.";
  if (message.includes("denied")) return "This page needs permission to read the note.";
  return message;
}

async function start() {
  if (!window.hunch) return say("Open this page in Hunch.");
  try {
    await render(await hunch.read());
    hunch.onChange(text => render(text).catch(error => say(problem(error))));
  } catch (error) {
    say(problem(error));
  }
}
start();
</script>
</body>
</html>
```

For a page with dragging and keyboard control, see [studio.html](https://hunch.tech/maps/studio.html) and its note, [studio.md](https://hunch.tech/maps/studio.md).

## Before you finish

- The file is in `.hunch/html/` and its name matches the note.
- It contains no `http://` or `https://` resources.
- Nothing sits under the buttons in the top corners, at desktop and phone widths, with any drawer or dialog open.
- It works when the note is empty, and when permission is refused.
- Making a change and then looking at the Markdown shows only that line changed.
- Editing the Markdown and going back to the page shows the new words.

Then tell the person:

1. Open the note in Hunch and press the switch beside the menu, or ⌘E on Mac.
2. Review unfamiliar HTML before allowing access. Trust lets the page read and edit notes in every open collection.
3. Hunch trusts pages requested with `/html` on this device. An `/html update` keeps existing trust. External HTML changes require fresh approval. Choose **Revoke HTML page access** in the note menu to withdraw it.

A full reference for the person’s own version of Hunch is in `.hunch/README.md`, in the same folder as their notes. If it disagrees with this page, follow that file.
