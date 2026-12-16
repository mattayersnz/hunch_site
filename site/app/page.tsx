import { readFileSync } from "node:fs";
import { join } from "node:path";
import { NoteMapDemo } from "./note-map-demo";

const appStoreUrl = "https://apps.apple.com/nz/app/hunch/id6737346341";

// Read while the page is built. The demo runs the same two files it offers for download.
const example = (name: string) => readFileSync(join(process.cwd(), "public", "maps", name), "utf8");

const steps = [
    {
        number: "01",
        title: "Write what you notice",
        body: "A note is plain Markdown. A few words are enough to hold something you can’t explain yet, so you can come back to it.",
    },
    {
        number: "02",
        title: "See it another way",
        body: "A map is an HTML page made for that one note: a board, a timeline, or options you move closer and further away. Ask an agent for one, or write your own.",
    },
    {
        number: "03",
        title: "Notice how you respond",
        body: "Move something. Does it feel right there, or does it bother you? What you change on the map is saved in the note, so your sense of it builds over time.",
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
                        Intuition is a sense you have in your body, often before you can
                        explain it. Hunch is a notes app that helps you form it, with notes
                        to write in and pages to look at and move around.
                    </p>
                    <nav className="heroLinks" aria-label="On this page">
                        <a className="textLink textLinkDown" href="#idea">The idea</a>
                        <a className="textLink textLinkDown" href="#files">Notes and maps</a>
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
                        It might be a pull towards one design, or an unease about another that
                        you can’t put into words. That bodily sense guides creative work from
                        the first idea to the last decision, and it grows with attention.
                    </p>
                </div>
            </section>

            <section className="split" id="files" aria-labelledby="files-title">
                <div className="splitColumns">
                    <div>
                        <p className="eyebrow">Notes and maps</p>
                        <h2 id="files-title">A note can’t feel.<br />It can prompt you to.</h2>
                    </div>
                    <div className="splitBody">
                        <p>
                            Nothing on a screen is a felt sense. But put an idea in front of
                            you, in words or in a shape you can move, and you respond to it. So
                            a note in Hunch can be two files: Markdown for the words, and an
                            HTML map for seeing them in whatever shape helps.
                        </p>
                    </div>
                </div>
                <ol className="steps">
                    {steps.map((step) => (
                        <li key={step.number}>
                            <span className="stepNumber">{step.number}</span>
                            <h3>{step.title}</h3>
                            <p>{step.body}</p>
                        </li>
                    ))}
                </ol>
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
                    <a className="appStoreLink" href={appStoreUrl} aria-label="Download Hunch on the App Store">
                        <img src="/app-store-badge.svg" alt="Download on the App Store" width="120" height="40" />
                    </a>
                </div>
            </section>

            <footer>
                <span>🇳🇿 Designed and built by Matt Ayers</span>
            </footer>
        </main>
    );
}
