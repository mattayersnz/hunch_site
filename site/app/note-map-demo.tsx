"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { answer, mapDocument, type NoteReply, type NoteRequest } from "../lib/hunch-shim";

type DemoView = "note" | "map";

export function NoteMapDemo({ exampleNote, mapHtml }: { exampleNote: string; mapHtml: string }) {
    const [view, setView] = useState<DemoView>("note");
    const [note, setNote] = useState(exampleNote);
    const noteRef = useRef(note);
    const frameRef = useRef<HTMLIFrameElement>(null);
    const page = useMemo(() => mapDocument(mapHtml), [mapHtml]);
    const placed = note.split("\n").filter((line) => line.startsWith(". "));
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
        return () => window.removeEventListener("message", listen);
    }, []);

    return (
        <div className="noteExample">
            <p className="eyebrow">Note ⇄ Map</p>
            <div className="demoFrame">
                <div className="demoToolbar">
                    <div className="demoViews" role="group" aria-label="Example view">
                        <button type="button" className="demoViewButton" aria-pressed={view === "note"} onClick={() => setView("note")}>
                            <span>01</span> Note
                        </button>
                        <span className="demoArrow" aria-hidden="true">⇄</span>
                        <button type="button" className="demoViewButton" aria-pressed={view === "map"} onClick={() => setView("map")}>
                            <span>02</span> Map
                        </button>
                    </div>
                    <span className="demoLive"><i aria-hidden="true" />Live</span>
                </div>

                <div className="demoPanel">
                    {view === "note" ? (
                        <>
                            <label className="demoSourceLabel" htmlFor="home-note">
                                Where the studio goes next.md
                                <span>Change a word, or add a line starting with “. ”</span>
                            </label>
                            <textarea
                                id="home-note"
                                className="demoMarkdown"
                                value={note}
                                onChange={(event) => updateNote(event.target.value)}
                                spellCheck={false}
                                autoCapitalize="off"
                            />
                        </>
                    ) : (
                        <>
                            {/* Scripts and nothing else: no origin, no network, no reach into this page. */}
                            <iframe ref={frameRef} className="demoMap" title="Map of the note" sandbox="allow-scripts" srcDoc={page} />
                            <pre className="demoLines" aria-label="The same lines in the note">{placed.join("\n")}</pre>
                        </>
                    )}
                </div>

                <div className="demoFooter">
                    <p>
                        {view === "note"
                            ? "This note has a map. Open it and move things around."
                            : "Drag one nearer or further away. Does it feel right there?"}
                    </p>
                    <div className="demoActions">
                        {changed ? <button type="button" onClick={() => updateNote(exampleNote)}>Reset</button> : null}
                        <button className="demoPrimaryAction" type="button" onClick={() => setView(view === "note" ? "map" : "note")}>
                            {view === "note" ? "Open the map" : "Back to the note"} <span aria-hidden="true">→</span>
                        </button>
                    </div>
                </div>
            </div>
            <p className="demoFiles">
                Try it in Hunch:{" "}
                <a href="/maps/studio.md" download="Where the studio goes next.md">the note</a> goes in your folder,{" "}
                <a href="/maps/studio.html" download="Where the studio goes next.html">its map</a> in <code>.hunch/html</code>.
            </p>
        </div>
    );
}
