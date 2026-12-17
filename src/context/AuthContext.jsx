import { createContext, useMemo, useState } from "react";

export const AuthContext = createContext({
  user: null,
  login: () => {},
  logout: () => {}
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = sessionStorage.getItem("repair-service-user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const login = (data) => {
    setUser({ email: data.email });
    sessionStorage.setItem("repair-service-user", JSON.stringify({ email: data.email }));
    sessionStorage.setItem("repair-service-token", data.token);
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem("repair-service-user");
    sessionStorage.removeItem("repair-service-token");
  };

  const value = useMemo(() => ({ user, login, logout }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
