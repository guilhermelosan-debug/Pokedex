import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { IS_FIREBASE, initFirebase, localAuth } from '../services/firebase';

const Ctx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [fb, setFb]           = useState(null); // firebase instance or null

  useEffect(() => {
    let unsub = () => {};
    (async () => {
      if (IS_FIREBASE) {
        const instance = await initFirebase();
        if (instance) {
          const { onAuthStateChanged } = await import('firebase/auth');
          setFb(instance);
          unsub = onAuthStateChanged(instance.auth, (u) => {
            setUser(u ? { uid: u.uid, email: u.email, displayName: u.displayName, photoURL: u.photoURL } : null);
            setLoading(false);
          });
          return;
        }
      }
      // Local mode
      localAuth.init();
      setUser(localAuth.currentUser);
      setLoading(false);
    })();
    return () => unsub();
  }, []);

  const signIn = useCallback(async (email, password) => {
    if (fb) {
      const { signInWithEmailAndPassword } = await import('firebase/auth');
      const { user: u } = await signInWithEmailAndPassword(fb.auth, email, password);
      return u;
    }
    const u = await localAuth.signInWithEmail(email, password);
    setUser(u); return u;
  }, [fb]);

  const signInWithGoogle = useCallback(async () => {
    if (fb) {
      const { GoogleAuthProvider, signInWithPopup } = await import('firebase/auth');
      const { user: u } = await signInWithPopup(fb.auth, new GoogleAuthProvider());
      return u;
    }
    const u = { uid: 'g-' + Date.now(), email: 'trainer@google.com', displayName: 'Pokémon Trainer', photoURL: null };
    localAuth._save(u); setUser(u); return u;
  }, [fb]);

  const signUp = useCallback(async (email, password, displayName) => {
    if (fb) {
      const { createUserWithEmailAndPassword, updateProfile } = await import('firebase/auth');
      const { user: u } = await createUserWithEmailAndPassword(fb.auth, email, password);
      if (displayName) await updateProfile(u, { displayName });
      return u;
    }
    const u = await localAuth.createUser(email, password, displayName);
    setUser(u); return u;
  }, [fb]);

  const logout = useCallback(async () => {
    if (fb) {
      const { signOut } = await import('firebase/auth');
      await signOut(fb.auth);
    } else {
      await localAuth.signOut();
      setUser(null);
    }
  }, [fb]);

  return (
    <Ctx.Provider value={{ user, loading, signIn, signInWithGoogle, signUp, logout }}>
      {!loading && children}
    </Ctx.Provider>
  );
}

export const useAuth = () => useContext(Ctx);
