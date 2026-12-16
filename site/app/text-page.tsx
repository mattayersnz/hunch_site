import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ReactNode } from "react";
import { renderDocs } from "../lib/docs";

interface TextPageProps {
    name: "privacy" | "support";
    /** Shown above the writing. It starts with its own heading, listed with the others. */
    lead?: { id: string; title: string; body: ReactNode };
}

/** A page of plain writing from `site/content`, laid out like the docs. Read at build time. */
export function TextPage({ name, lead }: TextPageProps) {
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
                        {(lead ? [lead, ...page.sections] : page.sections).map((section) => (
                            <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>
                        ))}
                    </ul>
                </nav>
                <article className="docsText">
                    {lead && (
                        <section aria-labelledby={lead.id}>
                            <h2 id={lead.id}>{lead.title}</h2>
                            {lead.body}
                        </section>
                    )}
                    {/* Our own file, rendered at build time. */}
                    <div dangerouslySetInnerHTML={{ __html: page.html }} />
                </article>
            </div>
        </main>
    );
}
