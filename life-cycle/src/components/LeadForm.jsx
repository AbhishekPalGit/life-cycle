import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

/* Demo mode API mocks — replace with real backend endpoints when integrating */
const DEMO_EXISTING_PANS = ['ABCDE1234F', 'AAAPL1234C'];

async function apiCheckPan(pan) {
  await new Promise((resolve) => setTimeout(resolve, 700));
  return DEMO_EXISTING_PANS.includes(pan)
    ? { exists: true, maskedMobile: 'XXXXXX4321' }
    : { exists: false };
}

async function apiSendOtp() {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return true;
}

async function apiVerifyOtp(otp) {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return /^\d{6}$/.test(otp);
}

const RX = {
  pan: /^[A-Z]{5}[0-9]{4}[A-Z]$/,
  name: /^[A-Za-z][A-Za-z .']{1,}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  mob: /^[6-9]\d{9}$/,
};

export function LeadForm() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('pan'); // 'pan' | 'new' | 'otp' | 'done'
  const [step, setStep] = useState(1);

  const [pan, setPan] = useState('');
  const [lastCheckedPan, setLastCheckedPan] = useState('');
  const [panReadOnly, setPanReadOnly] = useState(false);
  const [panChecking, setPanChecking] = useState(false);
  const [panState, setPanState] = useState({ status: null, msg: '' });

  const [name, setName] = useState('');
  const [nameState, setNameState] = useState({ status: null, msg: '' });

  const [email, setEmail] = useState('');
  const [emailState, setEmailState] = useState({ status: null, msg: '' });

  const [mobile, setMobile] = useState('');
  const [mobileState, setMobileState] = useState({ status: null, msg: '' });

  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [otpInfo, setOtpInfo] = useState('');
  const [otpError, setOtpError] = useState('');
  const [otpSeconds, setOtpSeconds] = useState(0);
  const [verifying, setVerifying] = useState(false);

  const panInputRef = useRef(null);
  const nameInputRef = useRef(null);
  const otpInputRefs = useRef([]);
  const redirectTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) clearTimeout(redirectTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (otpSeconds <= 0) return undefined;
    const id = setInterval(() => {
      setOtpSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [otpSeconds]);

  const startOtpFlow = async (infoText) => {
    setMode('otp');
    setOtpInfo(infoText);
    setOtpDigits(['', '', '', '', '', '']);
    setOtpError('');
    setTimeout(() => otpInputRefs.current[0]?.focus(), 50);
    await apiSendOtp();
    setOtpSeconds(30);
  };

  const handlePanChange = (e) => {
    const cleaned = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    setPan(cleaned);
    setPanState({ status: null, msg: '' });
  };

  const handlePanBlur = async () => {
    if (panReadOnly) return;
    if (!pan) {
      setPanState({ status: 'err', msg: 'Please enter your PAN' });
      return;
    }
    if (!RX.pan.test(pan)) {
      setPanState({
        status: 'err',
        msg: 'Please enter a valid 10-character PAN (e.g. ABCDE1234F)',
      });
      return;
    }
    if (pan === lastCheckedPan) return;

    setLastCheckedPan(pan);
    setPanState({ status: 'ok', msg: '' });
    setPanReadOnly(true);
    setPanChecking(true);

    const res = await apiCheckPan(pan);
    setPanChecking(false);
    setStep(2);

    if (res.exists) {
      await startOtpFlow(
        `Welcome back! We’ve sent a 6-digit OTP to your mobile number registered with this PAN (${res.maskedMobile}).`
      );
    } else {
      setMode('new');
      setTimeout(() => nameInputRef.current?.focus(), 50);
    }
  };

  const handleEditPan = () => {
    setMode('pan');
    setStep(1);
    setLastCheckedPan('');
    setPanReadOnly(false);
    setPanChecking(false);
    setOtpDigits(['', '', '', '', '', '']);
    setOtpError('');
    setOtpSeconds(0);
    setTimeout(() => panInputRef.current?.focus(), 20);
  };

  const handleOtpChange = (index, rawValue) => {
    const digit = rawValue.replace(/\D/g, '').slice(-1);
    const next = [...otpDigits];
    next[index] = digit;
    setOtpDigits(next);
    setOtpError('');
    if (digit && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    const pasted = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    const next = ['', '', '', '', '', ''];
    pasted.split('').forEach((char, idx) => {
      next[idx] = char;
    });
    setOtpDigits(next);
    setOtpError('');
    otpInputRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const handleResendOtp = async () => {
    await apiSendOtp();
    setOtpDigits(['', '', '', '', '', '']);
    setOtpError('');
    setOtpSeconds(30);
    otpInputRefs.current[0]?.focus();
  };

  const otpValue = otpDigits.join('');
  const isNewValid =
    RX.name.test(name.trim()) && RX.email.test(email.trim()) && RX.mob.test(mobile);

  let ctaLabel = 'CONTINUE';
  let ctaEnabled = false;

  if (verifying) {
    ctaLabel = 'VERIFYING…';
    ctaEnabled = false;
  } else if (mode === 'new') {
    ctaLabel = 'CONTINUE';
    ctaEnabled = isNewValid;
  } else if (mode === 'otp') {
    ctaLabel = 'VERIFY & CONTINUE';
    ctaEnabled = otpValue.length === 6;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!ctaEnabled) return;

    if (mode === 'new') {
      await startOtpFlow(
        `Almost there! Enter the 6-digit OTP sent to +91 XXXXXX${mobile.slice(-4)} to verify your mobile number.`
      );
    } else if (mode === 'otp') {
      setVerifying(true);
      const ok = await apiVerifyOtp(otpValue);
      setVerifying(false);

      if (!ok) {
        setOtpError('Incorrect OTP. Please try again.');
        return;
      }

      setOtpSeconds(0);
      setMode('done');
      setStep(3);
      redirectTimerRef.current = setTimeout(() => navigate('/invest'), 1800);
    }
  };

  const fieldClass = (state) => {
    if (state.status === 'ok') return 'fld ok';
    if (state.status === 'err') return 'fld err';
    return 'fld';
  };

  return (
    <form className="lead" id="lead" noValidate autoComplete="off" onSubmit={handleSubmit}>
      <div className="req">*PAN is mandatory for investment</div>
      <h3>INVEST IN THE NFO NOW</h3>
      <p className="lsub">JioBlackRock Life Cycle Fund 2056</p>

      <div className="stepper" aria-label={`Step ${step} of 3`}>
        <i className={step >= 1 ? 'on' : ''} />
        <i className={step >= 2 ? 'on' : ''} />
        <i className={step >= 3 ? 'on' : ''} />
      </div>

      {mode !== 'done' ? (
        <>
          <div>
            <div className={fieldClass(panState)}>
              <label htmlFor="pan">PAN NO *</label>
              {panReadOnly && !panChecking && (
                <button type="button" className="edit" onClick={handleEditPan}>
                  Change
                </button>
              )}
              <input
                ref={panInputRef}
                id="pan"
                maxLength={10}
                placeholder="Enter PAN"
                autoCapitalize="characters"
                value={pan}
                readOnly={panReadOnly}
                onChange={handlePanChange}
                onBlur={handlePanBlur}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    e.currentTarget.blur();
                  }
                }}
              />
              <span className="tick">✓</span>
              <span className="msg">{panState.msg}</span>
              <span className="stat">
                {panChecking && (
                  <>
                    <span className="spin" />
                    Checking your details…
                  </>
                )}
              </span>
            </div>

            {mode === 'otp' && (
              <div className="step-panel">
                <div className="welcome">{otpInfo}</div>
                <div className="fld" style={{ marginTop: 12 }}>
                  <label>ENTER OTP *</label>
                  <div className={`otp ${otpError ? 'err' : ''}`}>
                    {otpDigits.map((digit, index) => (
                      <input
                        key={index}
                        ref={(node) => {
                          otpInputRefs.current[index] = node;
                        }}
                        maxLength={1}
                        inputMode="numeric"
                        aria-label={`OTP digit ${index + 1}`}
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(index, e)}
                        onPaste={handleOtpPaste}
                      />
                    ))}
                  </div>
                  <span className="msg">{otpError}</span>
                  <div className="rsnd">
                    <span>
                      {otpSeconds > 0
                        ? `Resend OTP in 00:${String(otpSeconds).padStart(2, '0')}`
                        : 'Didn’t receive the OTP?'}
                    </span>
                    <button type="button" disabled={otpSeconds > 0} onClick={handleResendOtp}>
                      Resend OTP
                    </button>
                  </div>
                </div>
              </div>
            )}

            {mode === 'new' && (
              <div className="step-panel">
                <div className="welcome">
                  👋 Looks like you’re new to JioBlackRock. Tell us a little about yourself.
                </div>

                <div className={fieldClass(nameState)}>
                  <label htmlFor="nm">FULL NAME (as per PAN) *</label>
                  <input
                    ref={nameInputRef}
                    id="nm"
                    placeholder="Enter full name"
                    value={name}
                    onChange={(e) => {
                      const val = e.target.value;
                      setName(val);
                      setNameState({
                        status: RX.name.test(val.trim()) ? 'ok' : null,
                        msg: '',
                      });
                    }}
                    onBlur={() => {
                      if (!RX.name.test(name.trim())) {
                        setNameState({ status: 'err', msg: 'Please enter your full name' });
                      }
                    }}
                  />
                  <span className="tick">✓</span>
                  <span className="msg">{nameState.msg}</span>
                </div>

                <div className={fieldClass(emailState)}>
                  <label htmlFor="em">EMAIL ID *</label>
                  <input
                    id="em"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      const val = e.target.value;
                      setEmail(val);
                      setEmailState({
                        status: RX.email.test(val.trim()) ? 'ok' : null,
                        msg: '',
                      });
                    }}
                    onBlur={() => {
                      if (!RX.email.test(email.trim())) {
                        setEmailState({ status: 'err', msg: 'Please enter a valid email ID' });
                      }
                    }}
                  />
                  <span className="tick">✓</span>
                  <span className="msg">{emailState.msg}</span>
                </div>

                <div className={fieldClass(mobileState)}>
                  <label htmlFor="mb">MOBILE NUMBER *</label>
                  <input
                    id="mb"
                    maxLength={10}
                    inputMode="numeric"
                    placeholder="10-digit mobile number"
                    value={mobile}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/\D/g, '');
                      setMobile(digits);
                      setMobileState({
                        status: RX.mob.test(digits) ? 'ok' : null,
                        msg: '',
                      });
                    }}
                    onBlur={() => {
                      if (!RX.mob.test(mobile)) {
                        setMobileState({
                          status: 'err',
                          msg: 'Please enter a valid 10-digit mobile number',
                        });
                      }
                    }}
                  />
                  <span className="tick">✓</span>
                  <span className="msg">{mobileState.msg}</span>
                </div>
              </div>
            )}
          </div>

          <button type="submit" className={`cta ${ctaEnabled ? 'on' : ''}`} disabled={!ctaEnabled}>
            {ctaLabel}
          </button>

          <p className="tnc">
            By clicking Continue, I accept the <Link to="/terms">Terms &amp; Conditions</Link> and
            authorise JioBlackRock to contact me via call, SMS, email or WhatsApp.
          </p>
        </>
      ) : (
        <div className="step-panel">
          <div className="done">
            <div className="ok">✓</div>
            <h3 style={{ color: '#2e8b3a' }}>You’re verified!</h3>
            <p style={{ fontSize: 14, color: 'var(--grey)', marginTop: 6 }}>
              Taking you to complete your NFO investment…
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 18, flexWrap: 'wrap' }}>
              <Link
                to="/invest"
                className="btn btn-gold"
                style={{ padding: '10px 22px', fontSize: 14 }}
              >
                Proceed to Invest →
              </Link>
              <button
                type="button"
                className="btn btn-purple"
                style={{ padding: '10px 18px', fontSize: 14 }}
                onClick={handleEditPan}
              >
                Start over
              </button>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
