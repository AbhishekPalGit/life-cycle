import { useEffect, useRef, useState } from 'react';
import { DECLARATIONS, NAV_DETAILS } from '../../data/investData';

export function ConfirmOtpModal({ open, payMode, subtitle, ctaAmountLabel, onClose, onVerify }) {
  const [accepted, setAccepted] = useState(true);
  const [navOpen, setNavOpen] = useState(false);
  const [docsOpen, setDocsOpen] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [seconds, setSeconds] = useState(30);
  const otpRefs = useRef([]);

  useEffect(() => {
    if (!open) return undefined;
    setAccepted(true);
    setNavOpen(false);
    setDocsOpen(false);
    setOtp(['', '', '', '', '', '']);
    setSeconds(30);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusId = setTimeout(() => otpRefs.current[0]?.focus(), 180);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      clearTimeout(focusId);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open || seconds <= 0) return undefined;
    const id = setInterval(() => {
      setSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [open, seconds]);

  if (!open) return null;

  const navInfo = NAV_DETAILS[payMode] || NAV_DETAILS.Netbanking;
  const otpCode = otp.join('');
  const canSubmit = otpCode.length === 6 && accepted;

  const handleDigitChange = (index, value) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const next = [...otp];
    next[index] = digit;
    setOtp(next);
    if (digit && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const next = [...otp];
      next[index - 1] = '';
      setOtp(next);
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const pasted = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    const next = ['', '', '', '', '', ''];
    pasted.split('').forEach((c, idx) => {
      next[idx] = c;
    });
    setOtp(next);
    otpRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const handleResend = () => {
    setOtp(['', '', '', '', '', '']);
    setSeconds(30);
    otpRefs.current[0]?.focus();
  };

  return (
    <div
      className="inv-modal-bg"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="inv-modal" role="dialog" aria-modal="true" aria-labelledby="invModalTitle">
        <div className="inv-m-head">
          <div style={{ minWidth: 0 }}>
            <div className="inv-m-title" id="invModalTitle">
              Confirm &amp; verify
            </div>
            <div className="inv-m-sub">{subtitle}</div>
          </div>
          <button type="button" className="inv-m-x" aria-label="Close" onClick={onClose}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="inv-m-grid">
          <div className="inv-m-left">
            <div className="inv-m-row">
              <div className="inv-m-ic">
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
                  <path d="M3 17l6-6 4 4 8-8" />
                  <path d="M14 7h7v7" />
                </svg>
              </div>
              <div className="inv-m-rtxt">
                <div className="inv-m-rl">Applicable NAV · {payMode}</div>
                <div className="inv-m-rv">{navInfo.val}</div>
              </div>
              <button
                type="button"
                className="inv-m-more"
                onClick={() => setNavOpen((prev) => !prev)}
              >
                {navOpen ? 'Hide' : 'Details'}
              </button>
            </div>

            <div className={`inv-m-det ${navOpen ? 'open' : ''}`}>
              <div>
                <p>{navInfo.note}</p>
                {navInfo.bankWarn && (
                  <p className="inv-m-warn">
                    Banks without net banking (e.g. Citibank or some PSU banks) can&apos;t use this
                    option. Choose UPI or NEFT/RTGS instead.
                  </p>
                )}
              </div>
            </div>

            <label className="inv-m-row inv-m-agree">
              <input
                type="checkbox"
                checked={accepted}
                onChange={(e) => setAccepted(e.target.checked)}
              />
              <div className="inv-m-rtxt">
                <div className="inv-m-rv" style={{ fontSize: 13.5 }}>
                  I accept the declarations
                </div>
                <div className="inv-m-rl">Nominee status, KIM, SID, T&amp;Cs and KYC</div>
              </div>
              <button
                type="button"
                className="inv-m-more"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setDocsOpen((prev) => !prev);
                }}
              >
                {docsOpen ? 'Hide' : 'View'}
              </button>
            </label>

            <div className={`inv-m-det ${docsOpen ? 'open' : ''}`}>
              <div>
                <ul>
                  {DECLARATIONS.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="inv-m-right">
            <div className="inv-otp-lbl">Enter the 6-digit OTP</div>
            <div className="inv-otp-to">Sent to +91 ••••• 43210 &amp; registered email</div>

            <div className="inv-otp">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(node) => {
                    otpRefs.current[index] = node;
                  }}
                  inputMode="numeric"
                  maxLength={1}
                  aria-label={`OTP digit ${index + 1}`}
                  className={digit ? 'filled' : ''}
                  value={digit}
                  onChange={(e) => handleDigitChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={handlePaste}
                />
              ))}
            </div>

            <button
              type="button"
              className="inv-resend"
              disabled={seconds > 0}
              onClick={handleResend}
            >
              {seconds > 0
                ? `Resend OTP (0:${String(seconds).padStart(2, '0')})`
                : 'Resend OTP'}
            </button>

            {!accepted && (
              <div className="inv-otp-err">Accept the declarations to continue.</div>
            )}
          </div>
        </div>

        <div className="inv-m-foot">
          <span className="inv-m-secure">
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
            256-bit SSL secured
          </span>
          <button type="button" className="inv-btn-ghost" onClick={onClose}>
            Back
          </button>
          <button
            type="button"
            className="inv-cta inv-m-cta"
            disabled={!canSubmit}
            onClick={onVerify}
          >
            Verify &amp; pay {ctaAmountLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
