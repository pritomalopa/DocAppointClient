import { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from 'firebase/auth';
import axios from 'axios';
import { auth, googleProvider } from '../firebase/firebase.config';

const AuthContext = createContext(null);

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// ─── save user to MongoDB & get JWT ─────────────────────────────────────────
const syncUserWithBackend = async (firebaseUser) => {
  try {
    // 1. Save / upsert user in MongoDB
    await axios.post(`${API_URL}/api/users`, {
      name:     firebaseUser.displayName || 'User',
      email:    firebaseUser.email,
      photoURL: firebaseUser.photoURL || '',
    });

    // 2. Get JWT token
    const { data } = await axios.post(`${API_URL}/api/jwt`, {
      email: firebaseUser.email,
    });
    localStorage.setItem('docappoint_token', data.token);
  } catch (err) {
    console.error('Backend sync error:', err);
  }
};

// ─── AuthProvider ─────────────────────────────────────────────────────────────
export function AuthProvider({ children }) {
  const [user, setUser]     = useState(null);
  const [loading, setLoading] = useState(true);

  // ── Register with email/password ──────────────────────────────────────────
  const registerWithEmail = async (email, password, name, photoURL) => {
    setLoading(true);
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    // Update displayName and photoURL on Firebase profile
    await updateProfile(cred.user, {
      displayName: name,
      photoURL: photoURL || '',
    });
    // Sync with backend
    await syncUserWithBackend({ ...cred.user, displayName: name, photoURL });
    return cred;
  };

  // ── Login with email/password ─────────────────────────────────────────────
  const loginWithEmail = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  // ── Google login ──────────────────────────────────────────────────────────
  const googleSignIn = () => {
    setLoading(true);
    return signInWithPopup(auth, googleProvider);
  };

  // ── Update Firebase profile ───────────────────────────────────────────────
  const updateUserProfile = (name, photoURL) => {
    return updateProfile(auth.currentUser, { displayName: name, photoURL });
  };

  // ── Logout ────────────────────────────────────────────────────────────────
  const logout = () => {
    localStorage.removeItem('docappoint_token');
    return signOut(auth);
  };

  // ── Auth state listener ───────────────────────────────────────────────────
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);

      if (currentUser) {
        // Only sync if no valid token in storage (avoids duplicate calls)
        const token = localStorage.getItem('docappoint_token');
        if (!token) {
          await syncUserWithBackend(currentUser);
        }
      }

      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    user,
    loading,
    registerWithEmail,
    loginWithEmail,
    googleSignIn,
    updateUserProfile,
    logout,
    syncUserWithBackend,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// ─── Hook ────────────────────────────────────────────────────────────────────
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
};
