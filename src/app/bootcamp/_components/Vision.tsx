// A halftone map in a detection frame. Circuit traces echo the CVA 1.0 flyer.
export function Vision() {
  return (
    <svg viewBox="0 0 560 510" aria-hidden="true" className="w-full text-[#82ffd0]">
      <defs>
        <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse">
          <path d="M36 0H0V36" fill="none" stroke="currentColor" opacity=".21"/>
        </pattern>
        <pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="1.85" fill="white"/>
        </pattern>
        <mask id="pixels"><rect width="560" height="510" fill="url(#dots)"/></mask>
        <linearGradient id="mint" x2=".7" y2="1">
          <stop stopColor="#ebffce"/><stop offset=".5" stopColor="#70ffbd"/><stop offset="1" stopColor="#0f946d"/>
        </linearGradient>
        <radialGradient id="halo"><stop stopColor="#1ab576" stopOpacity=".38"/><stop offset="1" stopColor="#028363" stopOpacity="0"/></radialGradient>
      </defs>
      <circle cx="280" cy="250" r="250" fill="url(#halo)"/>
      <rect x="14" y="16" width="532" height="471" fill="url(#grid)"/>
      <g fill="none" stroke="currentColor">
        <circle cx="280" cy="250" r="211" opacity=".32" strokeDasharray="2 6"/>
        <circle cx="280" cy="250" r="178" opacity=".18"/>
        <path strokeWidth="2" d="M61 82V45H98 M462 45H499V82 M499 410V447H462 M98 447H61V410"/>
        <path opacity=".5" d="M15 249h530M280 15v474" strokeDasharray="3 6"/>
      </g>
      <path fill="url(#mint)" mask="url(#pixels)" d="M81 178l8-13 1-16 18-15 20-24 13-8 4-15 20-4 14-15 19 3 21-6 36-4-3 13 9 9-3 9 25 8 12 7 10-5-2-10 14-4 22 9 17-3 29 6 7 20-6-4 6 19 13 20 7 22 15 9 12 19 11 3 34-8-14 30-25 21-17 18-9 17 3 30-14 15-16 7 1 16-9 15-14 6 1 13-9 13-2 13-26 27-23 3-16 5-13-21-5-24-10-25-3-17 9-21-4-19-12-6-14-20 13-19-7-7-12 1-10-16-6 7-14-3-7 7-19-1-24 9-15-12-9-14-13-6 2-10-9-10 5-11-5-12z M447 322l6 17-8 24-13 28-9 3-6-13 7-13-2-16 16-12z"/>
      <g fill="none" stroke="#c4ffe1" strokeWidth="1.2">
        <path d="M16 152h116l43 43h55M543 120h-90l-58 58h-57M530 309h-63l-33-33h-73M161 359h32l41-41h73"/>
        {[[230,195],[338,178],[361,276],[307,318]].map(([x,y]) =>
          <g key={x} transform={`translate(${x} ${y})`}>
            <circle r="10" fill="#075c45"/><circle r="4" fill="#d4ffaf"/>
          </g>)}
      </g>
      {/* Isolate the AI chip in the original 1024px campaign poster. */}
      <svg style={{ mixBlendMode: "screen" }} x="83" y="315" width="87" height="95" viewBox="815 631 197 215" overflow="hidden">
        <image href="/events/cva-1-0-bootcamp.png" width="1024" height="1024"
          style={{ filter: "grayscale(1) invert(1) brightness(1.8)", mixBlendMode: "screen" }}/>
      </svg>
      <g fill="currentColor" fontFamily="monospace" fontSize="11" letterSpacing="1.6">
        <text x="76" y="64">FIG. 01</text><text x="355" y="433">AFRICA / CVA</text>
      </g>
    </svg>
  );
}
