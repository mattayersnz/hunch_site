import { readFileSync } from "node:fs";
import { join } from "node:path";
import { CopyDocsLink } from "../copy-docs-link";
import { renderDocs } from "../../lib/docs";

// Read while the page is built, from the same file that is served at /docs.md.
const docs = renderDocs(readFileSync(join(process.cwd(), "public", "docs.md"), "utf8"));

export const metadata = {
    title: `${docs.title} · Hunch`,
    description: "How an AI agent or a person makes an HTML page for a Hunch note: where to save it, what it can do, and the window.hunch API.",
    alternates: { canonical: "https://hunch.tech/docs", types: { "text/markdown": "https://hunch.tech/docs.md" } },
};

export default function DocsPage() {
    return (
        <main>
            <header className="docsHeader">
                <a className="textLink textLinkBack" href="/">Hunch</a>
                <h1>{docs.title}</h1>
                <p className="heroIntro">{docs.intro}</p>
                <div className="docsShare">
                    <p>Send this link to your agent, then tell it what you want to see.</p>
                    <CopyDocsLink />
                </div>
            </header>
            <div className="docsBody">
                <nav className="docsContents" aria-label="On this page">
                    <ul>
                        {docs.sections.map((section) => (
                            <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>
                        ))}
                    </ul>
                    <a className="textLink" href="/docs.md">As Markdown</a>
                </nav>
                {/* Our own file, rendered at build time. */}
                <article className="docsText" dangerouslySetInnerHTML={{ __html: docs.html }} />
            </div>
        </main>
    );
}
