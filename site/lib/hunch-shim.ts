/**
 * The map runs in a sandboxed frame with no origin, as it does in the app. This gives it
 * the same `window.hunch`, with the page standing in for the note. The names and the
 * conflict rule follow `HTMLMapBridge.swift` in the Hunch repo.
 */
export type NoteRequest =
    | { hunch: "read"; id: number }
    | { hunch: "write"; id: number; base: string; text: string };

export type NoteReply =
    | { hunch: "reply"; id: number; text: string }
    | { hunch: "refused"; id: number; reason: string }
    | { hunch: "changed"; text: string };

const policy = [
    "default-src 'none'", "script-src 'unsafe-inline'", "style-src 'unsafe-inline'",
    "img-src data: blob:", "font-src data:", "media-src data: blob:", "base-uri 'none'", "form-action 'none'",
].join("; ");

const shim = `(() => {
    const waiting = new Map(), listeners = new Set();
    let next = 0, base;
    const send = body => new Promise((resolve, reject) => {
        const id = next++;
        waiting.set(id, { resolve, reject });
        parent.postMessage({ ...body, id }, "*");
    });
    addEventListener("message", event => {
        if (event.source !== parent) return;
        const reply = event.data;
        if (reply.hunch === "changed") return listeners.forEach(listener => listener(reply.text));
        const request = waiting.get(reply.id);
        waiting.delete(reply.id);
        if (reply.hunch === "reply") request?.resolve(reply.text);
        else request?.reject(new Error(reply.reason));
    });
    window.hunch = Object.freeze({
        read: async () => base = await send({ hunch: "read" }),
        write: async (text, expected = base) => {
            if (expected === undefined) throw new Error("Read the note before writing");
            return base = await send({ hunch: "write", base: expected, text });
        },
        onChange: listener => { listeners.add(listener); return () => listeners.delete(listener); },
    });
})();`;

// The corners Hunch's own buttons cover, as `HeaderLayout` gives them on Mac and on iPhone.
const cornerStyle = `<style>:root{--hunch-top:56px;--hunch-left:86px;--hunch-right:104px}
@media(max-width:440px){:root{--hunch-top:60px;--hunch-left:0px;--hunch-right:124px}}</style>`;

/**
 * The map's own bytes, with the API and the app's no-network policy put in front. With
 * `corners`, it is told where a window's buttons sit, as it is when it fills one.
 */
export function mapDocument(html: string, corners = false): string {
    return html.replace("<head>", () => `<head><meta http-equiv="Content-Security-Policy" content="${policy}">${corners ? cornerStyle : ""}<script>${shim}</script>`);
}

/** What the note says to a request from its map. */
export function answer(request: NoteRequest, note: string): { reply: NoteReply; note: string } {
    if (request.hunch === "read") return { reply: { hunch: "reply", id: request.id, text: note }, note };
    if (request.base !== note) return { reply: { hunch: "refused", id: request.id, reason: "conflict" }, note };
    return { reply: { hunch: "reply", id: request.id, text: request.text }, note: request.text };
}
