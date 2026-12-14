export function PaymentLoaderModal({ loader }) {
  if (!loader) return null;

  const { amountText, gatewayLabel, orderId, activeStep } = loader;
  const steps = [
    'OTP verified',
    `Order created · ${orderId}`,
    `Connecting to ${gatewayLabel}`,
  ];

  return (
    <div className="inv-pg-loader" aria-live="polite">
      <div className="inv-pg-card">
        <div className="inv-pg-ring">
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <rect x="5" y="11" width="14" height="9" rx="2" />
            <path d="M8 11V8a4 4 0 018 0v3" />
          </svg>
        </div>
        <div className="inv-pg-t">Redirecting to secure payment gateway</div>
        <div className="inv-pg-s">
          Paying {amountText} via {gatewayLabel}
        </div>

        <ul className="inv-pg-steps">
          {steps.map((label, idx) => {
            let statusClass = '';
            if (idx < activeStep) statusClass = 'done';
            else if (idx === activeStep) statusClass = 'doing';
            return (
              <li key={label} className={statusClass}>
                <span className="st" />
                <span>{label}</span>
              </li>
            );
          })}
        </ul>

        <div className="inv-pg-note">Please don&apos;t press back or refresh this page</div>
      </div>
    </div>
  );
}
