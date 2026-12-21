/** Something that arrives while you watch: a job, a message from a person, or an agent's comment. */
export interface Message {
    area: string;
    line: string;
}

export const messages: Message[] = [
    { area: "💧 Water", line: "// Scout: rain on Thursday, so the watering can wait" },
    { area: "🎪 Open day", line: "[ ] Priya: find two more tables" },
    { area: "🌱 Beds", line: ". Joan: I can't make Saturday after all" },
    { area: "💰 Money", line: "[ ] Scout: ask the bakery for a copy of the March receipt" },
];

/** Read off the note rather than counted, so putting the note back starts them again. */
export function nextMessage(note: string): Message | undefined {
    const lines = new Set(note.split("\n").map((line) => line.trim()));
    return messages.find((message) => !lines.has(message.line));
}

/** Puts a message at the end of its area, or of the note when that area has gone. */
export function addMessage(note: string, message: Message): string {
    const lines = note.split("\n");
    const ending = lines[0].endsWith("\r") ? "\r" : "";
    const start = lines.findIndex((line) => line.trim() === message.area);
    let end = start < 0 ? lines.length : start + 1;
    while (start >= 0 && end < lines.length && !/^\p{Extended_Pictographic}/u.test(lines[end])) end++;
    while (end > start + 1 && !lines[end - 1].trim()) end--;
    // The last line of a file has no ending of its own to copy.
    if (end === lines.length && ending) lines[end - 1] = lines[end - 1].replace(/\r?$/, "\r");
    lines.splice(end, 0, message.line + (end === lines.length ? "" : ending));
    return lines.join("\n");
}
