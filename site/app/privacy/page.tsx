import { TextPage } from "../text-page";

export const metadata = {
    title: "Privacy · Hunch",
    description: "What Hunch keeps on your device, when notes leave it, who receives them, and how to change your mind.",
    alternates: { canonical: "https://hunch.tech/privacy" },
};

export default function PrivacyPage() {
    return <TextPage name="privacy" />;
}
