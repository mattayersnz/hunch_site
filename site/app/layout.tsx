import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
    title: "Hunch: form your intuition",
    description: "Creative work depends on what you can feel. Much of that is beyond words, so Hunch connects your Markdown notes to HTML pages that can show an idea any way you like.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
