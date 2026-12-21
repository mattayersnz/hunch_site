import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
    title: "Hunch: a page for work that’s too much for a note",
    description: "Hunch is a notes app for Mac and iPhone that links an HTML page to a Markdown note, so you can arrange complex work in a way you can work with.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
