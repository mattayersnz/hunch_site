import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
    title: "Hunch: form your intuition",
    description: "Creative work depends on what you can feel. Hunch is a notes app for Mac and iPhone where any note can have its own linked HTML page, so you can see an idea, move it and notice how you respond.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
