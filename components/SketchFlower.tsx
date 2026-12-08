export default function SketchFlower() {
  return (
    <aside className="sketch-flower" aria-label="A little room to play">
      <svg viewBox="0 0 100 105" width="76" height="80" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
        <g className="sketch-stem">
          <path d="M51 93c-8-17-7-32-3-48M48 75c-18 0-22-10-22-10 13-4 20 3 22 10ZM48 83c15-1 22-12 22-12-14-3-21 5-22 12Z"/>
          <g className="sketch-sway"><g className="sketch-lift"><g className="sketch-spin">
            <path d="M48 28c-16-21 12-27 12-9 21-8 24 15 6 18 17 16-5 30-13 12-10 20-29 5-15-9-21 0-15-22 1-16"/>
            <path d="M56 32c10 8-1 19-9 11-8-8 2-17 9-11Z"/>
          </g></g></g>
        </g>
        <path d="M33 96c12 3 26 3 38-1M17 88l-3 3-2-3M84 86l3 3 2-3"/>
      </svg>
      <p>a little room to play.</p>
    </aside>
  );
}
