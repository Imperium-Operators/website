const alternatives = Array.from({ length: 13 }, (_, index) => index - 6);
const intersections = [
  [155, 272], [375, 227], [584, 179], [795, 124], [1054, 98],
];

export function ProductField() {
  return (
    <figure className="product-field">
      <svg viewBox="0 0 1200 390" preserveAspectRatio="xMidYMid slice" role="img"
        aria-label="A highlighted path crosses a field of alternatives.">
        <defs>
          <pattern id="product-paper-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r=".7" fill="#7e796e" opacity=".32" />
          </pattern>
        </defs>
        <rect width="1200" height="390" fill="#eae3d4" />
        <rect width="1200" height="390" fill="url(#product-paper-grid)" />
        <path d="M0 294C260 177 408 334 645 247S987 112 1200 177V390H0Z" fill="#dcdcca" opacity=".75" />
        <path d="M0 311C246 227 385 328 643 256S1005 135 1200 198" fill="none" stroke="#9c9d87" opacity=".58" />
        <g fill="none" stroke="#817b6d" strokeWidth="1" opacity=".65">
          <ellipse cx="579" cy="193" rx="245" ry="112" transform="rotate(-13 579 193)" />
          <ellipse cx="579" cy="193" rx="207" ry="89" transform="rotate(-13 579 193)" />
          <ellipse cx="579" cy="193" rx="157" ry="66" transform="rotate(-13 579 193)" />
          <ellipse cx="579" cy="193" rx="112" ry="47" transform="rotate(-13 579 193)" />
        </g>
        <g fill="none" stroke="#776d60" strokeWidth=".95">
          {alternatives.map((offset) => (
            <path key={offset}
              opacity={offset % 2 === 0 ? ".55" : ".36"}
              d={`M91 ${271 + offset * 9} C291 ${297 + offset * 21} 393 ${125 + offset * 18} 584 ${179 + offset * 5} S837 ${111 + offset * 15} 1091 ${78 + offset * 10}`} />
          ))}
        </g>
        <path d="M104 273C237 274 305 246 375 227S512 160 584 179 731 153 795 124 945 96 1054 98"
          fill="none" stroke="#eae3d4" strokeWidth="6" />
        <path d="M104 273C237 274 305 246 375 227S512 160 584 179 731 153 795 124 945 96 1054 98"
          fill="none" stroke="#7b4538" strokeWidth="2.6" />
        <g stroke="#776d60" opacity=".56" strokeDasharray="3 5">
          <path d="M375 227v54m209-102v-80m211 25v-47" />
        </g>
        {intersections.map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r={x === 584 ? 7 : 4.5} fill="#eee8da" stroke="#7b4538" strokeWidth="1.8" />
        ))}
        <rect x="580.5" y="175.5" width="7" height="7" fill="#7b4538" />
      </svg>
    </figure>
  );
}
