"use client";

import { useEffect, useRef } from "react";
import { addMessage, nextMessage } from "../lib/garden";
import { useLinkedNote, type NotePair } from "./linked-note";
import { NoteText } from "./note-text";

/** Both files at once, which the app never shows, so each can be seen changing the other. */
export function LinkedDemo({ pair }: { pair: NotePair }) {
    const note = useLinkedNote(pair);
    const side = useRef<HTMLDivElement>(null);
    const shown = useRef(note.text);
    const message = nextMessage(note.text);

    // The note is longer than its side, so a line changed from elsewhere is brought into view.
    // Only that side scrolls, and never under someone typing in it.
    useEffect(() => {
        const before = shown.current.split("\n");
        shown.current = note.text;
        const scroller = side.current?.querySelector<HTMLElement>(".noteText");
        if (!scroller || scroller.contains(document.activeElement)) return;
        const lines = note.text.split("\n");
        const changed = lines.findIndex((line, index) => line !== before[index]);
        // Lines are drawn from below the title and the blank line after it.
        const line = scroller.querySelectorAll<HTMLElement>("pre span")[changed - 2];
        if (changed < 0 || !line) return;
        const place = line.getBoundingClientRect(), view = scroller.getBoundingClientRect();
        if (place.top > view.top && place.bottom < view.bottom) return;
        const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
        scroller.scrollBy({ top: place.top - view.top - view.height / 2, behavior: smooth ? "smooth" : "auto" });
    }, [note.text]);

    return (
        <>
            <div className="linked" ref={side}>
                <div className="linkedSide">
                    <p className="fileLabel">{pair.name}<b>.md</b></p>
                    <NoteText text={note.text} original={note.original} onChange={note.update} />
                </div>
                <div className="linkedSide">
                    <p className="fileLabel">{pair.name}<b>.html</b></p>
                    {note.pageSource
                        ? <iframe ref={note.frame} title="The garden’s jobs, as an HTML page" sandbox="allow-scripts" srcDoc={note.pageSource} />
                        : null}
                </div>
            </div>
            <div className="linkedActions">
                <button type="button" className="messageButton" disabled={!message} onClick={() => message && note.update(addMessage(note.text, message))}>
                    {message ? "Add the next message" : "That’s all of them"}
                </button>
                <button type="button" className="resetButton" hidden={!note.changed} onClick={() => note.update(note.original)}>Put it back</button>
                <p>Messages come from people and from Scout, an AI agent. Each joins its own group, and what you’ve brought up stays where it is.</p>
            </div>
        </>
    );
}
