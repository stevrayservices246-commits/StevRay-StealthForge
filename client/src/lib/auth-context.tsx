import { createContext, useContext, useState, type ReactNode } from "react";

interface AuthContextType {
  isAdmin: boolean;
  setIsAdmin: (value: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(() => {
    const saved = localStorage.getItem("autobiz-admin-mode");
    return saved === "true";
  });

  const handleSetIsAdmin = (value: boolean) => {
    localStorage.setItem("autobiz-admin-mode", String(value));
    setIsAdmin(value);
  };

  return (
    <AuthContext.Provider value={{ isAdmin, setIsAdmin: handleSetIsAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
