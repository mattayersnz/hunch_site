import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
    title: "Hunch: form your intuition",
    description: "A notes app for Mac and iPhone where a note can have its own HTML page. Make the page into anything that helps you see the idea. The two stay linked.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
