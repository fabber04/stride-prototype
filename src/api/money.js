// Money is stored as integer cents with a currency code, and only formatted here.
export function money(cents, currency = 'USD') {
  const value = Number(cents || 0) / 100;
  try {
    return new Intl.NumberFormat('en', { style: 'currency', currency, minimumFractionDigits: Number.isInteger(value) ? 0 : 2 }).format(value);
  } catch {
    return `${currency} ${value.toFixed(2)}`;
  }
}

/** What confirmed sessions have added up to, for the ledger rows that match `keep`. Nothing is charged yet. */
export function owed(db, keep = () => true) {
  const rows = Object.values(db.ledger || {}).filter((r) => r.status === 'accrued' && keep(r));
  return { cents: rows.reduce((sum, r) => sum + r.amountCents, 0), sessions: rows.length, currency: rows[0]?.currency || 'USD' };
}

/** "Free", "$5 a session", or null when the club hasn't said. */
export function feeLabel(club) {
  if (club.sessionFeeCents === undefined || club.sessionFeeCents === null) return null;
  return club.sessionFeeCents > 0 ? `${money(club.sessionFeeCents, club.currency)} a session` : 'Free';
}

/** Family plans, in cents. A family subscription covers one guardian and up to three teens. Billing is not switched on yet. */
export const PLANS = {
  monthly: { id: 'monthly', cents: 300, currency: 'USD', label: '$3 a month', per: 'month' },
  yearly: { id: 'yearly', cents: 3000, currency: 'USD', label: '$30 a year', per: 'year', note: 'Two months free' }
};
export const TRIAL_MONTHS = 1;
export const MAX_TEENS = 3;

/** Stride keeps 10% of each session fee, and nothing during the pilot. */
export const STRIDE_CUT = 0.1;
export const PILOT_ENDS = '2027-02-24';

/** Splits one session fee between Stride and the club. `at` is an ISO timestamp. */
export function splitFee(amountCents, at) {
  const pilot = String(at).slice(0, 10) < PILOT_ENDS;
  const strideCents = pilot ? 0 : Math.round(amountCents * STRIDE_CUT);
  return { strideCents, clubCents: amountCents - strideCents };
}

/** What a club keeps of its accrued session fees after Stride's cut. Older rows without a split count in full. */
export function clubShare(db, clubId) {
  return Object.values(db.ledger || {})
    .filter((r) => r.status === 'accrued' && r.clubId === clubId)
    .reduce((sum, r) => sum + (r.clubCents ?? r.amountCents), 0);
}
