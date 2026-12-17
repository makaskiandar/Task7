import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { account, tablesDB, ID, DB_ID, PROFILES_TABLE } from "../../lib/appwrite";
const AuthContext = createContext(null);

// Only used to fill the form on the "Quick Portal Credentials" cards.
// Put YOUR admin / super admin email + password here (the ones you created in Appwrite).
export const DEMO_ACCOUNTS = [
  { name: "Mahi Admin", email: "mahaadmin@gmail.com", password: "your-admin-password", role: "admin" },
  { name: "Mahi Super Admin", email: "mahisuperadmin@gmail.com", password: "your-superadmin-password", role: "superadmin" },
];

const getRole = (labels = []) => {
  if (labels.includes("superadmin")) return "superadmin";
  if (labels.includes("admin")) return "admin";
  return "user";
};

const toUser = (acc) => ({
  id: acc.$id,
  name: acc.name || acc.email,
  email: acc.email,
  role: getRole(acc.labels),
});

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState("signin");
  const [welcomeName, setWelcomeName] = useState(null);

  // Restore the session on page load
  useEffect(() => {
    account
      .get()
      .then((acc) => setUser(toUser(acc)))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const openAuth = (tab = "signin") => {
    setAuthTab(tab);
    setIsAuthOpen(true);
  };
  const closeAuth = () => setIsAuthOpen(false);

  const clearSession = async () => {
    try {
      await account.deleteSession({ sessionId: "current" });
    } catch {
      /* no active session, fine */
    }
  };

  const goToPanel = (role) => {
    if (role === "admin") navigate("/admin/category");
    if (role === "superadmin") navigate("/superadmin");
  };

  const signIn = async (email, password) => {
    try {
      await clearSession();
      await account.createEmailPasswordSession({ email, password });
      const acc = await account.get();
      const u = toUser(acc);
      setUser(u);
      setIsAuthOpen(false);
      goToPanel(u.role);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err.code === 401 ? "Incorrect email or password." : err.message,
      };
    }
  };

  const signUp = async ({ name, email, city, password }) => {
  try {
    await clearSession();
    await account.create({ userId: ID.unique(), email, password, name: name.trim() });
    await account.createEmailPasswordSession({ email, password });
    await account.updatePrefs({ prefs: { city } });
    const acc = await account.get();

    // Directory entry for the super admin's "All Users" page
    try {
      await tablesDB.createRow({
        databaseId: DB_ID,
        tableId: PROFILES_TABLE,
        rowId: ID.unique(),
        data: { userId: acc.$id, name: acc.name, email: acc.email, city, tier: "New Member" },
      });
    } catch {
      /* don't block sign up if the profile fails */
    }

    setUser(toUser(acc));
    setIsAuthOpen(false);
    setWelcomeName(name.trim().split(" ")[0]);
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err.code === 409 ? "This email is already registered." : err.message,
    };
  }
};

  const logout = async () => {
    await clearSession();
    setUser(null);
    navigate("/");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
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