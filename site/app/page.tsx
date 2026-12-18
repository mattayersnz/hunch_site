import { readFileSync } from "node:fs";
import { join } from "node:path";
import { CopyDocsLink } from "./copy-docs-link";
import { NoteMapDemo } from "./note-map-demo";
import { Shapes } from "./shapes";
import { Uses } from "./uses";

const appStoreUrl = "https://apps.apple.com/nz/app/hunch/id6737346341";

// Read while the page is built. The demo runs the same two files it offers for download.
const example = (name: string) => readFileSync(join(process.cwd(), "public", "maps", name), "utf8");

const files = [
    {
        label: "Markdown .md",
        title: "For finding the words",
        body: "A few rough words are enough to hold a feeling you can’t explain yet.",
        points: [
            "Write it down before it fades, without having to justify it.",
            "End a line with ! and it joins every other line you’ve marked, in one Focus view.",
            "Come back later and notice what still pulls you, and what doesn’t.",
        ],
    },
    {
        label: "HTML .html",
        title: "For seeing it and moving it",
        body: "A map is a page made for that one note, in whatever shape helps you see it.",
        points: [
            "See what a line of text can’t show, like a distance, a size or a place.",
            "Drag, tick or type on the map, and the change is saved in the note.",
            "Ask for a different shape when this one stops helping.",
        ],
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
                        Much of that feeling is beyond words, so Hunch is a notes app that isn’t
                        limited to text.
                    </p>
                    <p className="heroIntro">
                        Start with a note. Then connect it to an HTML page, where you can
                        visualise the idea any way you like, move things around, and notice how
                        you respond as it takes shape.
                    </p>
                    <a className="appStoreLink" href={appStoreUrl} aria-label="Download Hunch on the App Store">
                        <img src="/app-store-badge.svg" alt="Download on the App Store" width="120" height="40" />
                    </a>
                    <nav className="heroLinks" aria-label="On this page">
                        <a className="textLink textLinkDown" href="#idea">The idea</a>
                        <a className="textLink textLinkDown" href="#files">Why maps</a>
                        <a className="textLink textLinkDown" href="#uses">When it helps</a>
                        <a className="textLink textLinkDown" href="#app">The Hunch app</a>
                    </nav>
                </div>

                <NoteMapDemo exampleNote={example("studio.md")} mapHtml={example("studio.html")} />
            </section>

            <section className="split splitColumns" id="idea" aria-labelledby="idea-title">
                <div>
                    <p className="eyebrow">The idea</p>
                    <h2 id="idea-title">A hunch is felt before it is said.</h2>
                </div>
                <div className="splitBody">
                    <p>
                        Intuition is a sense you have in your body: a pull towards one design,
                        or an unease about another that you can’t put into words. It’s hard to
                        notice while the idea is only in your head. Put the idea in front of
                        you, and you respond to it.
                    </p>
                </div>
            </section>

            <section className="split" id="files" aria-labelledby="files-title">
                <div className="splitColumns">
                    <div>
                        <p className="eyebrow">Why maps</p>
                        <h2 id="files-title">A note gives a hunch words.<br />A map gives it a shape.</h2>
                    </div>
                    <div className="splitBody">
                        <p>
                            A note is a simple, powerful way to meet your intuition about a
                            situation, an idea or a decision. You write a line, read it back, and
                            notice whether it feels true.
                        </p>
                        <p>
                            But a note can only show you words, one line under another. So in
                            Hunch a note can have a map: an HTML page linked to it, which can look
                            like anything. Each new way of seeing the idea gives you something new
                            to respond to.
                        </p>
                    </div>
                </div>
                <ul className="files">
                    {files.map((file) => (
                        <li key={file.label}>
                            <span className="fileLabel">{file.label}</span>
                            <h3>{file.title}</h3>
                            <p>{file.body}</p>
                            <ul>
                                {file.points.map((point) => <li key={point}>{point}</li>)}
                            </ul>
                        </li>
                    ))}
                </ul>
                <Shapes />
            </section>

            <section className="split" id="uses" aria-labelledby="uses-title">
                <div className="splitColumns">
                    <div>
                        <p className="eyebrow">When it helps</p>
                        <h2 id="uses-title">Try it when you’re stuck.</h2>
                    </div>
                    <div className="splitBody">
                        <p>
                            Start with a few lines in a note. Then ask an agent for a map in the
                            shape you need, or write the HTML yourself.
                        </p>
                    </div>
                </div>
                <Uses />
            </section>

            <section className="split splitColumns" aria-labelledby="ai-title">
                <div>
                    <p className="eyebrow">Where AI fits</p>
                    <h2 id="ai-title">Let an agent make the map.<br />The sensing is yours.</h2>
                </div>
                <div className="splitBody">
                    <p>
                        A language model has no body, so it can’t feel what you feel about the
                        work. It can give you something to respond to. Describe how you want to
                        see a note and an agent builds the map, using Apple Intelligence on your
                        device or Claude Code, Codex or Antigravity on your Mac.
                    </p>
                    <p className="agentDocs">
                        Using another agent? Give it <a href="/docs">the docs</a>. They cover what
                        a map can do and where to save it.
                    </p>
                    <CopyDocsLink />
                </div>
            </section>

            <section className="split splitColumns" id="app" aria-labelledby="app-title">
                <div>
                    <p className="eyebrow">The Hunch app</p>
                    <h2 id="app-title">Plain files, in a folder you choose.</h2>
                </div>
                <div className="splitBody">
                    <p>
                        Hunch is a Markdown editor for Mac and iPhone. Notes and maps stay
                        together in your folder, with no account. Maps run offline, and can
                        read or change only their own note, once you allow it.
                    </p>
                </div>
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
