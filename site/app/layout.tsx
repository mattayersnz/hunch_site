import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
    title: "Hunch: form your intuition",
    description: "Creative work depends on what you can feel. Hunch is a notes app for Mac and iPhone, for ideas that are hard to feel from words alone. Any note can have its own linked HTML page, where you can see the idea, move it around and notice how you respond.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
