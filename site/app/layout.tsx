import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
    title: "Hunch: form your intuition",
    description: "Creative work depends on what you can feel. Hunch is a notes app that helps you form your intuition, with Markdown notes and HTML maps.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
