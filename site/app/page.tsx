import { readFileSync } from "node:fs";
import { join } from "node:path";
import { HunchWindow } from "./hunch-window";
import { LinkedDemo } from "./linked-demo";
import type { NotePair } from "./linked-note";
import { Pages } from "./pages";

const appStoreUrl = "https://apps.apple.com/nz/app/hunch/id6737346341";

// Read while the page is built. The demos run these files as they are.
function pair(file: string): NotePair {
    const read = (name: string) => readFileSync(join(process.cwd(), "public", "maps", name), "utf8");
    const markdown = read(`${file}.md`);
    return { name: markdown.split("\n")[0].replace(/^# /, ""), markdown, html: read(`${file}.html`) };
}

const garden = pair("garden");
const jobs = garden.markdown.split("\n").filter((line) => line.startsWith("["));
const kilobytes = (Buffer.byteLength(garden.markdown) / 1000).toFixed(1);

export default function Home() {
    return (
        <main>
            <section className="hero" aria-labelledby="hero-title">
                <div className="heroCopy">
                    <p className="eyebrow">Hunch</p>
                    <h1 id="hero-title">When your work gets too much for a note, give it a page.</h1>
                    <p className="heroIntro">
                        You work in Markdown files so they can connect to everything: your team, your
                        AI agents and your other apps. Then so much arrives that it’s hard to sense
                        what matters.
                    </p>
                    <p className="heroIntro">
                        Hunch is a notes app for Mac and iPhone that links an HTML page to a Markdown
                        file, so you can visualise the work in the way that makes sense for you. That
                        puts you at the centre: you engage with the work better, and your intuition,
                        your felt sense of what it needs, can guide you.
                    </p>
                    <a className="appStoreLink" href={appStoreUrl} aria-label="Download Hunch on the App Store">
                        <img src="/app-store-badge.svg" alt="Download on the App Store" width="120" height="40" />
                    </a>
                </div>
                <HunchWindow pair={garden} />
            </section>

            <section className="section" aria-labelledby="linked-title">
                <h2 id="linked-title">The note is a small database</h2>
                <p className="sectionText">
                    Each line of a Markdown file holds one piece of the work: a job, a name, a message.
                    The HTML page reads those lines, arranges them, and writes your changes back. So
                    the page can change shape as often as you like, and the work stays in one place.
                </p>
                <LinkedDemo pair={garden} />
            </section>

            <section className="section" aria-labelledby="pages-title">
                <h2 id="pages-title">Every project can have its own page</h2>
                <p className="sectionText">
                    Arrange each one in the way that makes sense to you. Type <code>/map</code> in
                    Hunch’s chat and say how you want to work with the note, and an AI agent writes
                    the HTML file. Or write it yourself. When it stops helping, ask for another.
                </p>
                <Pages />
            </section>

            <section className="section split" aria-labelledby="matters-title">
                <div>
                    <h2 id="matters-title">Take your time with what matters</h2>
                    <p className="sectionText">
                        In this garden, an agent can count that Joan did 9 of the last 12 jobs. Someone who
                        knows her can sense that she’s tired.
                    </p>
                    <p className="sectionText">
                        Good decisions come from staying with the important things long enough to
                        sense what they need. When the noise is out of the way, you can. An agent can
                        arrange the page, but what matters is yours to say.
                    </p>
                </div>
                <div className="quietNote" role="img" aria-label="The garden’s jobs, faded back so that one stands out: ask Joan how she’s doing.">
                    {jobs.map((line) => (
                        <p key={line} className={line.includes("ask Joan") ? "quietNoteLit" : undefined}>{line}</p>
                    ))}
                </div>
            </section>

            <section className="section split" aria-labelledby="files-title">
                <div>
                    <h2 id="files-title">Markdown keeps it open</h2>
                    <p className="sectionText">
                        It’s plain text, so it’s small, quick to read and easy to change. People,
                        scripts and AI agents can all work in the same file, in Hunch or any other app.
                        If you stop using Hunch, you still have everything.
                    </p>
                    <dl className="facts">
                        <div>
                            <dt>The name is the link</dt>
                            <dd>Give an HTML file the note’s name, put it in .hunch/html, and Hunch pairs them. Rename the note in Hunch and its page follows.</dd>
                        </div>
                        <div>
                            <dt>Small, and offline</dt>
                            <dd>The garden’s note is {kilobytes} KB. Hunch is about 16 MB on a Mac, and its pages run inside it, with no browser, server or account.</dd>
                        </div>
                        <div>
                            <dt>A page only sees its own note</dt>
                            <dd>Hunch asks before a page can read or change the note, and asks again if the page’s HTML changes.</dd>
                        </div>
                        <div>
                            <dt>You choose the agent</dt>
                            <dd>Use Apple Intelligence, or Claude Code, Codex or Antigravity on your Mac. Hunch asks before one sends your notes off your device.</dd>
                        </div>
                    </dl>
                </div>
                <div className="folder" role="img" aria-label={`In the Notes folder, ${garden.name}.md sits beside a hidden .hunch/html folder holding ${garden.name}.html.`}>
                    <p>Notes</p>
                    <p className="folderIn folderFile">{garden.name}<b>.md</b></p>
                    <p className="folderIn">.hunch / html</p>
                    <p className="folderIn folderDeep folderFile">{garden.name}<b>.html</b></p>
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
