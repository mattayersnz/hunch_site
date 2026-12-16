import { Marked, type Tokens } from "marked";

export interface DocsSection {
    id: string;
    title: string;
}

export interface Docs {
    title: string;
    intro: string;
    html: string;
    sections: DocsSection[];
}

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** The page and the file agents can fetch are the same words. This only lays them out. */
export function renderDocs(markdown: string): Docs {
    const sections: DocsSection[] = [];
    const marked = new Marked({
        renderer: {
            heading({ tokens, depth, text }: Tokens.Heading) {
                const id = slug(text);
                if (depth === 2) sections.push({ id, title: text });
                return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
            },
        },
    });
    const [heading, intro, ...rest] = markdown.split("\n\n");
    const html = marked.parse(rest.join("\n\n"), { async: false });
    return { title: heading.replace(/^# /, ""), intro, html, sections };
}
