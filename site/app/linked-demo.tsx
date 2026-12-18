"use client";

import { useLinkedNote, type NotePair } from "./linked-note";
import { NoteText } from "./note-text";

/** Both files at once, which the app never shows, so each can be seen changing the other. */
export function LinkedDemo({ pair }: { pair: NotePair }) {
    const note = useLinkedNote(pair);
    return (
        <div className="linked">
            <div className="linkedSide">
                <p className="fileLabel">{pair.name}<b>.md</b></p>
                <NoteText text={note.text} original={note.original} onChange={note.update} />
                <button type="button" className="resetButton" hidden={!note.changed} onClick={() => note.update(note.original)}>Put it back</button>
            </div>
            <div className="linkedSide">
                <p className="fileLabel">{pair.name}<b>.html</b></p>
                {note.pageSource
                    ? <iframe ref={note.frame} title="The note’s hours, as an HTML page" sandbox="allow-scripts" srcDoc={note.pageSource} />
                    : null}
            </div>
        </div>
    );
}
