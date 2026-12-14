export const NFO_DATES = {
  openIso: '2026-12-09T00:00:00+05:30',
  closeIso: '2026-12-23T23:59:59+05:30',
  openLabel: '9 Dec 2026',
  closeLabel: '23 Dec 2026',
  periodShort: '9–23 Dec',
  periodFull: 'Opens: 9 December 2026 · Closes: 23 December 2026',
};

export const NAV_LINKS = [
  { to: '/why-life-cycle', label: 'Why Life Cycle' },
  { to: '/glide-path', label: 'Glide path' },
  { to: '/about-fund', label: 'About the fund' },
  { to: '/scheme-details', label: 'Scheme details' },
  { to: '/faqs', label: 'FAQs' },
];

export const QUICK_FACTS = [
  { icon: '🎯', color: 'var(--purple)', value: '2056', label: 'Target maturity year' },
  { icon: '₹', color: 'var(--pink)', value: '₹500', label: 'Minimum lump sum / SIP' },
  { icon: '🗓️', color: 'var(--blue)', value: '9–23 Dec', label: 'NFO period, 2026' },
  { icon: '🔓', color: 'var(--gold)', value: 'No lock-in', label: 'Redeem any business day' },
  { icon: '⏳', color: 'var(--navy)', value: 'Nil', label: 'Exit load after 3 years' },
  { icon: '🔄', color: 'var(--violet)', value: 'Auto', label: 'Glide path rebalancing' },
];

export const LIFE_STAGES = [
  {
    title: 'STARTING OUT',
    description: 'Build habits and enjoy early milestones',
    color: 'var(--purple)',
    chips: ['🚗 Purchase a car', '✈️ Foreign trip', '💍 A special milestone'],
  },
  {
    title: 'BUILDING YOUR LIFE',
    description: 'Balance family, home and career goals',
    color: 'var(--pink)',
    chips: ['🏠 Buy a house', '💐 Wedding'],
  },
  {
    title: 'YOUR NEXT INNINGS',
    description: 'Build financial freedom for later years',
    color: 'var(--blue)',
    chips: ['🎓 Children’s education', '🌅 Retirement'],
  },
];

export const START_EARLY_SCENARIOS = [
  {
    avatarType: 'young',
    color: 'var(--purple)',
    yearsAgo: '30',
    stage: 'Early career',
    income: '₹50,000',
    expenses: '₹30,000',
    sip: '₹20,000',
    corpus: '₹10 Cr',
    statusText: 'Goal reached',
    statusColor: '#2e8b3a',
    barWidth: 100,
    requiredSip: '₹20,000',
    incomePercent: '40',
    barBg: '#e4d8f5',
  },
  {
    avatarType: 'middle',
    color: 'var(--blue)',
    yearsAgo: '20',
    stage: 'Growing responsibilities',
    income: '₹1,00,000',
    expenses: '₹60,000',
    sip: '₹40,000',
    corpus: '₹3.76 Cr',
    statusText: '62.3% shortfall',
    statusColor: '#c0392b',
    barWidth: 37.7,
    requiredSip: '₹1,06,214',
    incomePercent: '106',
    barBg: '#dfe5e9',
  },
  {
    avatarType: 'older',
    color: 'var(--pink)',
    yearsAgo: '10',
    stage: 'Peak commitments',
    income: '₹2,00,000',
    expenses: '₹1,20,000',
    sip: '₹80,000',
    corpus: '₹1.78 Cr',
    statusText: '82.1% shortfall',
    statusColor: '#c0392b',
    barWidth: 17.9,
    requiredSip: '₹4,48,081',
    incomePercent: '224',
    barBg: '#f6dbe9',
  },
];

export const COMPARISON_ROWS = [
  {
    label: 'Choosing',
    diy: 'Pick and mix separate funds',
    lcf: 'One fund matched to your target year',
  },
  {
    label: 'Adjusting the mix',
    diy: 'Decide when to move from equity to debt',
    lcf: 'The mix shifts automatically',
  },
  {
    label: 'Monitoring & rebalancing',
    diy: 'Track and rebalance on your own',
    lcf: 'Professionals manage it, supported by Aladdin®',
  },
  {
    label: 'Tax on switches',
    diy: 'Switching between funds may trigger capital-gains tax',
    lcf: 'Rebalancing within the fund does not create a tax event for you',
  },
];

