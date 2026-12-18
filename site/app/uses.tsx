import type { ReactNode } from "react";

// A situation, the map that helps, and the request that makes it. The shapes are ones Hunch
// makes: near and far, a board and a log.

interface Use {
    title: string;
    body: string;
    map: ReactNode;
    ask: string;
}

const uses: Use[] = [
    {
        title: "You can’t choose",
        body: "Put each option as near or far as it feels.",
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
        body: "See the whole project at once, and notice what you keep avoiding.",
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
        body: "Say how it feels each time you look, then read it back.",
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
                    <div className="figure" aria-hidden="true">{use.map}</div>
                    <h3>{use.title}</h3>
                    <p>{use.body}</p>
                    <code>{use.ask}</code>
                </li>
            ))}
        </ul>
    );
}
