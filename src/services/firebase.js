// Firebase is optional. When VITE_FIREBASE_API_KEY is not set,
// the app runs fully offline using localStorage.

const CFG = {
  apiKey:            import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId:             import.meta.env.VITE_FIREBASE_APP_ID,
};

export const IS_FIREBASE = Boolean(CFG.apiKey && CFG.projectId);

let _auth = null, _db = null;

export async function initFirebase() {
  if (!IS_FIREBASE) return null;
  try {
    const { initializeApp, getApps } = await import('firebase/app');
    const { getAuth }      = await import('firebase/auth');
    const { getFirestore } = await import('firebase/firestore');
    const app = getApps().length ? getApps()[0] : initializeApp(CFG);
    _auth = getAuth(app);
    _db   = getFirestore(app);
    return { auth: _auth, db: _db };
  } catch (e) {
    console.warn('Firebase init failed, using local mode:', e);
    return null;
  }
}

// ── Local mock auth ────────────────────────────────────────────────────────
const USER_KEY  = 'pkdx_user';
const USERS_KEY = 'pkdx_users';
const uid = () => Math.random().toString(36).slice(2, 11);

export const localAuth = {
  currentUser: null,
  init() {
    const s = localStorage.getItem(USER_KEY);
    if (s) this.currentUser = JSON.parse(s);
  },
  _save(u) { this.currentUser = u; localStorage.setItem(USER_KEY, JSON.stringify(u)); return u; },
  async signInWithEmail(email, password) {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '{}');
    const u = users[email];
    if (!u || u.password !== password) throw new Error('E-mail ou senha incorretos.');
    return this._save({ uid: u.uid, email, displayName: u.displayName, photoURL: null });
  },
  async createUser(email, password, displayName) {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '{}');
    if (users[email]) throw new Error('E-mail já cadastrado.');
    const u = { uid: uid(), email, password, displayName: displayName || email.split('@')[0] };
    users[email] = u;
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return this._save({ uid: u.uid, email, displayName: u.displayName, photoURL: null });
  },
  async signOut() { this.currentUser = null; localStorage.removeItem(USER_KEY); },
};

// ── Favorites persistence ─────────────────────────────────────────────────
export async function getFavorites(userId) {
  if (IS_FIREBASE && _db) {
    const { doc, getDoc } = await import('firebase/firestore');
    const snap = await getDoc(doc(_db, 'users', userId));
    return snap.exists() ? (snap.data().favorites || []) : [];
  }
  return JSON.parse(localStorage.getItem(`pkdx_fav_${userId}`) || '[]');
}

export async function saveFavorites(userId, favs) {
  if (IS_FIREBASE && _db) {
    const { doc, setDoc } = await import('firebase/firestore');
    await setDoc(doc(_db, 'users', userId), { favorites: favs }, { merge: true });
    return;
  }
  localStorage.setItem(`pkdx_fav_${userId}`, JSON.stringify(favs));
}