export const GLIDE_PATH_BANDS = [
  {
    yearsLabel: '15–30 years',
    ageLabel: 'Age 30–45',
    minYearsLeft: 15,
    sampleYear: 2026,
    equity: [65, 95],
    debt: [5, 25],
    goldInvits: [0, 10],
    debtNote: '',
  },
  {
    yearsLabel: '10–15 years',
    ageLabel: 'Age 45–50',
    minYearsLeft: 10,
    sampleYear: 2044,
    equity: [65, 80],
    debt: [5, 25],
    goldInvits: [0, 10],
    debtNote: '',
  },
  {
    yearsLabel: '5–10 years',
    ageLabel: 'Age 50–55',
    minYearsLeft: 5,
    sampleYear: 2049,
    equity: [50, 65],
    debt: [5, 25],
    goldInvits: [0, 10],
    debtNote: '',
  },
  {
    yearsLabel: '3–5 years',
    ageLabel: 'Age 55–57',
    minYearsLeft: 3,
    sampleYear: 2052,
    equity: [35, 50],
    debt: [25, 50],
    goldInvits: [0, 10],
    debtNote: '',
  },
  {
    yearsLabel: '1–3 years',
    ageLabel: 'Age 57–59',
    minYearsLeft: 1,
    sampleYear: 2054,
    equity: [20, 35],
    debt: [25, 65],
    goldInvits: [0, 10],
    debtNote: '*',
  },
  {
    yearsLabel: 'Less than 1 year',
    ageLabel: 'Age 59–60',
    minYearsLeft: 0,
    sampleYear: 2056,
    equity: [5, 20],
    debt: [25, 65],
    goldInvits: [0, 10],
    debtNote: '*',
  },
];

export const ASSET_ROLES = [
  {
    icon: '📈',
    bg: 'var(--purple)',
    titleColor: 'var(--purple)',
    title: 'Equity',
    subtitle: 'The growth engine',
    description: 'Indian companies, for long-term wealth creation. Higher risk, higher potential.',
  },
  {
    icon: '⇄',
    bg: 'var(--navy)',
    titleColor: undefined,
    title: 'Arbitrage',
    subtitle: 'The low-risk cushion',
    description: 'Near maturity: low risk and tax-efficient.',
  },
  {
    icon: '🏛️',
    bg: 'var(--blue)',
    titleColor: 'var(--blue)',
    title: 'Debt',
    subtitle: 'The stabiliser',
    description: 'Government and high-quality bonds that add balance and lower risk.',
  },
  {
    icon: '🪙',
    bg: 'var(--gold)',
    titleColor: undefined,
    title: 'Gold & silver',
    subtitle: 'The diversifier',
    description: 'Through ETFs, without the hassle of storing physical metal.',
  },
  {
    icon: '🛣️',
    bg: 'var(--pink)',
    titleColor: 'var(--pink)',
    title: 'InvITs',
    subtitle: 'The income booster',
    description: 'Infrastructure trusts that can add regular income.',
  },
];

export const PROCESS_ASSETS = [
  {
    badge: 'Equity',
    badgeBg: 'var(--lav)',
    badgeColor: 'var(--purple)',
    title: 'Systematic approach',
    description:
      'Research-led stock selection and portfolio construction within the Nifty 500 universe. May use equity arbitrage closer to maturity.',
  },
  {
    badge: 'Debt',
    badgeBg: '#e3f0fa',
    badgeColor: 'var(--blue)',
    title: 'Assess & select',
    description:
      'Instruments guided by credit quality, liquidity, interest-rate outlook and residual maturity.',
  },
  {
    badge: 'Commodities / InvITs',
    badgeBg: '#f5e8d0',
    badgeColor: undefined,
    title: 'Access gold & silver / InvITs',
    description: 'Through ETFs and/or permitted exchange-traded commodity derivatives.',
  },
];

export const BLACKROCK_STATS = [
  { staticValue: '#1', label: 'World’s largest asset manager' },
  { prefix: '$', to: 15.5, decimals: 1, suffix: 'T', label: 'in client assets, as of 30 Sept 2026' },
  { to: 30, decimals: 0, suffix: '+', label: 'years pioneering target-date funds; first launched in 1993' },
  { prefix: '$', to: 637, decimals: 0, suffix: 'B+', label: 'in U.S. LifePath® assets' },
  { staticValue: '1 in 4', label: 'Fortune 100 companies use LifePath®' },
];

export const BLACKROCK_STEPS = [
  {
    num: '1',
    color: 'var(--purple)',
    title: 'Pick your year',
    description: 'Select the fund closest to the year you plan to retire.',
  },
  {
    num: '2',
    color: 'var(--pink)',
    title: 'One diversified fund',
    description: 'Professionally diversified across a range of asset classes.',
  },
  {
    num: '3',
    color: 'var(--blue)',
    title: 'Adjusts automatically',
    description: 'The mix gradually turns more conservative as the target year nears.',
  },
];

