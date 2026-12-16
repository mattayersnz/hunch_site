import { readFileSync } from "node:fs";
import { join } from "node:path";
import { renderDocs } from "../lib/docs";

/** A page of plain writing from `site/content`, laid out like the docs. Read at build time. */
export function TextPage({ name }: { name: "privacy" | "support" }) {
    const page = renderDocs(readFileSync(join(process.cwd(), "content", `${name}.md`), "utf8"));
    return (
        <main>
            <header className="docsHeader">
                <a className="textLink textLinkBack" href="/">Hunch</a>
                <h1>{page.title}</h1>
                <p className="heroIntro">{page.intro}</p>
            </header>
            <div className="docsBody">
                <nav className="docsContents" aria-label="On this page">
                    <ul>
                        {page.sections.map((section) => (
                            <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>
                        ))}
                    </ul>
                </nav>
                {/* Our own file, rendered at build time. */}
                <article className="docsText" dangerouslySetInnerHTML={{ __html: page.html }} />
            </div>
        </main>
    );
}
