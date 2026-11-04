import { createContext, useContext, useState, type ReactNode } from 'react';

type AuthContextValue = {
  isLoggedIn: boolean;
  signIn: () => void;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

// Détient l'état de connexion et le partage avec toute l'app.
export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const value: AuthContextValue = {
    isLoggedIn,
    signIn: () => setIsLoggedIn(true),
    signOut: () => setIsLoggedIn(false),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// À utiliser dans les écrans : const { isLoggedIn, signIn, signOut } = useAuth();
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth doit être utilisé dans un AuthProvider');
  return ctx;
}
