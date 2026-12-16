"use client";

import { useState, type FormEvent } from "react";

// Formspree passes each message on by email, so no address has to be on the page. The
// privacy page names it. Without JavaScript the form posts there directly.
const endpoint = "https://formspree.io/f/mgveozaw";

type SendState = "ready" | "sending" | "sent" | "failed";

const notes: Record<SendState, string> = {
    ready: "",
    sending: "",
    sent: "Thanks, your message has been sent.",
    failed: "Your message wasn’t sent. Check your connection and email address, then try again.",
};

export function ContactForm() {
    const [state, setState] = useState<SendState>("ready");

    const send = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (state === "sending") return;
        const form = event.currentTarget;
        setState("sending");
        try {
            const reply = await fetch(endpoint, {
                method: "POST",
                body: new FormData(form),
                headers: { Accept: "application/json" },
            });
            if (reply.ok) form.reset();
            setState(reply.ok ? "sent" : "failed");
        } catch {
            setState("failed");
        }
    };

    return (
        <form className="contactForm" action={endpoint} method="POST" onSubmit={send}>
            <label>
                Name (optional)
                <input type="text" name="name" autoComplete="name" />
            </label>
            <label>
                Your email
                <input type="email" name="email" autoComplete="email" required />
            </label>
            <label>
                Message
                <textarea name="message" rows={6} required />
            </label>
            {/* Left empty by people. Formspree drops a message that fills it in. */}
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" hidden />
            <div className="contactSend">
                <button type="submit" disabled={state === "sending"}>
                    {state === "sending" ? "Sending" : "Send"}
                </button>
                <p role="status">{notes[state]}</p>
            </div>
        </form>
    );
}
