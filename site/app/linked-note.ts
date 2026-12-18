"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { answer, mapDocument, type NoteReply, type NoteRequest } from "../lib/hunch-shim";

/** A note's two files, as `public/maps` holds them. */
export interface NotePair {
    name: string;
    markdown: string;
    html: string;
}

export interface LinkedNote {
    text: string;
    original: string;
    changed: boolean;
    update: (text: string) => void;
    frame: RefObject<HTMLIFrameElement | null>;
    /** Empty until someone is listening: a page asks for its note as it loads. */
    pageSource: string | undefined;
}

/** One note held between an editor and its HTML page, which talk as they do in the app. */
export function useLinkedNote(pair: NotePair, corners = false): LinkedNote {
    const [text, setText] = useState(pair.markdown);
    const [listening, setListening] = useState(false);
    const latest = useRef(text);
    const frame = useRef<HTMLIFrameElement>(null);
    const page = useMemo(() => mapDocument(pair.html, corners), [pair.html, corners]);

    const tellPage = useCallback((message: NoteReply) => {
        frame.current?.contentWindow?.postMessage(message, "*");
    }, []);

    useEffect(() => {
        const listen = (event: MessageEvent<NoteRequest>) => {
            if (!frame.current || event.source !== frame.current.contentWindow) return;
            const result = answer(event.data, latest.current);
            tellPage(result.reply);
            latest.current = result.note;
            setText(result.note);
        };
        window.addEventListener("message", listen);
        setListening(true);
        return () => window.removeEventListener("message", listen);
    }, [tellPage]);

    const update = (next: string) => {
        latest.current = next;
        setText(next);
        tellPage({ hunch: "changed", text: next });
    };

    return {
        text, original: pair.markdown, changed: text !== pair.markdown, update, frame,
        pageSource: listening ? page : undefined,
    };
}
