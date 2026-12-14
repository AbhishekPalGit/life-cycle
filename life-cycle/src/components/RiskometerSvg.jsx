const SEGMENT_COLORS = ['#1aa04a', '#8dc63f', '#f3ec3a', '#c8902e', '#f7931e', '#ed1c24'];
const SEGMENT_LABELS = [
  'Low Risk',
  'Low to Moderate Risk',
  'Moderate Risk',
  'Moderately High Risk',
  'High Risk',
  'Very High Risk',
];
const LABEL_POSITIONS = [
  [78, 150, 'end'],
  [112, 80, 'end'],
  [200, 34, 'end'],
  [270, 34, 'start'],
  [358, 80, 'start'],
  [392, 150, 'start'],
];

const CX = 235;
const CY = 185;
const OUTER_R = 140;
const INNER_R = 88;
const GAP = 0.03;

function polar(radius, angle) {
  return [(CX + radius * Math.cos(angle)).toFixed(1), (CY + radius * Math.sin(angle)).toFixed(1)];
}

export function RiskometerSvg({ level, ariaLabel }) {
  const needleAngle = Math.PI + (level + 0.5) * (Math.PI / 6);
  const [tx, ty] = polar(120, needleAngle);
  const [b1x, b1y] = polar(8, needleAngle - Math.PI / 2);
  const [b2x, b2y] = polar(8, needleAngle + Math.PI / 2);

  return (
    <svg viewBox="-70 0 610 250" role="img" aria-label={ariaLabel}>
      {SEGMENT_COLORS.map((color, index) => {
        const a0 = Math.PI + (index * Math.PI) / 6 + GAP;
        const a1 = Math.PI + ((index + 1) * Math.PI) / 6 - GAP;
        const [x0, y0] = polar(OUTER_R, a0);
        const [x1, y1] = polar(OUTER_R, a1);
        const [x2, y2] = polar(INNER_R, a1);
        const [x3, y3] = polar(INNER_R, a0);
        const [lx, ly, anchor] = LABEL_POSITIONS[index];

        return (
          <g key={SEGMENT_LABELS[index]}>
            <path
              d={`M${x0} ${y0} A${OUTER_R} ${OUTER_R} 0 0 1 ${x1} ${y1} L${x2} ${y2} A${INNER_R} ${INNER_R} 0 0 0 ${x3} ${y3}Z`}
              fill={color}
            />
            <text
              x={lx}
              y={ly}
              fontSize="13"
              fontWeight="700"
              fontFamily="Calibri,Arial"
              fill="#000"
              textAnchor={anchor}
            >
              {SEGMENT_LABELS[index]}
            </text>
          </g>
        );
      })}

      <path d={`M${b1x} ${b1y} L${tx} ${ty} L${b2x} ${b2y}Z`} fill="#000" />
      <circle cx={CX} cy={CY} r="20" fill="#000" />
      <circle cx={CX} cy={CY} r="13" fill="#fff" />
      <circle cx={CX} cy={CY} r="8" fill="#000" />

      <rect x="85" y="214" width="300" height="28" rx="4" fill="#000" />
      <text
        x="235"
        y="233"
        fill="#fff"
        fontSize="14"
        fontWeight="700"
        textAnchor="middle"
        fontFamily="Calibri,Arial"
      >
        RISKOMETER
      </text>
    </svg>
  );
}
