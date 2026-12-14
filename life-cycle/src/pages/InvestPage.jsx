import { useCallback, useMemo, useRef, useState } from 'react';
import { ConfirmOtpModal } from '../components/invest/ConfirmOtpModal';
import { OrderResultView } from '../components/invest/OrderResultView';
import { PaymentLoaderModal } from '../components/invest/PaymentLoaderModal';
import {
  BANK_ACCOUNTS,
  BANK_MANDATES,
  DISTRIBUTOR_OPTIONS,
  FOLIO_DEFAULTS,
  MIN_INVEST_AMOUNT,
  QUICK_ADD_AMOUNTS,
  SIP_DATE_CHIPS,
  addDays,
  amountToWords,
  computeNextSipDate,
  formatINR,
  formatOrderTimestamp,
  formatShortDate,
  generateOrderId,
  getTodayMidnight,
  ordinal,
  parseDigits,
} from '../data/investData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import '../styles/invest.css';

export function InvestPage() {
  useDocumentTitle('Invest');

  const today = useMemo(() => getTodayMidnight(), []);
  const defaultSipDay = useMemo(() => Math.min(addDays(today, 20).getDate(), 28), [today]);

  // Investment amount & mode
  const [amount, setAmount] = useState(40000);
  const [mode, setMode] = useState('lumpsum'); // 'lumpsum' | 'sip'
  const [sipFreq, setSipFreq] = useState('1'); // '1' Monthly | '3' Quarterly
  const [sipTenure, setSipTenure] = useState('perp'); // 'perp' | 'set'
  const [sipDur, setSipDur] = useState('5');
  const [sipDay, setSipDay] = useState(defaultSipDay);

  // Folio, Plan & Intermediary
  const [hasFolio, setHasFolio] = useState(true);
  const [plan, setPlan] = useState('regular'); // 'direct' | 'regular'
  const [inter, setInter] = useState('arn'); // 'amc' | 'ria' | 'arn'

  const [distEditing, setDistEditing] = useState(false);
  const [distOpen, setDistOpen] = useState(false);
  const [distSel, setDistSel] = useState(FOLIO_DEFAULTS.dist.distSel);
  const [arnCode, setArnCode] = useState(FOLIO_DEFAULTS.dist.arnCode);
  const [subArn, setSubArn] = useState(FOLIO_DEFAULTS.dist.subArn);
  const [euin, setEuin] = useState(FOLIO_DEFAULTS.dist.euin);

  const [riaEditing, setRiaEditing] = useState(false);
  const [riaOpen, setRiaOpen] = useState(false);
  const [riaName, setRiaName] = useState(FOLIO_DEFAULTS.ria.riaName);
  const [riaReg, setRiaReg] = useState(FOLIO_DEFAULTS.ria.riaReg);

  // Payment, Bank & Mandate
  const [payMode, setPayMode] = useState('Netbanking');
  const [bank, setBank] = useState(BANK_ACCOUNTS[0].value);
  const [bankOpen, setBankOpen] = useState(false);
  const [addBankNote, setAddBankNote] = useState(false);
  const [mandateId, setMandateId] = useState('upi');
  const [mdConsent, setMdConsent] = useState(false);

  // Modal, Loader & Order Result
  const [modalOpen, setModalOpen] = useState(false);
  const [loader, setLoader] = useState(null);
  const [order, setOrder] = useState(null);
  const [resultState, setResultState] = useState(null); // null | 'success' | 'pending' | 'awaiting' | 'failed'

  const paymentSectionRef = useRef(null);
  const arnInputRef = useRef(null);
  const riaNameRef = useRef(null);

  const nextSipDateText = useMemo(
    () => formatShortDate(computeNextSipDate(sipDay, today)),
    [sipDay, today]
  );

  const todayText = useMemo(() => formatShortDate(today), [today]);

  const isQuarterly = sipFreq === '3';
  const perShort = isQuarterly ? 'qtr' : 'mo';
  const amountInvalid = amount < MIN_INVEST_AMOUNT;

  const isDirect = plan === 'direct';
  const isRia = isDirect && inter === 'ria';
  const isRegular = plan === 'regular';

  const distUnlocked = distEditing || !hasFolio;
  const riaUnlocked = riaEditing || !hasFolio;

  const arnMissing = isRegular && !arnCode.trim();
  const riaMissing = isRia && (!riaReg.trim() || !riaName.trim());

  const bankMandates = BANK_MANDATES[bank] || [];
  const hasMandates = bankMandates.length > 0;
  const activeMandate = hasMandates
    ? bankMandates.find((m) => m.id === mandateId) || bankMandates[0]
    : null;
  const mandateOverLimit = mode === 'sip' && !!(activeMandate && amount > activeMandate.limit);
  const needMandateConsent = mode === 'sip' && !hasMandates && !mdConsent;

  const ctaDisabled =
    amountInvalid || arnMissing || riaMissing || mandateOverLimit || needMandateConsent;

  const ctaAmountLabel = amount
    ? `₹${formatINR(amount)}${mode === 'sip' ? `/${perShort}` : ''}`
    : '';
  const summaryAmountLabel = `₹${formatINR(amount)}${
    mode === 'sip' ? (isQuarterly ? ' / quarter' : ' / month') : ''
  }`;

  const handlePlanSwitch = (nextPlan) => {
    setPlan(nextPlan);
    if (nextPlan === 'direct' && inter === 'arn') {
      setInter('amc');
    } else if (nextPlan === 'regular') {
      setInter('arn');
    }
  };

  const handleHasFolioToggle = (checked) => {
    setHasFolio(checked);
    setDistEditing(false);
    setRiaEditing(false);
    setDistOpen(!checked);
    setRiaOpen(!checked);

    if (checked) {
      setDistSel(FOLIO_DEFAULTS.dist.distSel);
      setArnCode(FOLIO_DEFAULTS.dist.arnCode);
      setSubArn(FOLIO_DEFAULTS.dist.subArn);
      setEuin(FOLIO_DEFAULTS.dist.euin);
      setRiaName(FOLIO_DEFAULTS.ria.riaName);
      setRiaReg(FOLIO_DEFAULTS.ria.riaReg);
    } else {
      setDistSel('__');
      setArnCode('');
      setSubArn('');
      setEuin('');
      setRiaName('');
      setRiaReg('');
    }
  };

  const handleBankChange = (nextBank) => {
    setBank(nextBank);
    setBankOpen(false);
    const nextList = BANK_MANDATES[nextBank] || [];
    if (nextList.length) {
      setMandateId(nextList[0].id);
    }
  };

  const runGatewayLoader = useCallback(({ amountText, pay, bankShort, orderId }, onDone) => {
    const gatewayLabel =
      pay === 'UPI'
        ? 'your UPI app'
        : pay === 'RTGS'
        ? 'NEFT/RTGS payment details'
        : `${bankShort.replace(' Bank', '')} Netbanking`;

    setLoader({ amountText, gatewayLabel, orderId, activeStep: 0 });
    setTimeout(() => setLoader((prev) => (prev ? { ...prev, activeStep: 1 } : null)), 500);
    setTimeout(() => setLoader((prev) => (prev ? { ...prev, activeStep: 2 } : null)), 1400);
    setTimeout(() => setLoader((prev) => (prev ? { ...prev, activeStep: 3 } : null)), 2300);
    setTimeout(() => {
      setLoader(null);
      onDone();
    }, 2800);
  }, []);

  const buildOrderSnapshot = () => {
    const now = new Date();
    const isSip = mode === 'sip';
    return {
      id: generateOrderId(now),
      ts: formatOrderTimestamp(now),
      sip: isSip,
      amt: `₹${formatINR(amount)}`,
      freq: isQuarterly ? 'Quarterly' : 'Monthly',
      fund: `JioBlackRock Life Cycle Fund - Growth - ${isDirect ? 'Direct' : 'Regular'}`,
      folio: FOLIO_DEFAULTS.folioLabel,
      pay: payMode,
      bank,
      bankShort: `${bank.split(' ')[0]} Bank`,
      payTxt: payMode === 'RTGS' ? `NEFT/RTGS (${bank})` : `${payMode} (${bank})`,
      inter: isRegular
        ? ['Distributor ARN', arnCode.trim()]
        : isRia
        ? ['RIA reg. no.', riaReg.trim()]
        : null,
      interType: isRegular ? 'arn' : isRia ? 'ria' : 'amc',
      next: nextSipDateText,
      hasMd: hasMandates,
      day: sipDay,
      tenure: sipTenure === 'set' ? `${sipDur} year${sipDur === '1' ? '' : 's'}` : 'Until I stop',
      md: activeMandate ? activeMandate.short : null,
    };
  };

  const handleConfirmVerify = () => {
    const snapshot = buildOrderSnapshot();
    setOrder(snapshot);
    setModalOpen(false);
    runGatewayLoader(
      {
        amountText: snapshot.amt,
        pay: snapshot.pay,
        bankShort: snapshot.bankShort,
        orderId: snapshot.id,
      },
      () => {
        setResultState('success');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    );
  };

  const handleBackToForm = useCallback((section) => {
    setResultState(null);
    if (section === 'payment') {
      setTimeout(() => {
        paymentSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleRetryPayment = useCallback(() => {
    if (!order) return;
    runGatewayLoader(
      {
        amountText: order.amt,
        pay: order.pay,
        bankShort: order.bankShort,
        orderId: order.id,
      },
      () => setResultState('success')
    );
  }, [order, runGatewayLoader]);

  const handleInvestBasket = useCallback(
    (basketPayload, onComplete) => {
      runGatewayLoader(
        {
          amountText: basketPayload.amountText,
          pay: order?.pay || 'Netbanking',
          bankShort: basketPayload.bankShort,
          orderId: basketPayload.orderId,
        },
        onComplete
      );
    },
    [order?.pay, runGatewayLoader]
  );

  const interOptions = isDirect
    ? [
        ['amc', 'JBRL AMC'],
        ['ria', 'RIA'],
      ]
    : [['arn', 'ARN']];

  const interSummaryCode = (isRia ? riaReg : arnCode).trim();
  const isCustomDay = !SIP_DATE_CHIPS.includes(sipDay);

  return (
    <div className="inv-scope">
      {/* Compact Fund Context Bar directly under Home Page Header */}
      <div className="inv-fundbar">
        <div className="inv-fundbar-in">
          {resultState ? (
            <div className="inv-brand-res">
              <div className="inv-fund-ic">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#2d2b7a"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 10l9-6 9 6" />
                  <path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18" />
                </svg>
              </div>
              <div className="inv-brand-res-t">JioBlackRock Mutual Fund · Order Confirmation</div>
            </div>
          ) : (
            <>
              <div className="inv-fund-ic">
                <svg width="22" height="22" viewBox="0 0 24 24">
                  <path
                    d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5l8-3z"
                    fill="#3a37a0"
                  />
                  <path d="M10 9v6M14 8v7" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div style={{ minWidth: 0 }}>
                <div className="inv-fund-name">JioBlackRock Life Cycle Fund</div>
                <div className="inv-tags">
                  <span className="inv-tag">Equity</span>
                  <span className="inv-tag">Index Fund</span>
                  <span className="inv-tag">Growth</span>
                </div>
              </div>
              <div className="inv-fundbar-meta">
                <span className="inv-pill-nfo">NFO · 9–23 Dec 2026</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Main Checkout OR Confirmation Screen */}
      {resultState && order ? (
        <OrderResultView
          order={order}
          resultState={resultState}
          onChangeState={setResultState}
          onBackToForm={handleBackToForm}
          onRetryPayment={handleRetryPayment}
          onInvestBasket={handleInvestBasket}
        />
      ) : (
        <div className="inv-wrap">
          <div className="inv-col">
            {/* 1. Investment Amount */}
            <div className="inv-card">
              <div className="inv-invest-title">I want to invest</div>
              <label className={`inv-amount-box ${amount > 0 && amountInvalid ? 'err' : ''}`}>
                <span className="inv-rupee">₹</span>
                <input
                  className="inv-amount-in"
                  inputMode="numeric"
                  aria-label="Investment amount"
                  value={amount ? formatINR(amount) : ''}
                  onChange={(e) => setAmount(parseDigits(e.target.value))}
                />
                <span className="inv-freq">
                  {mode === 'sip' ? (isQuarterly ? 'per quarter' : 'per month') : 'one-time'}
                </span>
              </label>

              <div className="inv-amt-meta">
                <span className="inv-words">
                  {amount ? amountToWords(amount) : 'Enter an amount'}
                </span>
                <span className={`inv-min ${amount > 0 && amountInvalid ? 'err' : ''}`}>
                  Min ₹500
                </span>
              </div>

              <div className="inv-chips">
                {QUICK_ADD_AMOUNTS.map((add) => (
                  <button
                    key={add}
                    type="button"
                    className="inv-chip"
                    onClick={() => setAmount((prev) => prev + add)}
                  >
                    + ₹{formatINR(add)}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Lumpsum / SIP */}
            <div className="inv-card" style={{ padding: 14 }}>
              <div className="inv-mode-tabs" role="tablist" aria-label="Investment type">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'lumpsum'}
                  className={mode === 'lumpsum' ? 'on' : ''}
                  onClick={() => setMode('lumpsum')}
                >
                  <span className="mt-ic">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
                    </svg>
                  </span>
                  <span className="mt-txt">
                    <b>Lumpsum</b>
                    <small>One-time investment</small>
                  </span>
                  <span className="mt-dot" />
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'sip'}
                  className={mode === 'sip' ? 'on' : ''}
                  onClick={() => setMode('sip')}
                >
                  <span className="mt-ic">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 12a9 9 0 11-3-6.7" />
                      <path d="M21 4v5h-5" />
                      <path d="M12 8v4l3 2" />
                    </svg>
                  </span>
                  <span className="mt-txt">
                    <b>SIP</b>
                    <small>Invest regularly, auto-debit</small>
                  </span>
                  <span className="mt-dot" />
                </button>
              </div>

              {mode === 'sip' && (
                <div className="inv-sip-dates">
                  <div className="inv-sip-row">
                    <div className="inv-mini">
                      <label htmlFor="sipFreq">Frequency</label>
                      <select
                        id="sipFreq"
                        value={sipFreq}
                        onChange={(e) => setSipFreq(e.target.value)}
                      >
                        <option value="1">Monthly</option>
                        <option value="3">Quarterly</option>
                      </select>
                    </div>

                    <div className="inv-mini">
                      <label htmlFor="sipTenure">Tenure</label>
                      <select
                        id="sipTenure"
                        value={sipTenure}
                        onChange={(e) => setSipTenure(e.target.value)}
                      >
                        <option value="perp">Until I stop</option>
                        <option value="set">Set tenure</option>
                      </select>
                    </div>

                    {sipTenure === 'set' && (
                      <div className="inv-mini">
                        <label htmlFor="sipDur">Duration</label>
                        <select
                          id="sipDur"
                          value={sipDur}
                          onChange={(e) => setSipDur(e.target.value)}
                        >
                          <option value="1">1 year</option>
                          <option value="3">3 years</option>
                          <option value="5">5 years</option>
                          <option value="10">10 years</option>
                          <option value="15">15 years</option>
                        </select>
                      </div>
                    )}
                  </div>

                  <div className="inv-day-wrap">
                    <span className="inv-mini">
                      <label>SIP date</label>
                    </span>
                    <div className="inv-day-row">
                      {SIP_DATE_CHIPS.map((d) => (
                        <button
                          key={d}
                          type="button"
                          className={`inv-day ${sipDay === d ? 'on' : ''}`}
                          onClick={() => setSipDay(d)}
                        >
                          {d}
                        </button>
                      ))}

                      <label
                        className={`inv-more-day ${isCustomDay ? 'on' : ''}`}
                        title="Pick another date"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        >
                          <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
                          <path d="M3.5 10h17M8 3v4M16 3v4" />
                        </svg>
                        <span>{isCustomDay ? sipDay : ''}</span>
                        <select
                          aria-label="Other SIP date"
                          value={sipDay}
                          onChange={(e) => setSipDay(Number(e.target.value))}
                        >
                          {Array.from({ length: 28 }, (_, i) => i + 1).map((d) => (
                            <option key={d} value={d}>
                              {ordinal(d)}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>
                  </div>

                  <div className="inv-nfo-note">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <circle cx="12" cy="12" r="9.5" />
                      <path d="M12 11v5" />
                      <circle cx="12" cy="7.8" r=".6" fill="currentColor" />
                    </svg>
                    <span>
                      NFO: first instalment will be debited <b>today, {todayText}</b>
                    </span>
                  </div>

                  <div className="inv-next-sip">
                    <div>
                      <div className="inv-ns-label">Next SIP date</div>
                      <div className="inv-ns-val">{nextSipDateText}</div>
                      <div className="inv-ns-sub">
                        Then every {isQuarterly ? 'quarter' : 'month'}
                        {sipTenure === 'set'
                          ? ` for ${sipDur} year${sipDur === '1' ? '' : 's'}`
                          : ' until you stop'}
                      </div>
                    </div>
                    <span className="inv-ns-hint">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 3l8 3v5c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10V6l8-3z" />
                        <path d="M9 12l2 2 4-4" />
                      </svg>
                      {hasMandates
                        ? 'Will be debited through your registered mandate'
                        : 'AutoPay will be set up after your first payment'}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* 3. Folio & Plan */}
            <div className="inv-card">
              <div className="inv-row-between">
                <div>
                  <div className="inv-label">Folio</div>
                  <div className="inv-val">{FOLIO_DEFAULTS.folioLabel}</div>
                </div>
                <button
                  type="button"
                  className="inv-edit-btn"
                  aria-label="Toggle folio prefill state"
                  title="Toggle pre-filled folio details"
                  onClick={() => handleHasFolioToggle(!hasFolio)}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 20h4L19 9l-4-4L4 16v4z" />
                    <path d="M13.5 6.5l4 4" />
                  </svg>
                </button>
              </div>

              <div className="inv-divider" />

              <div className="inv-plan-grid">
                <div>
                  <span className="inv-label">Plan</span>
                  <div className="inv-seg sm">
                    <button
                      type="button"
                      className={isDirect ? 'on' : ''}
                      onClick={() => handlePlanSwitch('direct')}
                    >
                      Direct
                    </button>
                    <button
                      type="button"
                      className={isRegular ? 'on' : ''}
                      onClick={() => handlePlanSwitch('regular')}
                    >
                      Regular
                    </button>
                  </div>
                </div>

                <div>
                  <span className="inv-label">Intermediary</span>
                  <div className="inv-seg sm">
                    {interOptions.map(([val, label]) => (
                      <button
                        key={val}
                        type="button"
                        className={inter === val ? 'on' : ''}
                        onClick={() => setInter(val)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {isDirect && inter === 'amc' && (
                <div className="inv-direct-note">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  >
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  Investing directly with JBRL AMC. No distributor commission applies.
                </div>
              )}

              {/* RIA panel (Direct + RIA) */}
              {isRia && (
                <div
                  className={`inv-exp ${riaOpen ? 'open' : ''} ${!riaUnlocked ? 'locked' : ''}`}
                >
                  <div className="inv-dist-head">
                    <div className="inv-exp-ic">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 3l8 3v5c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10V6l8-3z" />
                        <path d="M9 12l2 2 4-4" />
                      </svg>
                    </div>
                    <div className="inv-dist-sel">
                      <div className="inv-lbl-row">
                        <span className="inv-label" style={{ fontSize: 12 }}>
                          Registered Investment Adviser
                        </span>
                        {hasFolio && (
                          <span className={`inv-src-badge ${riaEditing ? 'edited' : ''}`}>
                            {riaEditing ? 'Edited' : 'From folio'}
                          </span>
                        )}
                      </div>
                      <div className="inv-exp-t">
                        {riaName.trim() || 'Add adviser details'}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="inv-chev-btn"
                      aria-expanded={riaOpen}
                      onClick={() => setRiaOpen((prev) => !prev)}
                    >
                      <span className="inv-chev-lbl">Details</span>
                      <svg
                        className="inv-chev"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>
                  </div>

                  {riaMissing && !riaOpen && (
                    <div className="inv-arn-err top">
                      RIA name and registration no. are required. Tap Details to add them.
                    </div>
                  )}

                  <div className="inv-exp-body">
                    <div className="inv-exp-inner">
                      <div className="inv-exp-pad">
                        {hasFolio && (
                          <div className="inv-lock-bar">
                            <span className="inv-lk-msg">
                              <svg
                                width="13"
                                height="13"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                              >
                                <rect x="5" y="11" width="14" height="9" rx="2" />
                                <path d="M8 11V8a4 4 0 018 0v3" />
                              </svg>
                              <span>
                                {riaEditing
                                  ? 'Changes apply to this investment only'
                                  : 'Pre-filled from your folio'}
                              </span>
                            </span>
                            {!riaEditing ? (
                              <button
                                type="button"
                                className="inv-lk-btn"
                                onClick={() => {
                                  setRiaEditing(true);
                                  setTimeout(() => riaNameRef.current?.focus(), 20);
                                }}
                              >
                                Edit
                              </button>
                            ) : (
                              <button
                                type="button"
                                className="inv-lk-btn"
                                onClick={() => {
                                  setRiaEditing(false);
                                  setRiaName(FOLIO_DEFAULTS.ria.riaName);
                                  setRiaReg(FOLIO_DEFAULTS.ria.riaReg);
                                }}
                              >
                                Reset to folio details
                              </button>
                            )}
                          </div>
                        )}

                        <div className="inv-fields">
                          <div className="inv-field full">
                            <label>
                              RIA Name <span className="inv-req">*</span>
                            </label>
                            <input
                              ref={riaNameRef}
                              placeholder="Enter adviser name"
                              readOnly={!riaUnlocked}
                              value={riaName}
                              onChange={(e) => setRiaName(e.target.value)}
                            />
                          </div>
                          <div className={`inv-field full ${riaMissing ? 'bad' : ''}`}>
                            <label>
                              RIA Registration No. <span className="inv-req">*</span>
                            </label>
                            <input
                              placeholder="INAXXXXXXXXX"
                              readOnly={!riaUnlocked}
                              value={riaReg}
                              onChange={(e) => setRiaReg(e.target.value)}
                            />
                            {riaMissing && (
                              <div className="inv-arn-err inline">
                                RIA name and registration no. are mandatory.
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="inv-disclaimer">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                          >
                            <circle cx="12" cy="12" r="9.5" />
                            <path d="M12 8v5" />
                            <circle cx="12" cy="16.5" r=".6" fill="currentColor" />
                          </svg>
                          <span>
                            I authorise JioBlackRock to share my transaction details with the above
                            SEBI-registered investment adviser.
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Distributor panel (Regular plan) */}
              {isRegular && (
                <div
                  className={`inv-exp ${distOpen ? 'open' : ''} ${!distUnlocked ? 'locked' : ''}`}
                >
                  <div className="inv-dist-head">
                    <div className="inv-exp-ic">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="8" r="3.5" />
                        <path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" />
                      </svg>
                    </div>
                    <div className="inv-dist-sel">
                      <div className="inv-lbl-row">
                        <label htmlFor="distSel" className="inv-label" style={{ fontSize: 12 }}>
                          Distributor
                        </label>
                        {hasFolio && (
                          <span className={`inv-src-badge ${distEditing ? 'edited' : ''}`}>
                            {distEditing ? 'Edited' : 'From folio'}
                          </span>
                        )}
                      </div>
                      <select
                        id="distSel"
                        disabled={!distUnlocked}
                        value={distSel}
                        onChange={(e) => {
                          const v = e.target.value;
                          setDistSel(v);
                          setArnCode(v === '__' ? '' : v);
                          if (!v) setDistOpen(true);
                        }}
                      >
                        <option value="__" disabled>
                          Select distributor
                        </option>
                        {DISTRIBUTOR_OPTIONS.map((opt) => (
                          <option key={opt.label} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <button
                      type="button"
                      className="inv-chev-btn"
                      aria-expanded={distOpen}
                      onClick={() => setDistOpen((prev) => !prev)}
                    >
                      <span className="inv-chev-lbl">Details</span>
                      <svg
                        className="inv-chev"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>
                  </div>

                  {arnMissing && !distOpen && (
                    <div className="inv-arn-err top">
                      ARN code is required. Tap Details to add it.
                    </div>
                  )}

                  <div className="inv-exp-body">
                    <div className="inv-exp-inner">
                      <div className="inv-exp-pad">
                        {hasFolio && (
                          <div className="inv-lock-bar">
                            <span className="inv-lk-msg">
                              <svg
                                width="13"
                                height="13"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                              >
                                <rect x="5" y="11" width="14" height="9" rx="2" />
                                <path d="M8 11V8a4 4 0 018 0v3" />
                              </svg>
                              <span>
                                {distEditing
                                  ? 'Changes apply to this investment only'
                                  : 'Pre-filled from your folio'}
                              </span>
                            </span>
                            {!distEditing ? (
                              <button
                                type="button"
                                className="inv-lk-btn"
                                onClick={() => {
                                  setDistEditing(true);
                                  setTimeout(() => arnInputRef.current?.focus(), 20);
                                }}
                              >
                                Edit
                              </button>
                            ) : (
                              <button
                                type="button"
                                className="inv-lk-btn"
                                onClick={() => {
                                  setDistEditing(false);
                                  setDistSel(FOLIO_DEFAULTS.dist.distSel);
                                  setArnCode(FOLIO_DEFAULTS.dist.arnCode);
                                  setSubArn(FOLIO_DEFAULTS.dist.subArn);
                                  setEuin(FOLIO_DEFAULTS.dist.euin);
                                }}
                              >
                                Reset to folio details
                              </button>
                            )}
                          </div>
                        )}

                        <div className="inv-fields">
                          <div className={`inv-field ${arnMissing ? 'bad' : ''}`}>
                            <label>
                              ARN Code <span className="inv-req">*</span>
                            </label>
                            <input
                              ref={arnInputRef}
                              placeholder="ARN-XXXXXX"
                              readOnly={!distUnlocked}
                              value={arnCode}
                              onChange={(e) => setArnCode(e.target.value)}
                            />
                            {arnMissing && (
                              <div className="inv-arn-err inline">
                                ARN code is mandatory for Regular plan.
                              </div>
                            )}
                          </div>

                          <div className="inv-field">
                            <label>Sub ARN Code</label>
                            <input
                              placeholder="Optional"
                              readOnly={!distUnlocked}
                              value={subArn}
                              onChange={(e) => setSubArn(e.target.value)}
                            />
                          </div>

                          <div className="inv-field full">
                            <label>EUIN No.</label>
                            <input
                              placeholder="Optional"
                              readOnly={!distUnlocked}
                              value={euin}
                              onChange={(e) => setEuin(e.target.value)}
                            />
                          </div>
                        </div>

                        <div className="inv-disclaimer">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                          >
                            <circle cx="12" cy="12" r="9.5" />
                            <path d="M12 8v5" />
                            <circle cx="12" cy="16.5" r=".6" fill="currentColor" />
                          </svg>
                          <span>
                            If EUIN is left blank, I confirm this is an execution-only transaction,
                            made without any interaction or advice from the distributor&apos;s
                            employee, relationship manager or sales person, and notwithstanding any
                            advice on its suitability that they may have given.
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 4. Payment Mode & Bank */}
            <div className="inv-card" ref={paymentSectionRef}>
              <div className="inv-sec-title">Payment mode</div>
              <div className="inv-seg">
                {['Netbanking', 'UPI', 'RTGS'].map((pm) => (
                  <button
                    key={pm}
                    type="button"
                    className={payMode === pm ? 'on' : ''}
                    onClick={() => setPayMode(pm)}
                  >
                    {pm}
                  </button>
                ))}
              </div>

              <div className={`inv-exp ${bankOpen ? 'open' : ''}`}>
                <button
                  type="button"
                  className="inv-exp-head"
                  aria-expanded={bankOpen}
                  onClick={() => setBankOpen((prev) => !prev)}
                >
                  <div className="inv-exp-ic">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    >
                      <rect x="3" y="6" width="18" height="13" rx="2.5" />
                      <path d="M3 10.5h18M7 15h4" />
                    </svg>
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div className="inv-exp-t">{bank}</div>
                    <div className="inv-exp-s">Autopay · Net Banking · UPI</div>
                  </div>
                  <svg
                    className="inv-chev"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>

                <div className="inv-exp-body">
                  <div className="inv-exp-inner">
                    <div className="inv-exp-pad">
                      {BANK_ACCOUNTS.map((acct) => (
                        <label className="inv-bank" key={acct.value}>
                          <input
                            type="radio"
                            name="bank"
                            checked={bank === acct.value}
                            onChange={() => handleBankChange(acct.value)}
                          />
                          <div>
                            <div className="b-n">{acct.value}</div>
                            <div className="b-s">{acct.sub}</div>
                          </div>
                        </label>
                      ))}
                      <button
                        type="button"
                        className="inv-add-bank"
                        onClick={() => setAddBankNote((prev) => !prev)}
                      >
                        + Add another bank
                      </button>
                      {addBankNote && (
                        <div className="inv-pay-note" style={{ color: 'var(--brand-600)' }}>
                          Additional bank accounts can be verified via penny-drop in your folio
                          profile.
                        </div>
                      )}
                      <div className="inv-pay-note">
                        Payment must be made from a bank account registered in your folio.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* SIP AutoPay Mandate */}
              {mode === 'sip' && (
                <div className={`inv-mandate ${needMandateConsent ? 'need' : ''}`}>
                  {hasMandates ? (
                    <div>
                      <div className="inv-mini" style={{ width: '100%' }}>
                        <label htmlFor="mdSel">AutoPay mandate for future instalments</label>
                        <select
                          id="mdSel"
                          style={{ width: '100%' }}
                          value={activeMandate?.id || ''}
                          onChange={(e) => setMandateId(e.target.value)}
                        >
                          {bankMandates.map((m) => (
                            <option key={m.id} value={m.id}>
                              {m.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      {mandateOverLimit ? (
                        <div className="inv-md-note warn">
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                          >
                            <circle cx="12" cy="12" r="9.5" />
                            <path d="M12 8v5" />
                            <circle cx="12" cy="16.5" r=".6" fill="currentColor" />
                          </svg>
                          <span>
                            SIP amount is above this mandate&apos;s ₹
                            {formatINR(activeMandate.limit)} limit. Choose another mandate or lower
                            the amount.
                          </span>
                        </div>
                      ) : (
                        <div className="inv-md-note ok">
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                          <span>
                            Today&apos;s first instalment is paid now; subsequent SIP debits will be
                            set on this mandate.
                          </span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <label className="inv-md-consent">
                      <input
                        type="checkbox"
                        checked={mdConsent}
                        onChange={(e) => setMdConsent(e.target.checked)}
                      />
                      <span>
                        <b>Set up AutoPay after my first payment</b>
                        <small>
                          No AutoPay mandate on {bank.replace(' •••• ', ' ••')} yet. After
                          today&apos;s payment succeeds, we&apos;ll send you a one-tap UPI AutoPay
                          request so your SIP from {nextSipDateText} continues automatically.
                        </small>
                      </span>
                    </label>
                  )}
                </div>
              )}
            </div>

            <label className="inv-proto">
              <input
                type="checkbox"
                checked={hasFolio}
                onChange={(e) => handleHasFolioToggle(e.target.checked)}
              />
              <span>
                <b>Prototype:</b> folio already has intermediary details (untick to see the empty
                state)
              </span>
            </label>
          </div>

          {/* Right Sticky Sidebar: Summary + Confirm */}
          <aside className="inv-col inv-side">
            <div className="inv-card inv-summary inv-desk-only">
              <div className="inv-sec-title">Summary</div>
              <div className="s-row">
                <span>Fund</span>
                <b>Life Cycle Fund</b>
              </div>
              <div className="s-row">
                <span>Type</span>
                <b>
                  {mode === 'sip'
                    ? isQuarterly
                      ? 'Quarterly SIP'
                      : 'Monthly SIP'
                    : 'Lumpsum'}
                </b>
              </div>
              <div className="s-row">
                <span>Plan</span>
                <b>{isDirect ? 'Direct' : 'Regular'} · Growth</b>
              </div>
              {(isRegular || isRia) && (
                <div className="s-row">
                  <span>{isRia ? 'RIA reg. no.' : 'ARN'}</span>
                  <b style={{ color: interSummaryCode ? undefined : 'var(--err)' }}>
                    {interSummaryCode || '—'}
                  </b>
                </div>
              )}
              <div className="s-row">
                <span>Pay via</span>
                <b>{payMode}</b>
              </div>
              {mode === 'sip' && (
                <div className="s-row">
                  <span>Future debits</span>
                  <b>{hasMandates ? activeMandate?.short : 'AutoPay after 1st payment'}</b>
                </div>
              )}
              <div className="s-row s-total">
                <span>Amount</span>
                <b>{summaryAmountLabel}</b>
              </div>
            </div>

            <div className="inv-card inv-confirm">
              <button
                type="button"
                className="inv-cta"
                disabled={ctaDisabled}
                onClick={() => setModalOpen(true)}
              >
                {mode === 'sip' ? 'Start SIP' : 'Invest'} <span>{ctaAmountLabel}</span>
              </button>
              <div className="inv-secure">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                >
                  <rect x="5" y="11" width="14" height="9" rx="2" />
                  <path d="M8 11V8a4 4 0 018 0v3" />
                </svg>
                SEBI Registered Mutual Fund · 256-bit SSL
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Confirm & Verify OTP Modal */}
      <ConfirmOtpModal
        open={modalOpen}
        payMode={payMode}
        subtitle={`${mode === 'sip' ? 'SIP ' : 'Lumpsum '}${ctaAmountLabel} · Life Cycle Fund · ${bank.replace(
          ' •••• ',
          ' ••'
        )}`}
        ctaAmountLabel={ctaAmountLabel.replace('/mo', '').replace('/qtr', '')}
        onClose={() => setModalOpen(false)}
        onVerify={handleConfirmVerify}
      />

      {/* Payment Gateway Loader */}
      <PaymentLoaderModal loader={loader} />
    </div>
  );
}
