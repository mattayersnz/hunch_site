"use client";

import { useEffect, useRef, useState } from "react";

// The public address, also from a preview or a local copy: it is for someone else's agent.
const docsUrl = "https://hunch.tech/docs";

type CopyState = "ready" | "copied" | "failed";

const labels: Record<CopyState, string> = {
    ready: "Copy link",
    copied: "Copied",
    failed: "Link selected",
};

export function CopyDocsLink() {
    const [state, setState] = useState<CopyState>("ready");
    const link = useRef<HTMLElement>(null);

    useEffect(() => {
        if (state === "ready") return;
        const reset = setTimeout(() => setState("ready"), 2400);
        return () => clearTimeout(reset);
    }, [state]);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(docsUrl);
            setState("copied");
        } catch {
            // Some browsers refuse the clipboard. Copy the selected link the older way, and
            // if that is refused too, it is left selected for the person to copy.
            if (link.current) getSelection()?.selectAllChildren(link.current);
            setState(document.execCommand("copy") ? "copied" : "failed");
        }
    };

    return (
        <div className="copyLink">
            <code ref={link}>{docsUrl}</code>
            <button type="button" onClick={copy}>
                <span aria-live="polite">{labels[state]}</span>
            </button>
        </div>
    );
}
