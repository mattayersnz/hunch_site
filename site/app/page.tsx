import { readFileSync } from "node:fs";
import { join } from "node:path";
import { SwitchIcon } from "./hunch-icons";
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

const studio = pair("studio");
const week = pair("week");

export default function Home() {
    return (
        <main>
            <section className="hero" aria-labelledby="hero-title">
                <p className="appName"><img src="/hunch-icon.png" alt="" width="28" height="28" />Hunch</p>
                <h1 id="hero-title">Every note can have its own HTML page.</h1>
                <p className="lead">
                    Hunch is a notes app for Mac and iPhone. Write in Markdown, then press a switch
                    and the same window shows the note as a page, made for that one idea.
                </p>
                <a className="appStoreLink" href={appStoreUrl} aria-label="Download Hunch on the App Store">
                    <img src="/app-store-badge.svg" alt="Download on the App Store" width="120" height="40" />
                </a>
                <HunchWindow pair={studio} />
            </section>

            <section className="section" aria-labelledby="linked-title">
                <div className="sectionHead">
                    <h2 id="linked-title">Change one, and the other changes.</h2>
                    <p>
                        The words live in the Markdown file. The HTML page reads them from there and
                        saves back to the same lines. Drag a row of squares, or type a new number.
                    </p>
                </div>
                <LinkedDemo pair={week} />
            </section>

            <section className="section" aria-labelledby="make-title">
                <div className="sectionHead">
                    <h2 id="make-title">Ask for the page you need.</h2>
                </div>
                <ol className="steps">
                    <li>
                        <div className="stepPicture" aria-hidden="true">
                            <div className="pictureNote">
                                <b>{studio.name}</b>
                                <span>. the small room by the river</span>
                                <span>. a desk in someone else’s office</span>
                                <span>. keep working from home</span>
                            </div>
                        </div>
                        <h3>Write a note</h3>
                        <p>A few rough lines are enough.</p>
                    </li>
                    <li>
                        <div className="stepPicture" aria-hidden="true">
                            <div className="pictureChat"><b>/map</b> let me move these nearer or further away<i /></div>
                        </div>
                        <h3>Describe what you want to see</h3>
                        <p>Type /map in Hunch’s chat, and an AI agent writes the HTML file. Or write it yourself.</p>
                    </li>
                    <li>
                        <div className="stepPicture" aria-hidden="true">
                            <div className="pictureSwitch"><SwitchIcon page /></div>
                        </div>
                        <h3>Press the switch</h3>
                        <p>It appears in the corner of any note that has a page. On a Mac, ⌘E does the same.</p>
                    </li>
                </ol>
            </section>

            <section className="section" aria-labelledby="pages-title">
                <div className="sectionHead">
                    <h2 id="pages-title">The page can be anything.</h2>
                    <p>
                        Creative work depends on what you can feel. Try a page, notice how you respond,
                        and ask for another when it stops helping. An agent can write the file. Only
                        you can feel what’s right.
                    </p>
                </div>
                <Pages />
            </section>

            <section className="section files" aria-labelledby="files-title">
                <div>
                    <h2 id="files-title">Two files, in a folder you choose.</h2>
                    <div className="folder" role="img" aria-label={`In the Notes folder, ${studio.name}.md sits beside a hidden .hunch/html folder holding ${studio.name}.html.`}>
                        <p>Notes</p>
                        <p className="folderIn folderFile">{studio.name}<b>.md</b></p>
                        <p className="folderIn">.hunch / html</p>
                        <p className="folderIn folderDeep folderFile">{studio.name}<b>.html</b></p>
                    </div>
                </div>
                <dl className="facts">
                    <div>
                        <dt>The name is the link</dt>
                        <dd>Give an HTML file the note’s name, put it in .hunch/html, and Hunch pairs them. Rename the note in Hunch and its page follows.</dd>
                    </div>
                    <div>
                        <dt>It runs inside Hunch</dt>
                        <dd>The page opens in the app’s own window and works offline. There’s no browser, server or account.</dd>
                    </div>
                    <div>
                        <dt>It only sees its own note</dt>
                        <dd>Hunch asks before a page can read or change the note, and asks again if the page’s HTML changes.</dd>
                    </div>
                    <div>
                        <dt>You choose the agent</dt>
                        <dd>Use Apple Intelligence, or Claude Code, Codex or Antigravity on your Mac. Hunch asks before one sends your notes off your device.</dd>
                    </div>
                </dl>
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
