import { useState } from 'react';
import FieldError from '../../components/FieldError.jsx';
import Partners from '../../components/Partners.jsx';
import { attempt, useBackend } from '../../api/index.jsx';

function StrideMark() {
  return (
    <svg viewBox="0 0 80 80" width="46" height="46" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
        <path d="M16 58V38" />
        <path d="M30 58V30" />
        <path d="M44 58V22" />
        <path d="M58 58V14" />
        <path d="M12 62L68 18" />
      </g>
    </svg>
  );
}

function DotDivider({ tone = 'dark' }) {
  return (
    <div className={`splash-dots is-${tone}`} aria-hidden="true">
      <span className="splash-dots-line" />
      <span className="splash-dots-side" />
      <span className="splash-dots-center" />
      <span className="splash-dots-side" />
      <span className="splash-dots-line" />
    </div>
  );
}

export function SplashFrame({ kicker, tagline, note, children }) {
  return (
    <main className="page onboard splash">
      <div className="splash-stage">
        <section className="splash-card">
          <div className="splash-glow" aria-hidden="true" />
          <div className="splash-card-rule" aria-hidden="true" />
          <div className="splash-card-copy">
            <div className="splash-logo">
              <span className="splash-logo-ring" aria-hidden="true" />
              <span className="splash-mark">
                <StrideMark />
              </span>
            </div>
            <p className="splash-script">Welcome to</p>
            <DotDivider />
            <h1 className="splash-title">Stride</h1>
          </div>
        </section>
      </div>
      <section className="splash-lower">
        <p className="splash-kicker">{kicker}</p>
        <DotDivider tone="light" />
        <p className="splash-tagline">{tagline}</p>
        {note ? <p className="splash-note">{note}</p> : null}
        <div className="splash-marklet" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="stack-12 onboard-actions splash-actions">{children}</div>
      </section>
    </main>
  );
}


const GoogleMark = () => (
  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.9 2.4 30.4 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.1 5.5c4.2-3.9 6.6-9.6 6.6-16.9z" />
    <path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z" />
    <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.1-5.5c-2 1.4-4.6 2.3-8.8 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
  </svg>
);

export default function Welcome() {
  const { api } = useBackend();
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const start = async () => {
    setBusy(true);
    setError(await attempt(api.signInWithGoogle()));
    setBusy(false);
  };

  return (
    <SplashFrame
      kicker="Clubs and mentors"
      tagline="Things to do, people who care."
      note="For 12 to 17 year olds in Zimbabwe. A guardian approves every step."
    >
      <button type="button" className="btn btn-google" disabled={busy} onClick={start}>
        <GoogleMark />
        {busy ? 'Opening Google…' : 'Continue with Google'}
      </button>
      <FieldError>{error}</FieldError>
      <button type="button" className="btn btn-ghost" onClick={() => api.lookAround()}>
        Look around first
      </button>
      <p className="fine">Teens sign in with their own Google account and a code from their guardian.</p>
      <Partners />
    </SplashFrame>
  );
}
