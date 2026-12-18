import { readFileSync } from "node:fs";
import { join } from "node:path";
import { NoteMapDemo } from "./note-map-demo";
import { Pages } from "./pages";

const appStoreUrl = "https://apps.apple.com/nz/app/hunch/id6737346341";

// Read while the page is built. The demo runs these two files as they are.
const example = (name: string) => readFileSync(join(process.cwd(), "public", "maps", name), "utf8");

const steps = [
    {
        title: "Write a note",
        body: "A few rough lines are enough. It’s a plain Markdown file.",
    },
    {
        title: "Give it an HTML page",
        body: "Type /map and describe what you want to see. An AI agent writes the HTML file, or you can write it yourself.",
    },
    {
        title: "Use them together",
        body: "The page is built from the note’s own words. Drag, tick or type on the page, and the note changes. Edit the note, and the page changes.",
    },
];

export default function Home() {
    return (
        <main>
            <section className="hero" aria-labelledby="hero-title">
                <div className="heroCopy">
                    <p className="eyebrow">Hunch</p>
                    <h1 id="hero-title">Creative work depends on what you can feel.</h1>
                    <p className="heroIntro">
                        Hunch is a notes app for Mac and iPhone where a note can have its own HTML
                        page. Make the page into anything that helps you see the idea. The two are
                        linked, so when you move something on the page, the note changes too.
                    </p>
                    <a className="appStoreLink" href={appStoreUrl} aria-label="Download Hunch on the App Store">
                        <img src="/app-store-badge.svg" alt="Download on the App Store" width="120" height="40" />
                    </a>
                </div>

                <NoteMapDemo exampleNote={example("studio.md")} mapHtml={example("studio.html")} />
            </section>

            <section className="section" aria-labelledby="how-title">
                <h2 id="how-title">How it works</h2>
                <ol className="steps">
                    {steps.map((step, index) => (
                        <li key={step.title}>
                            <span className="stepNumber" aria-hidden="true">{index + 1}</span>
                            <h3>{step.title}</h3>
                            <p>{step.body}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="section" aria-labelledby="pages-title">
                <h2 id="pages-title">The page can be anything</h2>
                <p className="sectionText">
                    It’s HTML, so it can look and work however you like. Try one, notice how you
                    respond, and ask for another when it stops helping. An agent can write the
                    file. Only you can feel what’s right.
                </p>
                <Pages />
            </section>

            <section className="section" aria-labelledby="app-title">
                <h2 id="app-title">Your notes stay yours</h2>
                <p className="sectionText">
                    Notes and their pages are plain files in a folder you choose, with no account.
                    A page works offline, and can only read or change its own note, once you allow
                    it. Agents run on Apple Intelligence, or on Claude Code, Codex or Antigravity
                    on your Mac, and Hunch asks before one sends your notes off your device.
                </p>
            </section>

            <footer>
                <span>🇳🇿 Designed and built by Matt Ayers</span>
                <nav aria-label="More about Hunch">
                    <a href="/docs">Docs for agents</a>
                    <a href="/support">Support</a>
                    <a href="/privacy">Privacy</a>
                </nav>
            </footer>
        </main>
    );
}
