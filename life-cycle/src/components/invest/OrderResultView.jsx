import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { TrendingBasket } from './TrendingBasket';

function StatusIcon({ state }) {
  if (state === 'success') {
    return (
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    );
  }
  if (state === 'pending') {
    return (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 3h12M6 21h12M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9s10 4 10 9" />
      </svg>
    );
  }
  if (state === 'awaiting') {
    return (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 11a8 8 0 00-14.3-4.9L4 8" />
        <path d="M4 3v5h5" />
        <path d="M4 13a8 8 0 0014.3 4.9L20 16" />
        <path d="M20 21v-5h-5" />
      </svg>
    );
  }
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 7.5v5.5" />
      <circle cx="12" cy="16.6" r=".8" fill="currentColor" />
    </svg>
  );
}

const RetryIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 11a8 8 0 10-2.3 6.3" />
    <path d="M20 4v7h-7" />
  </svg>
);

const HelpIcon = () => (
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
    <path d="M4 14v-2a8 8 0 0116 0v2" />
    <rect x="3" y="14" width="4" height="6" rx="1.5" />
    <rect x="17" y="14" width="4" height="6" rx="1.5" />
  </svg>
);

export function OrderResultView({
  order,
  resultState,
  onChangeState,
  onBackToForm,
  onRetryPayment,
  onInvestBasket,
}) {
  const [awaitingSeconds, setAwaitingSeconds] = useState(15);
  const [busyLabel, setBusyLabel] = useState('');
  const [showTollFree, setShowTollFree] = useState(false);

  useEffect(() => {
    setBusyLabel('');
    setShowTollFree(false);
    if (resultState !== 'awaiting') return undefined;

    setAwaitingSeconds(15);
    const id = setInterval(() => {
      setAwaitingSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          setTimeout(() => onChangeState('success'), 800);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [resultState, onChangeState]);

  const copyMap = {
    success: {
      title: order.sip ? 'SIP started successfully' : 'Investment successful',
      badge: 'Successful',
      desc: order.sip
        ? `Your first instalment of ${order.amt} is received. Units will be allotted upon successful realization of funds, in accordance with the NFO allotment schedule. A confirmation has been sent to your email id.`
        : `Your payment of ${order.amt} is received. Units will be allotted upon successful realization of funds, in accordance with the NFO allotment schedule. A confirmation has been sent to your email id.`,
    },
    pending: {
      title: 'Order pending',
      badge: 'Processing',
      desc: 'Your payment is received and your order is being processed by the AMC.',
    },
    awaiting: {
      title: 'Awaiting bank confirmation',
      badge: 'Awaiting bank callback',
      desc: `We're waiting for confirmation from ${order.bankShort}. Please don't press back or close this window.`,
    },
    failed: {
      title: 'Payment failed',
      badge: 'Failed',
      desc: `Your payment could not be completed. Any amount debited will be refunded to your account within 3–5 business days.${
        order.sip ? ' Your SIP has not been registered.' : ''
      }`,
    },
  };

  const info = copyMap[resultState];
  const isSuccess = resultState === 'success';

  const summaryRows = [
    { label: 'Folio', value: order.folio },
    order.inter ? { label: order.inter[0], value: order.inter[1] } : null,
    { label: 'Payment mode', value: order.payTxt },
    resultState === 'success' || resultState === 'pending'
      ? { label: 'Expected allotment', value: 'As per NFO allotment schedule', hl: true }
      : null,
    resultState === 'awaiting'
      ? { label: 'Status', value: 'Awaiting bank callback', hl: true }
      : null,
    order.sip && resultState === 'success'
      ? { label: 'Next SIP date', value: order.next }
      : null,
    order.sip && resultState === 'success'
      ? { label: 'Future debits', value: order.hasMd ? order.md : 'AutoPay pending approval' }
      : null,
  ].filter(Boolean);

  const runBusyCheck = (label) => {
    setBusyLabel(label);
    setTimeout(() => {
      setBusyLabel('');
      onChangeState('success');
    }, 1200);
  };

  return (
    <div className={`inv-result ${isSuccess ? 'wide' : ''}`}>
      <div className={`inv-res-wrap ${isSuccess ? 'with-side' : 'solo'}`}>
        <div className="inv-res-main">
          <div className="inv-card inv-res-status">
            <div className={`inv-rs-ic ${resultState}`}>
              <StatusIcon state={resultState} />
            </div>
            <div className="inv-rs-t">{info.title}</div>
            <p className="inv-rs-p">{info.desc}</p>

            {resultState === 'awaiting' && (
              <div className="inv-rs-auto">
                {awaitingSeconds > 0
                  ? `Checking again automatically in 0:${String(awaitingSeconds).padStart(2, '0')}`
                  : 'Checking…'}
              </div>
            )}

            <div className="inv-rs-meta">
              <div>
                <small>ORDER ID</small>
                <b>{order.id}</b>
              </div>
              <div>
                <small>DATE &amp; TIME</small>
                <b>{order.ts}</b>
              </div>
            </div>
          </div>

          <div className="inv-card inv-res-sum">
            <div className="inv-rsum-h">
              <b>Transaction summary</b>
              <span className={`inv-badge ${resultState}`}>{info.badge}</span>
            </div>

            <div className="inv-rsum-b">
              <div className="inv-rsum-fund">
                <div className="inv-fund-ic">
                  <svg width="22" height="22" viewBox="0 0 24 24">
                    <path
                      d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5l8-3z"
                      fill="#3a37a0"
                    />
                    <path
                      d="M10 9v6M14 8v7"
                      stroke="#fff"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div>
                  <small>Fund name</small>
                  <b>{order.fund}</b>
                </div>
              </div>

              <div className="inv-rsum-tiles">
                <div className="inv-tile">
                  <small>Investment type</small>
                  <span className="tag2">{order.sip ? `${order.freq} SIP` : 'Lumpsum'}</span>
                </div>
                <div className="inv-tile">
                  <small>Amount</small>
                  <b>{order.amt}</b>
                </div>
              </div>

              {summaryRows.map((row) => (
                <div className="inv-rrow" key={row.label}>
                  <span>{row.label}</span>
                  <b className={row.hl ? 'hl' : ''}>{row.value}</b>
                </div>
              ))}

              {resultState === 'failed' && (
                <div className="inv-r-box err">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                  >
                    <circle cx="12" cy="12" r="9.5" />
                    <path d="M12 7.5v5.5" />
                    <circle cx="12" cy="16.6" r=".8" fill="currentColor" />
                  </svg>
                  <div>
                    <small>Failure reason</small>
                    Bank authorisation timed out
                  </div>
                </div>
              )}

              {resultState === 'success' && order.sip && !order.hasMd && (
                <div className="inv-r-box info">
                  <svg
                    width="18"
                    height="18"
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
                  <div>
                    <small>One last step</small>
                    We&apos;ve sent a UPI AutoPay request for future instalments from {order.next}.
                    Approve it in your UPI app to keep your SIP running.
                    <br />
                    <button
                      type="button"
                      className="inv-r-link"
                      onClick={() => onBackToForm('payment')}
                    >
                      Set up AutoPay now
                    </button>
                  </div>
                </div>
              )}

              {resultState === 'success' && order.sip && order.hasMd && (
                <div className="inv-r-box ok">
                  <svg
                    width="18"
                    height="18"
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
                  <div>
                    Future instalments will be debited {order.freq.toLowerCase()} through your
                    registered mandate ({order.md}).
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="inv-res-actions">
            {resultState === 'success' && (
              <>
                <button
                  type="button"
                  className="inv-cta"
                  onClick={() => onBackToForm()}
                >
                  New Investment
                </button>
                <Link className="inv-btn-sec" to="/">
                  Back to Home
                </Link>
              </>
            )}

            {resultState === 'pending' && (
              <>
                <button
                  type="button"
                  className="inv-cta"
                  disabled={!!busyLabel}
                  onClick={() => runBusyCheck('Checking status…')}
                >
                  {busyLabel ? (
                    <>
                      <span className="inv-spinner" />
                      {busyLabel}
                    </>
                  ) : (
                    <>
                      <RetryIcon />
                      Refresh Status
                    </>
                  )}
                </button>
                <button type="button" className="inv-btn-sec" onClick={() => onBackToForm()}>
                  View Order Details
                </button>
              </>
            )}

            {resultState === 'awaiting' && (
              <>
                <button
                  type="button"
                  className="inv-cta"
                  disabled={!!busyLabel}
                  onClick={() => runBusyCheck('Checking with bank…')}
                >
                  {busyLabel ? (
                    <>
                      <span className="inv-spinner" />
                      {busyLabel}
                    </>
                  ) : (
                    <>
                      <RetryIcon />
                      Check Payment Status
                    </>
                  )}
                </button>
                <button
                  type="button"
                  className="inv-btn-sec"
                  onClick={() => setShowTollFree(true)}
                >
                  <HelpIcon />
                  {showTollFree ? 'Call 1800-XXX-XXXX (toll-free)' : 'Need Help?'}
                </button>
              </>
            )}

            {resultState === 'failed' && (
              <>
                <button type="button" className="inv-cta" onClick={onRetryPayment}>
                  <RetryIcon />
                  Retry Payment
                </button>
                <button
                  type="button"
                  className="inv-btn-sec"
                  onClick={() => onBackToForm('payment')}
                >
                  Change Payment Mode
                </button>
              </>
            )}
          </div>
        </div>

        {isSuccess && (
          <aside>
            <TrendingBasket order={order} onInvestBasket={onInvestBasket} />
          </aside>
        )}
      </div>

      <div className="inv-proto inv-res-proto">
        <span>
          <b>Prototype:</b> view result
        </span>
        <div className="inv-seg sm">
          {[
            ['success', 'Success'],
            ['pending', 'Pending'],
            ['awaiting', 'Awaiting bank'],
            ['failed', 'Failed'],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={resultState === key ? 'on' : ''}
              onClick={() => onChangeState(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
