// The data layer as the browser sees it. Every call goes to POST /api/rpc with the user's Firebase
// ID token. The server checks the token, runs the rules and sends back only what this person may see.
import { API_URL, auth, googleSignIn, googleSignOut, onIdTokenChanged } from '../firebase.js';
import { demoSnapshot, withDemo } from './demo.js';
import { ApiError, methodNames } from './rules.js';
import { emptyDb } from './seed.js';

const POLL_MS = 20000;
const TIMEOUT_MS = 45000;
const empty = { db: null, session: null, identity: null };

export function createRemoteBackend({ endpoint = `${API_URL}/api/rpc`, fetchImpl = (...a) => fetch(...a) } = {}) {
  let snapshot = { ...empty, ready: false, error: null };
  let looking = false; // sample session: no server calls, no polling
  const listeners = new Set();
  const publish = (next) => {
    snapshot = next.db ? { ...next, db: withDemo(next.db) } : next;
    listeners.forEach((fn) => fn());
  };

  // Replies can arrive out of order (a slow poll finishing after a sign-up). Only the newest request may publish.
  let sent = 0;
  let applied = 0;

  async function call(method, args = []) {
    if (looking) throw new ApiError('This is a sample. Sign in with Google to do that.', 0);
    const seq = ++sent;
    let token = null;
    try {
      token = auth.currentUser ? await Promise.race([auth.currentUser.getIdToken(), new Promise((_, no) => setTimeout(no, 10000))]) : null;
    } catch {
      token = null;
    }
    // A sleeping free-tier server can take a while to wake; never let the spinner hang forever.
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller && setTimeout(() => controller.abort(), TIMEOUT_MS);
    let response;
    try {
      response = await fetchImpl(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify({ method, args }),
        ...(controller ? { signal: controller.signal } : {})
      });
    } catch {
      throw new ApiError("Can't reach Stride. Check your connection and try again.", 0);
    } finally {
      clearTimeout(timer);
    }
    const body = await response.json().catch(() => ({}));
    if (!response.ok) {
      // The account already has a profile, so this screen is out of date: reload the real state and move on.
      if (response.status === 409 && /already has a Stride profile/.test(body.error || '')) api.refresh();
      throw new ApiError(body.error || 'Something went wrong. Try again.', response.status);
    }
    if (body.snapshot && seq > applied) {
      applied = seq;
      publish({ ...body.snapshot, ready: true, error: null });
    }
    return body.value;
  }

  const api = {
    getSnapshot: () => snapshot,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    async refresh() {
      if (looking) return snapshot;
      try {
        await call('snapshot');
      } catch (error) {
        // Server unreachable: still open the app on the built-in sample catalogue.
        publish({ ...snapshot, db: snapshot.db || emptyDb(), ready: true, error: error.message });
      }
      return snapshot;
    },
    lookAround() {
      looking = true;
      publish(demoSnapshot());
    },
    async signInWithGoogle() {
      looking = false;
      try {
        await googleSignIn();
      } catch (error) {
        if (['auth/popup-closed-by-user', 'auth/cancelled-popup-request'].includes(error.code)) return;
        throw new ApiError(error.code === 'auth/popup-blocked' ? 'Your browser blocked the Google window. Allow pop-ups for this site and try again.' : "Google sign-in didn't work. Try again.", 0);
      }
    },
    async signOut() {
      if (looking) {
        looking = false;
        publish({ ...empty, db: withDemo(emptyDb()), ready: true, error: null });
        return;
      }
      await googleSignOut();
      publish({ ...empty, db: snapshot.db && { ...snapshot.db, users: {} }, ready: true, error: null });
      await api.refresh();
    }
  };
  for (const name of methodNames) api[name] = (...args) => call(name, args);

  if (typeof window !== 'undefined') {
    // Fires on load, sign-in, sign-out and each hourly token refresh.
    // /?look opens the sample session straight away (handy for sharing and screenshots).
    if (/[?&]look\b/.test(window.location.search)) api.lookAround();
    onIdTokenChanged(auth, () => api.refresh());
    // If Firebase Auth never reports in (blocked or slow), load the signed-out state anyway.
    setTimeout(() => !snapshot.ready && !snapshot.error && api.refresh(), 1500);
    setInterval(() => {
      if (document.visibilityState === 'visible' && snapshot.session) api.refresh();
    }, POLL_MS);
    window.addEventListener('focus', () => snapshot.ready && api.refresh());
  }
  return api;
}