export const SCHEME_DETAILS = [
  {
    color: 'var(--violet)',
    label: 'NFO period',
    lines: ['Opens: 9 December 2026  ·  Closes: 23 December 2026'],
  },
  {
    color: 'var(--purple)',
    label: 'Scheme category',
    lines: ['Life Cycle Funds. Open-ended with a scheduled maturity in 2056.'],
  },
  {
    color: 'var(--blue)',
    label: 'Plans and option',
    lines: ['Direct Plan and Regular Plan, both with Growth Option only.'],
  },
  {
    color: 'var(--pink)',
    label: 'Minimum investment',
    lines: ['₹500 for lump sum, switch-in, additional purchase or systematic investment plan (SIP).'],
  },
  {
    color: 'var(--navy)',
    label: 'NFO and ongoing price',
    lines: ['₹10 per unit during the new fund offer. After the offer, prices are based on NAV.'],
  },
  {
    color: 'var(--gold)',
    label: 'Exit load',
    lines: [
      'Applicable Upto 1 Year: 3%',
      'More than 1 year and upto 2 years: 2%',
      'More than 2 years and upto 3 years: 1%',
      'More than 3 years: Nil',
    ],
  },
  {
    color: 'var(--purple)',
    label: 'Benchmark',
    lines: [
      'Nifty 500 TRI (70%) + Nifty Composite Debt Index (25%) + Domestic Price of Gold (3%) + Domestic Price of Silver (2%) (AMFI Tier I Benchmark)',
    ],
  },
];

export const FUND_MANAGERS = [
  { initials: 'TK', name: 'Tanvi Kacheria' },
  { initials: 'SC', name: 'Sahil Chaudhary' },
  { initials: 'VK', name: 'Virendra Kumar' },
  { initials: 'AR', name: 'Arun Ramachandran' },
  { initials: 'VM', name: 'Vikrant Mehta' },
  { initials: 'SD', name: 'Siddharth Deb' },
];

export const FAQ_ITEMS = [
  {
    q: 'What is a life cycle fund?',
    a: [
      'An open-ended fund with a pre-determined maturity and a glide path for goal-based investing. It starts growth-oriented and gradually becomes more conservative as the target year (2056) nears.',
    ],
  },
  {
    q: 'When is the NFO open?',
    a: ['The NFO opens on 9 December 2026 and closes on 23 December 2026.'],
  },
  {
    q: 'Who could consider the 2056 fund?',
    a: [
      'Investors whose goal, such as retirement, is around 2056. You choose the fund whose target year is closest to when you may need the money.',
    ],
  },
  {
    q: 'Can I withdraw before 2056?',
    a: [
      'Yes. There is no lock-in. You can redeem at the applicable NAV on any business day. Exit load: 3% up to 1 year; 2% after 1 year and up to 2 years; 1% after 2 years and up to 3 years; nil after 3 years.',
    ],
  },
  {
    q: 'What is the minimum investment?',
    a: ['₹500 for lump sum, switch-in, additional purchase or SIP.'],
  },
  {
    q: 'Do I pay tax when the fund rebalances?',
    a: [
      'Rebalancing within the fund does not create a tax event for you. Gains are taxed when you redeem, as per applicable equity taxation. Tax as per current laws; consult your tax adviser.',
    ],
  },
  {
    q: 'How will my investment be taxed?',
    a: [
      'The fund is taxed like an equity fund, so how long you stay invested decides your tax.',
      'Held up to 1 year: gains are short-term capital gains, taxed at a flat 20%.',
      'Held more than 1 year: gains up to ₹1.25 lakh in a financial year are tax-free; gains above ₹1.25 lakh are taxed at 12.5%.',
      'Rates are plus 4% cess and surcharge, if any. The ₹1.25 lakh exemption applies across all your equity-oriented gains in the year. Equity taxation is subject to the scheme’s actual allocation. Tax rates are as currently applicable and may change. Please consult your tax adviser.',
    ],
    boldPrefixes: ['Held up to 1 year:', 'Held more than 1 year:'],
  },
];

export const SCHEME_DOCUMENTS = [
  {
    id: 'sid',
    tag: 'Statutory Document',
    title: 'Scheme Information Document (SID)',
    summary:
      'Complete regulatory filing detailing investment objective, glide-path asset allocation bands, risk factors, load structure, and redemption terms for JioBlackRock Life Cycle Fund 2056.',
    meta: 'Jio BlackRock Mutual Fund · SEBI Reg. MF/085/25/11',
  },
  {
    id: 'kim',
    tag: 'Key Summary',
    title: 'Key Information Memorandum (KIM)',
    summary:
      'Concise investor summary covering NFO dates (9–23 Dec 2026), ₹500 minimum investment, AMFI Tier I Benchmark, fund managers, and product labelling riskometers.',
    meta: 'Updated for NFO · Direct & Regular Plans (Growth)',
  },
  {
    id: 'presentation',
    tag: 'Investor Deck',
    title: 'NFO Product Presentation',
    summary:
      'Visual walkthrough of lifecycle goal-based investing, the cost of starting late, 30-year glide path mechanics, multi-asset roles, and BlackRock LifePath® & Aladdin® expertise.',
    meta: 'Product Overview · JioBlackRock Life Cycle Fund 2056',
  },
];
