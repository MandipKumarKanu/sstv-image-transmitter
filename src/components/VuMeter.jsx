export function VuMeter({ value, isActive }) {
  const angle = -45 + value * 90;

  return (
    <div className="vu-meter">
      <svg viewBox="0 0 200 120" className="vu-meter__svg">
        <rect
          x="0"
          y="0"
          width="200"
          height="120"
          rx="4"
          fill="#1a1a1a"
          stroke="#333"
          strokeWidth="1"
        />

        <path
          d="M 30 100 A 70 70 0 0 1 140 100"
          fill="none"
          stroke="#00aa2a"
          strokeWidth="3"
          opacity="0.6"
        />

        <path
          d="M 140 100 A 70 70 0 0 1 170 100"
          fill="none"
          stroke="#ff3333"
          strokeWidth="3"
          opacity="0.6"
        />

        {[0, 0.25, 0.5, 0.75, 1.0].map((t, i) => {
          const a = ((-45 + t * 90) * Math.PI) / 180;
          const cx = 100;
          const cy = 105;
          const r1 = 62;
          const r2 = 70;
          const x1 = cx + r1 * Math.sin(a);
          const y1 = cy - r1 * Math.cos(a);
          const x2 = cx + r2 * Math.sin(a);
          const y2 = cy - r2 * Math.cos(a);
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#666"
              strokeWidth="1"
            />
          );
        })}

        <text
          x="35"
          y="88"
          fill="#666"
          fontSize="8"
          fontFamily="'Share Tech Mono', monospace"
        >
          S1
        </text>
        <text
          x="60"
          y="55"
          fill="#666"
          fontSize="8"
          fontFamily="'Share Tech Mono', monospace"
        >
          S5
        </text>
        <text
          x="95"
          y="42"
          fill="#666"
          fontSize="8"
          fontFamily="'Share Tech Mono', monospace"
        >
          S9
        </text>
        <text
          x="130"
          y="55"
          fill="#ff6666"
          fontSize="8"
          fontFamily="'Share Tech Mono', monospace"
        >
          +20
        </text>
        <text
          x="155"
          y="88"
          fill="#ff6666"
          fontSize="8"
          fontFamily="'Share Tech Mono', monospace"
        >
          +40
        </text>

        <g
          transform={`rotate(${angle}, 100, 105)`}
          className="vu-meter__needle-group"
        >
          <line
            x1="100"
            y1="105"
            x2="100"
            y2="30"
            stroke={isActive ? "#00ff41" : "#555"}
            strokeWidth="1.5"
            strokeLinecap="round"
            className="vu-meter__needle"
          />
        </g>

        <circle
          cx="100"
          cy="105"
          r="4"
          fill="#333"
          stroke="#555"
          strokeWidth="1"
        />

        <text
          x="100"
          y="16"
          fill="#666"
          fontSize="9"
          fontFamily="'VT323', monospace"
          textAnchor="middle"
          letterSpacing="2"
        >
          SIGNAL
        </text>
      </svg>
    </div>
  );
}
