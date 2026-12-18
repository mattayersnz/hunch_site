import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
    title: "Hunch: notes with their own HTML pages",
    description: "A notes app for Mac and iPhone. Write in Markdown, press a switch, and the same note opens as an HTML page made for that one idea. Change one and the other changes.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
