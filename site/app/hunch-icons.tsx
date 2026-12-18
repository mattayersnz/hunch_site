// The two buttons in the corner of every Hunch window, drawn from the app's own numbers
// (`HeaderPixels` and `MenuGlyph` in the Hunch repo): five columns and three rows of pixels.
const step = 14 / 5;
const cell = step * .8;
const rowStep = (cell + cell * 1.4) / 2;
const height = 2 * rowStep + cell;

function pixels(columns: number, rows: number[]) {
    return rows.flatMap((row) => Array.from({ length: columns }, (_, column) => (
        <rect key={`${row}-${column}`} x={column * step + (step - cell) / 2} y={row * rowStep} width={cell} height={cell} rx={cell * .18} />
    )));
}

/** The block sits left for the note and right for its HTML page. */
export function SwitchIcon({ page }: { page: boolean }) {
    return (
        <svg className="hunchIcon" viewBox={`0 0 14 ${height}`} aria-hidden="true">
            <g opacity=".33">{pixels(5, [1])}</g>
            <g className="switchThumb" style={{ transform: `translateX(${page ? 2 * step : 0}px)` }}>{pixels(3, [0, 1, 2])}</g>
        </svg>
    );
}

export function MenuIcon() {
    return <svg className="hunchIcon" viewBox={`0 0 14 ${height}`} aria-hidden="true">{pixels(5, [0, 2])}</svg>;
}
