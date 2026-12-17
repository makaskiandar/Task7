import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

// Quick portal credentials (we'll use the role for the admin panels later)
export const DEMO_ACCOUNTS = [
  { name: "Maha Admin", email: "mahaadmin@mahi.com", password: "admin123", role: "admin" },
  { name: "Mahi Super Admin", email: "mahisuperadmin@mahi.com", password: "super123", role: "superadmin" },
];

const read = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read("mahi_user", null));
  const [users, setUsers] = useState(() => read("mahi_users", []));
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState("signin"); // "signin" | "signup"
  const [welcomeName, setWelcomeName] = useState(null);

  const openAuth = (tab = "signin") => {
    setAuthTab(tab);
    setIsAuthOpen(true);
  };
  const closeAuth = () => setIsAuthOpen(false);

  const login = (account) => {
    const { password, ...safeUser } = account; // never keep the password in the session
    setUser(safeUser);
    write("mahi_user", safeUser);
  };

  const signUp = ({ name, email, city, password }) => {
    const taken = [...DEMO_ACCOUNTS, ...users].some(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (taken) return { ok: false, error: "This email is already registered." };

    const newUser = { name: name.trim(), email, city, password, role: "user" };
    const updated = [...users, newUser];
    setUsers(updated);
    write("mahi_users", updated);

    login(newUser);
    setIsAuthOpen(false);
    setWelcomeName(newUser.name.split(" ")[0]);
    return { ok: true };
  };

  const signIn = (email, password) => {
    const found = [...DEMO_ACCOUNTS, ...users].find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) return { ok: false, error: "Incorrect email or password." };

    login(found);
    setIsAuthOpen(false);
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
    write("mahi_user", null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthOpen,
        authTab,
        setAuthTab,
        openAuth,
        closeAuth,
        signUp,
        signIn,
        logout,
        welcomeName,
        setWelcomeName,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}