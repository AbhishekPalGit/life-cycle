import { useEffect, useState } from 'react';
import {
  BANK_ACCOUNTS,
  MIN_INVEST_AMOUNT,
  TRENDING_FUNDS,
  formatINR,
  ordinal,
  parseDigits,
} from '../../data/investData';

export function TrendingBasket({ order, onInvestBasket }) {
  const [selected, setSelected] = useState({});
  const [amounts, setAmounts] = useState(() =>
    Object.fromEntries(TRENDING_FUNDS.map((f) => [f.id, f.defaultAmount]))
  );
  const [bkMode, setBkMode] = useState(order?.sip ? 'sip' : 'lumpsum');
  const [sameSip, setSameSip] = useState(true);
  const [sipEditOpen, setSipEditOpen] = useState(false);
  const [bkFreq, setBkFreq] = useState(order?.freq || 'Monthly');
  const [bkDay, setBkDay] = useState(order?.day || 1);
  const [bkTen, setBkTen] = useState(order?.tenure || 'Until I stop');
  const [detEditOpen, setDetEditOpen] = useState(false);
  const [bkBank, setBkBank] = useState(order?.bank || BANK_ACCOUNTS[0].value);
  const [bkArn, setBkArn] = useState(order?.inter ? order.inter[1] : '');
  const [doneInfo, setDoneInfo] = useState(null);

  useEffect(() => {
    setSelected({});
    setAmounts(Object.fromEntries(TRENDING_FUNDS.map((f) => [f.id, f.defaultAmount])));
    setBkMode(order?.sip ? 'sip' : 'lumpsum');
    setSameSip(true);
    setSipEditOpen(false);
    setBkFreq(order?.freq || 'Monthly');
    setBkDay(order?.day || 1);
    setBkTen(order?.tenure || 'Until I stop');
    setDetEditOpen(false);
    setBkBank(order?.bank || BANK_ACCOUNTS[0].value);
    setBkArn(order?.inter ? order.inter[1] : '');
    setDoneInfo(null);
  }, [order?.id]);

  const selectedFunds = TRENDING_FUNDS.filter((f) => selected[f.id]);
  const totalAmount = selectedFunds.reduce((sum, f) => sum + (amounts[f.id] || 0), 0);
  const hasInvalidAmount = selectedFunds.some((f) => (amounts[f.id] || 0) < MIN_INVEST_AMOUNT);
  const perLabel = bkFreq === 'Quarterly' ? '/qtr' : '/mo';
  const sipSummary = `${bkFreq} · ${ordinal(bkDay)} · ${bkTen}`;

  const matchesOrderSip = (freq, day, ten) =>
    freq === (order?.freq || 'Monthly') &&
    day === (order?.day || 1) &&
    ten === (order?.tenure || 'Until I stop');

  const toggleFund = (id) => {
    if (doneInfo) return;
    setSelected((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAmountChange = (id, raw) => {
    setAmounts((prev) => ({ ...prev, [id]: parseDigits(raw) }));
  };

  const handleSameSipToggle = (checked) => {
    setSameSip(checked);
    if (checked) {
      setBkFreq(order?.freq || 'Monthly');
      setBkDay(order?.day || 1);
      setBkTen(order?.tenure || 'Until I stop');
      setSipEditOpen(false);
    } else {
      setSipEditOpen(true);
    }
  };

  const ctaText = !selectedFunds.length
    ? 'Select funds to invest'
    : bkMode === 'sip'
    ? `Start ${selectedFunds.length} SIP${selectedFunds.length > 1 ? 's' : ''} · ₹${formatINR(
        totalAmount
      )}${perLabel}`
    : `Invest ₹${formatINR(totalAmount)} in ${selectedFunds.length} fund${
        selectedFunds.length > 1 ? 's' : ''
      }`;

  const handleSubmitBasket = () => {
    if (!selectedFunds.length || hasInvalidAmount || doneInfo) return;
    const basketOrderId = `#JBR${(order?.id || '#JBR20261214').slice(4, 12)}${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    const sipNow = bkMode === 'sip';

    onInvestBasket(
      {
        amountText: `₹${formatINR(totalAmount)}`,
        bank: bkBank,
        bankShort: `${bkBank.split(' ')[0]} Bank`,
        orderId: basketOrderId,
      },
      () => {
        setDoneInfo({
          title: sipNow
            ? `${selectedFunds.length} SIP${selectedFunds.length > 1 ? 's' : ''} started · ₹${formatINR(
                totalAmount
              )}${perLabel}`
            : `${selectedFunds.length} fund${
                selectedFunds.length > 1 ? 's' : ''
              } added · ₹${formatINR(totalAmount)}`,
          subtitle: `Order ${basketOrderId}${
            sipNow ? ` · ${sipSummary}` : ''
          } · confirmation sent to your email id`,
        });
      }
    );
  };

  return (
    <div className={`inv-basket ${doneInfo ? 'done' : ''}`}>
      <div className="inv-bk-hero">
        <div className="inv-bk-people">
          <svg width="132" height="84" viewBox="0 0 132 84" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f6dfa4" />
                <stop offset="1" stopColor="#c9a24d" />
              </linearGradient>
              <linearGradient id="gSkin" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset="1" stopColor="#dfe2ff" />
              </linearGradient>
            </defs>
            <g opacity=".55">
              <circle cx="30" cy="30" r="9" fill="#8f8cd6" />
              <path d="M14 58c2-10 8-15 16-15s14 5 16 15" fill="#8f8cd6" />
              <circle cx="102" cy="30" r="9" fill="#8f8cd6" />
              <path d="M86 58c2-10 8-15 16-15s14 5 16 15" fill="#8f8cd6" />
            </g>
            <g>
              <circle cx="46" cy="36" r="10" fill="#b9b7f0" />
              <path d="M28 68c2-12 9-18 18-18s16 6 18 18" fill="#b9b7f0" />
              <circle cx="86" cy="36" r="10" fill="#b9b7f0" />
              <path d="M68 68c2-12 9-18 18-18s16 6 18 18" fill="#b9b7f0" />
            </g>
            <circle
              cx="66"
              cy="40"
              r="12.5"
              fill="url(#gSkin)"
              stroke="url(#gGold)"
              strokeWidth="2.5"
            />
            <path
              d="M44 80c2.5-15 11-22 22-22s19.5 7 22 22"
              fill="url(#gSkin)"
              stroke="url(#gGold)"
              strokeWidth="2.5"
            />
            <path
              d="M112 8l1.6 4.4L118 14l-4.4 1.6L112 20l-1.6-4.4L106 14l4.4-1.6z"
              fill="url(#gGold)"
            />
            <path
              d="M18 10l1 2.8 2.8 1-2.8 1-1 2.8-1-2.8-2.8-1 2.8-1z"
              fill="#f6dfa4"
              opacity=".8"
            />
            <circle cx="66" cy="14" r="7" fill="url(#gGold)" />
            <path
              d="M66 10.5v7M62.5 14h7"
              stroke="#2a2770"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div>
          <div className="inv-bk-kicker">
            <span className="inv-bk-live" />
            What investors are adding now
          </div>
          <div className="inv-bk-t">Trending funds</div>
          <div className="inv-bk-s">
            Add trending funds across equity and debt to spread your risk.
          </div>
        </div>
      </div>

      <div className="inv-bk-grid">
        {TRENDING_FUNDS.map((fund) => {
          const isOn = !!selected[fund.id];
          const amount = amounts[fund.id] || 0;
          const isBad = isOn && amount < MIN_INVEST_AMOUNT;

          return (
            <label
              key={fund.id}
              className={`inv-tf ${isOn ? 'on' : ''} ${isBad ? 'bad' : ''}`}
            >
              <input
                type="checkbox"
                className="inv-tf-ck"
                checked={isOn}
                disabled={!!doneInfo}
                onChange={() => toggleFund(fund.id)}
              />
              <span className="inv-tf-top">
                <span className={`inv-tf-ic ${fund.cls}`}>{fund.code}</span>
                <span className="inv-tf-tick" />
              </span>
              <b>{fund.name}</b>
              <small>
                <i className={`inv-dot ${fund.cls}`} />
                {fund.category}
              </small>
              <em>{fund.badge}</em>

              {isOn && (
                <span
                  className="inv-tf-amt"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                >
                  <span>₹</span>
                  <input
                    inputMode="numeric"
                    aria-label={`Amount for ${fund.name}`}
                    value={amount ? formatINR(amount) : ''}
                    disabled={!!doneInfo}
                    onChange={(e) => handleAmountChange(fund.id, e.target.value)}
                  />
                  <span className="tf-per">{bkMode === 'sip' ? perLabel : ''}</span>
                </span>
              )}
            </label>
          );
        })}
      </div>

      {!doneInfo && (
        <>
          <div className="inv-bk-cfg">
            <div className="inv-bk-mode">
              <span className="inv-bk-lbl">Invest as</span>
              <div className="inv-seg sm">
                <button
                  type="button"
                  className={bkMode === 'lumpsum' ? 'on' : ''}
                  onClick={() => setBkMode('lumpsum')}
                >
                  Lumpsum
                </button>
                <button
                  type="button"
                  className={bkMode === 'sip' ? 'on' : ''}
                  onClick={() => setBkMode('sip')}
                >
                  SIP
                </button>
              </div>
            </div>

            {bkMode === 'sip' && (
              <div className="inv-bk-sip">
                <label className="inv-bk-same">
                  <input
                    type="checkbox"
                    checked={sameSip}
                    onChange={(e) => handleSameSipToggle(e.target.checked)}
                  />
                  <span>
                    Apply same SIP details: <b>{sipSummary}</b>
                  </span>
                </label>
                <button
                  type="button"
                  className="inv-m-more"
                  onClick={() => setSipEditOpen((prev) => !prev)}
                >
                  {sipEditOpen ? 'Done' : 'Edit'}
                </button>

                {sipEditOpen && (
                  <div className="inv-bk-subpanel">
                    <div className="inv-mini">
                      <label>Frequency</label>
                      <select
                        value={bkFreq}
                        onChange={(e) => {
                          const next = e.target.value;
                          setBkFreq(next);
                          setSameSip(matchesOrderSip(next, bkDay, bkTen));
                        }}
                      >
                        <option value="Monthly">Monthly</option>
                        <option value="Quarterly">Quarterly</option>
                      </select>
                    </div>
                    <div className="inv-mini">
                      <label>SIP date</label>
                      <select
                        value={bkDay}
                        onChange={(e) => {
                          const next = Number(e.target.value);
                          setBkDay(next);
                          setSameSip(matchesOrderSip(bkFreq, next, bkTen));
                        }}
                      >
                        {Array.from({ length: 28 }, (_, i) => i + 1).map((d) => (
                          <option key={d} value={d}>
                            {ordinal(d)} of month
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="inv-mini">
                      <label>Tenure</label>
                      <select
                        value={bkTen}
                        onChange={(e) => {
                          const next = e.target.value;
                          setBkTen(next);
                          setSameSip(matchesOrderSip(bkFreq, bkDay, next));
                        }}
                      >
                        <option>Until I stop</option>
                        <option>1 year</option>
                        <option>3 years</option>
                        <option>5 years</option>
                        <option>10 years</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="inv-bk-details">
              <div className="inv-bk-dl">
                <span>Folio</span>
                <b>{order?.folio}</b>
              </div>
              <div className="inv-bk-dl">
                <span>Pay via</span>
                <b>{bkBank.replace(' •••• ', ' ••')}</b>
              </div>
              {order?.inter && (
                <div className="inv-bk-dl">
                  <span>{order.interType === 'ria' ? 'RIA' : 'ARN'}</span>
                  <b>{bkArn || '—'}</b>
                </div>
              )}
              <button
                type="button"
                className="inv-m-more"
                onClick={() => setDetEditOpen((prev) => !prev)}
              >
                {detEditOpen ? 'Done' : 'Edit'}
              </button>
            </div>

            {detEditOpen && (
              <div className="inv-bk-subpanel">
                <div className="inv-mini">
                  <label>Pay via</label>
                  <select value={bkBank} onChange={(e) => setBkBank(e.target.value)}>
                    {BANK_ACCOUNTS.map((b) => (
                      <option key={b.value} value={b.value}>
                        {b.value}
                      </option>
                    ))}
                  </select>
                </div>
                {order?.inter && (
                  <div className="inv-mini">
                    <label>{order.interType === 'ria' ? 'RIA reg. no.' : 'ARN code'}</label>
                    <input
                      className="inv-mini-in"
                      value={bkArn}
                      onChange={(e) => setBkArn(e.target.value)}
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="inv-bk-foot">
            {hasInvalidAmount && <div className="inv-bk-err">Minimum ₹500 per fund</div>}
            <button
              type="button"
              className="inv-cta inv-bk-cta"
              disabled={!selectedFunds.length || hasInvalidAmount}
              onClick={handleSubmitBasket}
            >
              {ctaText}
            </button>
            <div className="inv-bk-via">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              >
                <rect x="5" y="11" width="14" height="9" rx="2" />
                <path d="M8 11V8a4 4 0 018 0v3" />
              </svg>
              Already verified, no OTP needed again
            </div>
          </div>
        </>
      )}

      {doneInfo && (
        <div className="inv-bk-done">
          <div className="inv-bk-done-ic">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </div>
          <div>
            <b>{doneInfo.title}</b>
            <small>{doneInfo.subtitle}</small>
          </div>
        </div>
      )}
    </div>
  );
}
