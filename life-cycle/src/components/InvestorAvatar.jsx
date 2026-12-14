const SKIN = '#e3ac82';
const SKIN_DARK = '#c98f63';

export function InvestorAvatar({ type }) {
  if (type === 'young') {
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path d="M10 100 C12 79 30 71 50 71 C70 71 88 79 90 100Z" fill="#1d2f6f" />
        <path d="M41 71 Q50 78 59 71" stroke="#14214f" strokeWidth="3" fill="none" />
        <rect x="43" y="57" width="14" height="16" rx="5" fill={SKIN_DARK} />
        <circle cx="31.5" cy="46" r="4.3" fill={SKIN_DARK} />
        <circle cx="68.5" cy="46" r="4.3" fill={SKIN_DARK} />
        <ellipse cx="50" cy="44" rx="18" ry="21" fill={SKIN} />
        <path
          d="M31 43 C29 23 41 15 53 16 C66 17 72 27 69 43 C67 34 62 29 54 28 C46 27 38 31 31 43Z"
          fill="#1f1611"
        />
        <path d="M42 21 C49 11 63 12 66 22 C58 18 50 19 42 21Z" fill="#1f1611" />
        <path
          d="M40 38 Q44 36 47.5 38 M52.5 38 Q56 36 60 38"
          stroke="#3a2618"
          strokeWidth="1.9"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="43.5" cy="43.5" r="1.9" fill="#2b1d14" />
        <circle cx="56.5" cy="43.5" r="1.9" fill="#2b1d14" />
        <path d="M48.5 46 Q50 50 51.5 46" stroke={SKIN_DARK} strokeWidth="1.4" fill="none" />
        <path
          d="M43.5 53.5 Q50 59 56.5 53.5"
          stroke="#8a3f30"
          strokeWidth="1.9"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === 'middle') {
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path d="M10 100 C12 79 30 71 50 71 C70 71 88 79 90 100Z" fill="#8fbbe3" />
        <path d="M40 71 L50 83 L60 71 L57 69 L50 77 L43 69Z" fill="#fff" />
        <line x1="50" y1="83" x2="50" y2="100" stroke="#6f9ccb" strokeWidth="1.2" />
        <rect x="43" y="57" width="14" height="16" rx="5" fill={SKIN_DARK} />
        <circle cx="31.5" cy="46" r="4.3" fill={SKIN_DARK} />
        <circle cx="68.5" cy="46" r="4.3" fill={SKIN_DARK} />
        <ellipse cx="50" cy="44" rx="18" ry="21" fill={SKIN} />
        <path
          d="M31 42 C30 25 41 19 51 19 C63 19 71 26 69 42 C67 33 61 29 51 29 C42 29 35 33 31 42Z"
          fill="#2a1d15"
        />
        <path
          d="M32 45 C33 61 42 67 50 67 C58 67 67 61 68 45 C66 54 61 57.5 50 57.5 C39 57.5 34 54 32 45Z"
          fill="#2a1d15"
        />
        <path d="M42.5 52.5 Q50 50 57.5 52.5 Q50 54.5 42.5 52.5Z" fill="#2a1d15" />
        <path
          d="M40 38 Q44 36 47.5 38 M52.5 38 Q56 36 60 38"
          stroke="#3a2618"
          strokeWidth="1.9"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="43.5" cy="43.5" r="1.9" fill="#2b1d14" />
        <circle cx="56.5" cy="43.5" r="1.9" fill="#2b1d14" />
        <path d="M48.5 46 Q50 50 51.5 46" stroke={SKIN_DARK} strokeWidth="1.4" fill="none" />
        <path
          d="M44.5 55 Q50 58.5 55.5 55"
          stroke="#f5ebe2"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M10 100 C12 79 30 71 50 71 C70 71 88 79 90 100Z" fill="#1b1f3b" />
      <path d="M40 71 L50 85 L60 71Z" fill="#fff" />
      <path d="M48 75 L52 75 L53.5 92 L50 96 L46.5 92Z" fill="#7a1f3d" />
      <path d="M40 71 L46.5 91 L35 79Z M60 71 L53.5 91 L65 79Z" fill="#2c3366" />
      <rect x="43" y="57" width="14" height="16" rx="5" fill={SKIN_DARK} />
      <circle cx="31.5" cy="46" r="4.3" fill={SKIN_DARK} />
      <circle cx="68.5" cy="46" r="4.3" fill={SKIN_DARK} />
      <ellipse cx="50" cy="44" rx="18" ry="21" fill={SKIN} />
      <path
        d="M31 44 C29 30 36 22 50 22 C64 22 71 30 69 44 C67 37 64 33 61 31 C56 29 44 29 39 31 C36 33 33 37 31 44Z"
        fill="#b8b8bc"
      />
      <path
        d="M32 46 C33 62 42 67 50 67 C58 67 67 62 68 46 C66 55 61 58 50 58 C39 58 34 55 32 46Z"
        fill="#d2d2d6"
      />
      <path d="M42 52.5 Q50 49.5 58 52.5 Q50 55 42 52.5Z" fill="#d2d2d6" />
      <path
        d="M40 38 Q44 36 47.5 38 M52.5 38 Q56 36 60 38"
        stroke="#3a2618"
        strokeWidth="1.9"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="43.5" cy="43.5" r="1.9" fill="#2b1d14" />
      <circle cx="56.5" cy="43.5" r="1.9" fill="#2b1d14" />
      <path d="M48.5 46 Q50 50 51.5 46" stroke={SKIN_DARK} strokeWidth="1.4" fill="none" />
      <path
        d="M44.5 55.8 Q50 58.8 55.5 55.8"
        stroke="#8a3f30"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
      />
      <g fill="none" stroke="#1a1a1a" strokeWidth="1.6">
        <rect x="37.5" y="39.5" width="11" height="8" rx="3" />
        <rect x="51.5" y="39.5" width="11" height="8" rx="3" />
        <path d="M48.5 42.5 L51.5 42.5 M37.5 42 L32.5 41 M62.5 42 L67.5 41" />
      </g>
    </svg>
  );
}
