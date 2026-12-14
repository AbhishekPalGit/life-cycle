export const MIN_INVEST_AMOUNT = 500;

export const QUICK_ADD_AMOUNTS = [500, 1000, 2000, 5000];
export const SIP_DATE_CHIPS = [1, 5, 10, 15, 20, 25];

export const DISTRIBUTOR_OPTIONS = [
  { value: 'ARN-101295', label: 'Zerodha Broking Ltd' },
  { value: 'ARN-111569', label: 'Groww Invest Tech Pvt Ltd' },
  { value: 'ARN-0155', label: 'NJ India Invest Pvt Ltd' },
  { value: '', label: 'Other distributor' },
];

export const FOLIO_DEFAULTS = {
  folioLabel: 'Single · 910150428251',
  dist: {
    distSel: 'ARN-101295',
    arnCode: 'ARN-101295',
    subArn: '',
    euin: 'E392817',
  },
  ria: {
    riaName: 'Arthveda Advisory LLP',
    riaReg: 'INA000012345',
  },
};

export const BANK_ACCOUNTS = [
  { value: 'HDFC Bank •••• 4092', sub: 'Savings · Primary' },
  { value: 'ICICI Bank •••• 7731', sub: 'Savings' },
];

export const BANK_MANDATES = {
  'HDFC Bank •••• 4092': [
    {
      id: 'upi',
      label: 'UPI AutoPay · HDFC ••4092 · up to ₹1,00,000',
      short: 'UPI AutoPay (HDFC)',
      limit: 100000,
    },
    {
      id: 'nach',
      label: 'e-NACH · HDFC ••4092 · up to ₹25,000',
      short: 'e-NACH (HDFC)',
      limit: 25000,
    },
  ],
  'ICICI Bank •••• 7731': [],
};

export const NAV_DETAILS = {
  Netbanking: {
    val: 'Next business day NAV (T+1)*',
    note: "*The AMC has an arrangement for real-time credit of funds on the same day. Delays caused by network or technical issues at the bank's end will not be considered when determining the applicable NAV.",
    bankWarn: true,
  },
  UPI: {
    val: 'Based on fund realisation vs cut-off*',
    note: "*NAV is applied based on the time the AMC receives the funds. Funds realised before the cut-off time get the same day's NAV; otherwise the next business day's NAV applies.",
    bankWarn: false,
  },
  RTGS: {
    val: 'Based on fund realisation vs cut-off*',
    note: "*NAV is applied based on when the funds are credited to the scheme's account. Initiate the transfer early; credits after the cut-off time get the next business day's NAV.",
    bankWarn: false,
  },
};

export const TRENDING_FUNDS = [
  {
    id: 'flexi',
    cls: 'eq',
    code: 'FC',
    name: 'JioBlackRock Flexi Cap Fund',
    category: 'Equity · Flexi Cap',
    badge: 'Most added this week',
    defaultAmount: 1000,
  },
  {
    id: 'nifty',
    cls: 'eq',
    code: 'N50',
    name: 'JioBlackRock Nifty 50 Index Fund',
    category: 'Equity · Index',
    badge: 'Popular with first-time investors',
    defaultAmount: 1000,
  },
  {
    id: 'mm',
    cls: 'db',
    code: 'MM',
    name: 'JioBlackRock Money Market Fund',
    category: 'Debt · Money Market',
    badge: 'Trending for stability',
    defaultAmount: 5000,
  },
];

export const DECLARATIONS = [
  'A nominee has been added to, or opted out from, this folio.',
  'I have read and understood the Scheme Information Document (SID), Statement of Additional Information (SAI) and Key Information Memorandum (KIM).',
  'I confirm that I am KYC compliant and the details provided are true and correct.',
  'The amount invested is from legitimate sources and not in violation of any applicable laws.',
  'NAV applicable will be as per the cut-off time and realisation of funds.',
  'Mutual fund investments are subject to market risks; read all scheme-related documents carefully.',
];

const ONES = [
  '',
  'One',
  'Two',
  'Three',
  'Four',
  'Five',
  'Six',
  'Seven',
  'Eight',
  'Nine',
  'Ten',
  'Eleven',
  'Twelve',
  'Thirteen',
  'Fourteen',
  'Fifteen',
  'Sixteen',
  'Seventeen',
  'Eighteen',
  'Nineteen',
];
const TENS = [
  '',
  '',
  'Twenty',
  'Thirty',
  'Forty',
  'Fifty',
  'Sixty',
  'Seventy',
  'Eighty',
  'Ninety',
];

function twoDigits(n) {
  return n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? ` ${ONES[n % 10]}` : '');
}

function threeDigits(n) {
  return (
    (n >= 100 ? `${ONES[Math.floor(n / 100)]} Hundred${n % 100 ? ' ' : ''}` : '') +
    twoDigits(n % 100)
  );
}

export function amountToWords(num) {
  let n = num;
  if (!n) return '';
  const parts = [];
  const units = [
    [1e7, 'Crore'],
    [1e5, 'Lakh'],
    [1e3, 'Thousand'],
  ];
  for (const [value, label] of units) {
    const q = Math.floor(n / value);
    if (q) {
      parts.push(`${q >= 100 ? threeDigits(q) : twoDigits(q)} ${label}`);
      n %= value;
    }
  }
  if (n) parts.push(threeDigits(n));
  return `${parts.join(' ')} Only`;
}

export function formatINR(n) {
  return Number(n || 0).toLocaleString('en-IN');
}

export function parseDigits(str) {
  return parseInt(String(str || '').replace(/\D/g, ''), 10) || 0;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatShortDate(date) {
  return `${String(date.getDate()).padStart(2, '0')} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

export function ordinal(n) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n}st`;
  if (mod10 === 2 && mod100 !== 12) return `${n}nd`;
  if (mod10 === 3 && mod100 !== 13) return `${n}rd`;
  return `${n}th`;
}

export function getTodayMidnight() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

export function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function computeNextSipDate(sipDay, baseDate = getTodayMidnight()) {
  const minNext = addDays(baseDate, 20);
  let candidate = new Date(minNext.getFullYear(), minNext.getMonth(), sipDay);
  if (candidate < minNext) {
    candidate = new Date(minNext.getFullYear(), minNext.getMonth() + 1, sipDay);
  }
  return candidate;
}

export function formatOrderTimestamp(now = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  const h = now.getHours();
  return `${formatShortDate(now)}, ${h % 12 || 12}:${pad(now.getMinutes())} ${h < 12 ? 'AM' : 'PM'}`;
}

export function generateOrderId(now = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `#JBR${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}${Math.floor(
    1000 + Math.random() * 9000
  )}`;
}
