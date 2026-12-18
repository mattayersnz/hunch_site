"use client";

import { useMemo } from "react";

/**
 * The note as Hunch's editor shows it: one typeface, the title large with its `#` hidden. A
 * field can't colour its own lines, so the words are drawn underneath and the field on top is
 * clear. A line that has changed is lit, so the link with the HTML page is seen.
 */
export function NoteText({ text, original, onChange }: { text: string; original: string; onChange: (text: string) => void }) {
    const head = /^# .*(?:\n\n?|$)/.exec(text)?.[0] ?? "";
    const body = text.slice(head.length);
    const before = useMemo(() => new Set(original.split("\n")), [original]);

    return (
        <div className="noteText">
            <p className="noteTitle">{head.slice(2).trim()}</p>
            <div className="noteBody">
                <pre aria-hidden="true">
                    {body.split("\n").map((line, index) => (
                        <span key={index} className={before.has(line) ? undefined : "noteLineChanged"}>{line || " "}</span>
                    ))}
                </pre>
                <textarea
                    aria-label="The note, in Markdown"
                    value={body}
                    onChange={(event) => onChange(head + event.target.value)}
                    spellCheck={false}
                    autoCapitalize="off"
                    autoComplete="off"
                />
            </div>
        </div>
    );
}
