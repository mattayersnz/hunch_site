import type { ReactNode } from "react";

// Six ways to arrange a note's work, as different from each other as possible. Each title names
// the thing, and the line under it says which work it suits. The chart's bars and the route's distances are to scale.

interface PageExample {
    title: string;
    body: string;
    figure: ReactNode;
}

const examples: PageExample[] = [
    {
        title: "A place to weigh options",
        body: "For a decision. Move each one nearer or further away until it feels right.",
        figure: (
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
    },
    {
        title: "A board",
        body: "For lots of small jobs. See what’s open and what’s done.",
        figure: (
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
    },
    {
        title: "A journal",
        body: "For slow work. Say how it’s going each time you look, then read it back.",
        figure: (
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
    },
    {
        title: "A floor plan",
        body: "For a place. Move the desk to the window and imagine sitting there.",
        figure: (
            <svg className="figureRoom" viewBox="0 0 260 208" preserveAspectRatio="xMidYMid meet">
                <g className="roomRiver">
                    <path d="M6 8h58M80 8h96M192 8h62" />
                    <path d="M6 19h22M44 19h84M144 19h40M200 19h54" />
                    <path d="M6 30h74M96 30h44M156 30h98" />
                </g>
                <path className="roomWall" d="M78 50H34a6 6 0 0 0-6 6v138a6 6 0 0 0 6 6h132M204 200h22a6 6 0 0 0 6-6V56a6 6 0 0 0-6-6h-44" />
                <path className="roomWindow" d="M78 47h104M78 53h104" />
                <path className="roomDoor" d="M166 200v-36" />
                <rect className="roomShelf" x="36" y="112" width="20" height="74" rx="4" />
                <rect className="roomBefore" x="148" y="112" width="68" height="32" rx="6" />
                <rect className="roomDesk" x="94" y="62" width="72" height="32" rx="6" />
                <rect className="roomChair" x="120" y="99" width="20" height="14" rx="4" />
                <text x="130" y="82" textAnchor="middle">desk</text>
            </svg>
        ),
    },
    {
        title: "A chart",
        body: "For numbers. Compare what each one costs at a glance.",
        figure: (
            <div className="figureSizes">
                <p><span>office</span><i style={{ width: "100%" }}>$140</i></p>
                <p><span>room</span><i className="figureChosen" style={{ width: "64.3%" }}>$90</i></p>
                <p><span>home</span><i className="figureFree">free</i></p>
            </div>
        ),
    },
    {
        title: "A route",
        body: "For distances. See how far apart things are.",
        figure: (
            <div className="figureRoute">
                <p style={{ left: "0%" }}><b>home</b><span className="figurePlace">0 min</span></p>
                <p style={{ left: "57.1%" }}><b>room</b><span className="figurePlace">20 min</span></p>
                <p style={{ left: "100%" }}><b>office</b><span className="figurePlace">35 min</span></p>
            </div>
        ),
    },
];

export function Pages() {
    return (
        <ul className="pages">
            {examples.map((example) => (
                <li key={example.title}>
                    <div className="figure" aria-hidden="true">{example.figure}</div>
                    <h3>{example.title}</h3>
                    <p>{example.body}</p>
                </li>
            ))}
        </ul>
    );
}
