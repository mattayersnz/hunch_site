import type { ReactNode } from "react";

// One note, then four maps of it, each showing something a line of text can't. The numbers
// in the figures are the note's own, so keep them in step: distances along the route and
// the widths of the bars are to scale.

interface Shape {
    title: string;
    body: string;
    map: ReactNode;
}

const lines = [
    ". the small room by the river, 20 min walk, $90 a week",
    ". a desk in someone else’s office, 35 min walk, $140 a week",
    ". keep working from home, free",
];

const shapes: Shape[] = [
    {
        title: "As a distance",
        body: "See the walk you’d make every morning.",
        map: (
            <div className="figureRoute">
                <p style={{ left: "0%" }}><b>home</b><span className="figurePlace">0 min</span></p>
                <p style={{ left: "57.1%" }}><b>room</b><span className="figurePlace">20 min</span></p>
                <p style={{ left: "100%" }}><b>office</b><span className="figurePlace">35 min</span></p>
            </div>
        ),
    },
    {
        title: "As a size",
        body: "See how much of each week’s money it takes.",
        map: (
            <div className="figureSizes">
                <p><span>office</span><i style={{ width: "100%" }}>$140</i></p>
                <p><span>room</span><i className="figureChosen" style={{ width: "64.3%" }}>$90</i></p>
                <p><span>home</span><i className="figureFree">free</i></p>
            </div>
        ),
    },
    {
        title: "As a feeling",
        body: "Put each one where it feels right, then see where they all ended up.",
        map: (
            <div className="figureField">
                <span className="figurePlace" style={{ top: 10, left: 12 }}>Alive</span>
                <span className="figurePlace" style={{ bottom: 10, left: 12 }}>Flat</span>
                <span className="figurePlace" style={{ bottom: 10, right: 12 }}>With people</span>
                <b className="figureChosen" style={{ top: "20%", left: "24%" }}>room</b>
                <b style={{ top: "52%", right: "9%" }}>office</b>
                <b style={{ top: "62%", left: "12%" }}>home</b>
            </div>
        ),
    },
    {
        title: "As a place",
        body: "Draw the room, move the desk to the window, and imagine sitting there.",
        map: (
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
];

export function Shapes() {
    return (
        <div className="shapes">
            <div className="shapesNote">
                <div>
                    <span className="fileLabel">.md</span>
                    <h3>One note, and four maps of it</h3>
                </div>
                <pre>{lines.map((line) => <span key={line}>{line}</span>)}</pre>
            </div>
            <ul>
                {shapes.map((shape) => (
                    <li key={shape.title}>
                        <span className="fileLabel">.html</span>
                        <div className="figure" aria-hidden="true">{shape.map}</div>
                        <h3>{shape.title}</h3>
                        <p>{shape.body}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}
