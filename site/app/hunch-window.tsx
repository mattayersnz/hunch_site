"use client";

import { useEffect, useRef, useState } from "react";
import { MenuIcon, SwitchIcon } from "./hunch-icons";
import { useLinkedNote, type NotePair } from "./linked-note";
import { NoteText } from "./note-text";

type Side = "note" | "page";

const hints: Record<Side, string> = {
    note: "Everything in one long note, in plain Markdown. You can type in it.",
    page: "The same note’s HTML page. Open a group, bring up what matters, then look at the note.",
};

/** A working Hunch window. It opens on the note and turns to the page once, by itself. */
export function HunchWindow({ pair }: { pair: NotePair }) {
    const note = useLinkedNote(pair, true);
    const [side, setSide] = useState<Side>("note");
    const [chosen, setChosen] = useState(false);
    const frame = useRef<HTMLDivElement>(null);

    // Seeing the window turn says more than the words do. Never after someone has touched it,
    // and not for anyone who asked for less motion.
    useEffect(() => {
        if (chosen || !frame.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let timer: ReturnType<typeof setTimeout> | undefined;
        const seen = new IntersectionObserver(([entry]) => {
            clearTimeout(timer);
            if (entry.isIntersecting) timer = setTimeout(() => { setSide("page"); setChosen(true); }, 2200);
        }, { threshold: .5 });
        seen.observe(frame.current);
        return () => { clearTimeout(timer); seen.disconnect(); };
    }, [chosen]);

    const show = (next: Side) => { setChosen(true); setSide(next); };

    return (
        <div className="windowDemo">
            <div className="window" ref={frame} onPointerDown={() => setChosen(true)} onFocus={() => setChosen(true)}>
                <div className="windowSide" data-shown={side === "note"} inert={side !== "note"}>
                    <NoteText text={note.text} original={note.original} onChange={note.update} />
                </div>
                <div className="windowSide" data-shown={side === "page"} inert={side !== "page"}>
                    {/* Scripts and nothing else: no origin, no network, no reach into this page. */}
                    {note.pageSource
                        ? <iframe ref={note.frame} title="The note’s HTML page" sandbox="allow-scripts" srcDoc={note.pageSource} />
                        : null}
                </div>
                <div className="windowButtons" aria-hidden="true"><i /><i /><i /></div>
                <div className="windowCorner">
                    <button type="button" aria-label={side === "note" ? "Show HTML page" : "Show note"} onClick={() => show(side === "note" ? "page" : "note")}>
                        <SwitchIcon page={side === "page"} />
                    </button>
                    <span aria-hidden="true"><MenuIcon /></span>
                </div>
            </div>

            <div className="windowFiles">
                <div className="fileChoice" role="group" aria-label={`The two files of “${pair.name}”`}>
                    <span className="fileName">{pair.name}</span>
                    <button type="button" aria-pressed={side === "note"} onClick={() => show("note")}>.md</button>
                    <button type="button" aria-pressed={side === "page"} onClick={() => show("page")}>.html</button>
                </div>
                <button type="button" className="resetButton" hidden={!note.changed} onClick={() => note.update(note.original)}>Put it back</button>
                <p>{hints[side]}</p>
            </div>
        </div>
    );
}
