import type { ReactNode } from "react";

// Each use shows a note's own lines, then the map of those lines. The shapes are ones
// Hunch makes: near and far, a board and a log. Keep the words in step between the two.

interface Use {
    title: string;
    body: string;
    lines: string[];
    map: ReactNode;
    ask: string;
}

const uses: Use[] = [
    {
        title: "You can’t choose",
        body: "Put each option as near or far as it feels. If you want to pull one closer, you’ve learned something the list couldn’t tell you.",
        lines: [". quiet wordmark :: near", ". hand-drawn bird :: middle", ". bold initials :: far"],
        map: (
            <div className="figureNear">
                <span className="figurePlace">Far</span>
                <b>bold initials</b>
                <div>
                    <span className="figurePlace">Middle</span>
                    <b>hand-drawn bird</b>
                    <div>
                        <span className="figurePlace">Near</span>
                        <b>quiet wordmark</b>
                    </div>
                </div>
            </div>
        ),
        ask: "/map let me move these options nearer or further away",
    },
    {
        title: "There’s too much in your head",
        body: "See the whole project at once. Notice which task you’re drawn to, and which one you keep avoiding.",
        lines: ["[x] sketch the home page", "[ ] choose the typeface", "[ ] ask Sam for photos"],
        map: (
            <div className="figureBoard">
                <div>
                    <span className="figurePlace">Open</span>
                    <b>choose the typeface</b>
                    <b>ask Sam for photos</b>
                </div>
                <div>
                    <span className="figurePlace">Done</span>
                    <b className="figureDone">sketch the home page</b>
                </div>
            </div>
        ),
        ask: "/map show my tasks as a board, open and done",
    },
    {
        title: "Something feels off",
        body: "Add a line each time you look at the work. Read them back, and you can see what has bothered you all along.",
        lines: ["Mon · the top feels crowded", "Wed · better, still crowded", "Fri · took the photo out. calm"],
        map: (
            <div className="figureLog">
                <div className="figureEntry">
                    <span>How does it feel today?</span>
                    <i>Add</i>
                </div>
                <p><span>Mon</span> the top feels crowded</p>
                <p><span>Wed</span> better, still crowded</p>
                <p><span>Fri</span> took the photo out. calm</p>
            </div>
        ),
        ask: "/map let me log how this feels each time I look",
    },
];

export function Uses() {
    return (
        <ul className="uses">
            {uses.map((use) => (
                <li key={use.title}>
                    <div className="useCopy">
                        <h3>{use.title}</h3>
                        <p>{use.body}</p>
                    </div>
                    <div className="useFiles">
                        <span className="fileLabel">.md</span>
                        <pre>{use.lines.join("\n")}</pre>
                        <span className="fileLabel">.html</span>
                        <div className="figure" aria-hidden="true">{use.map}</div>
                    </div>
                    <p className="useAsk">
                        <span>Ask for it</span>
                        <code>{use.ask}</code>
                    </p>
                </li>
            ))}
        </ul>
    );
}
