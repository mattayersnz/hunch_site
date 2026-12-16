import { ContactForm } from "../contact-form";
import { TextPage } from "../text-page";

export const metadata = {
    title: "Support · Hunch",
    description: "How to get help with Hunch on iPhone and Mac, and answers to common questions.",
    alternates: { canonical: "https://hunch.tech/support" },
};

export default function SupportPage() {
    return <TextPage name="support" lead={{ id: "contact", title: "Contact", body: <ContactForm /> }} />;
}
