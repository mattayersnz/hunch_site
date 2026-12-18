"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { answer, mapDocument, type NoteReply, type NoteRequest } from "../lib/hunch-shim";

type DemoView = "note" | "map";

export function NoteMapDemo({ exampleNote, mapHtml }: { exampleNote: string; mapHtml: string }) {
    const [view, setView] = useState<DemoView>("map");
    const [note, setNote] = useState(exampleNote);
    const [listening, setListening] = useState(false);
    const noteRef = useRef(note);
    const frameRef = useRef<HTMLIFrameElement>(null);
    const page = useMemo(() => mapDocument(mapHtml), [mapHtml]);
    const placed = note.split("\n").filter((line) => line.startsWith(". "));
    const original = useMemo(() => new Set(exampleNote.split("\n")), [exampleNote]);
    const changed = note !== exampleNote;

    const tellMap = (message: NoteReply) => frameRef.current?.contentWindow?.postMessage(message, "*");

    const updateNote = (text: string) => {
        noteRef.current = text;
        setNote(text);
        tellMap({ hunch: "changed", text });
    };

    useEffect(() => {
        const listen = (event: MessageEvent<NoteRequest>) => {
            if (!frameRef.current || event.source !== frameRef.current.contentWindow) return;
            const result = answer(event.data, noteRef.current);
            tellMap(result.reply);
            noteRef.current = result.note;
            setNote(result.note);
        };
        window.addEventListener("message", listen);
        setListening(true);
        return () => window.removeEventListener("message", listen);
    }, []);

    return (
        <div className="noteExample">
            <div className="demoFrame">
                <div className="demoToolbar">
                    <div className="demoViews" role="group" aria-label="Example view">
                        <button type="button" className="demoViewButton" aria-pressed={view === "note"} onClick={() => setView("note")}>
                            Note <span>.md</span>
                        </button>
                        <button type="button" className="demoViewButton" aria-pressed={view === "map"} onClick={() => setView("map")}>
                            HTML page <span>.html</span>
                        </button>
                    </div>
                    {changed ? <button type="button" className="demoReset" onClick={() => updateNote(exampleNote)}>Reset</button> : null}
                </div>

                <div className="demoPanel">
                    {view === "note" ? (
                        <textarea
                            aria-label="The note, in Markdown"
                            className="demoMarkdown"
                            value={note}
                            onChange={(event) => updateNote(event.target.value)}
                            spellCheck={false}
                            autoCapitalize="off"
                        />
                    ) : (
                        <>
                            {/* Scripts and nothing else: no origin, no network, no reach into this page. */}
                            {/* The map asks for the note as it loads, so it waits until someone is listening. */}
                            {listening
                                ? <iframe ref={frameRef} className="demoMap" title="The note’s HTML page" sandbox="allow-scripts" srcDoc={page} />
                                : <div className="demoMap" />}
                            <div className="demoLines">
                                <p>In the note</p>
                                {/* A line the page has changed is lit, so the link between the two is seen. */}
                                <pre>
                                    {placed.map((line, index) => (
                                        <span key={index} className={original.has(line) ? undefined : "demoLineChanged"}>{line}</span>
                                    ))}
                                </pre>
                            </div>
                        </>
                    )}
                </div>
            </div>
            <p className="demoHint">
                {view === "note"
                    ? "Change a word here, then look at the HTML page."
                    : "This is the note’s HTML page. Drag one nearer or further away, and watch the note."}
            </p>
        </div>
    );
}
