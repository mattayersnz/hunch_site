import { readFileSync } from "node:fs";
import { join } from "node:path";
import { NoteMapDemo } from "./note-map-demo";
import { Uses } from "./uses";

const appStoreUrl = "https://apps.apple.com/nz/app/hunch/id6737346341";

// Read while the page is built. The demo runs these two files as they are.
const example = (name: string) => readFileSync(join(process.cwd(), "public", "maps", name), "utf8");

const steps = [
    {
        title: "Write a note",
        body: "A few rough lines are enough. Notes are plain Markdown.",
    },
    {
        title: "Ask for a map",
        body: "Type /map and say what you want to see. An AI agent makes the page, or you can write the HTML yourself.",
    },
    {
        title: "Notice how you respond",
        body: "Move things around. What you change on the map is saved in the note. An agent can’t feel what’s right. You can.",
    },
];

function AppStoreLink() {
    return (
        <a className="appStoreLink" href={appStoreUrl} aria-label="Download Hunch on the App Store">
            <img src="/app-store-badge.svg" alt="Download on the App Store" width="120" height="40" />
        </a>
    );
}

export default function Home() {
    return (
        <main>
            <section className="hero" aria-labelledby="hero-title">
                <div className="heroCopy">
                    <p className="eyebrow">Hunch</p>
                    <h1 id="hero-title">Creative work depends on what you can feel.</h1>
                    <p className="heroIntro">
                        Hunch is a notes app for Mac and iPhone. Write an idea down, then turn the
                        note into a map: a page where you can see the idea, move it around, and
                        notice what feels right.
                    </p>
                    <AppStoreLink />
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

            <section className="section" aria-labelledby="uses-title">
                <h2 id="uses-title">When it helps</h2>
                <Uses />
            </section>

            <section className="section" aria-labelledby="app-title">
                <h2 id="app-title">Your notes stay yours</h2>
                <p className="sectionText">
                    Notes and maps are plain files in a folder you choose, with no account. Maps
                    work offline. Agents run on Apple Intelligence, or on Claude Code, Codex or
                    Antigravity on your Mac, and Hunch asks before one sends your notes off your
                    device.
                </p>
                <AppStoreLink />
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
