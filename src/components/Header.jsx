import { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { logout as logoutRequest } from "../services/auth";

export default function Header() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const handleLogout = async () => {
    try { await logoutRequest(); } catch { /* Очищаємо локальний стан навіть за недоступного сервера. */ }
    logout();
    navigate("/login");
  };
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to={user ? "/home" : "/login"} aria-label="Ремонт пральних машин — головна">
          <span className="brand-icon" aria-hidden="true">✳</span>
          <span className="brand-text">Майстер<small>сервіс пральних машин</small></span>
        </Link>
        <nav className="site-nav" aria-label="Головна навігація">
          {!user ? (
            <><NavLink to="/login" className={({isActive}) => isActive ? "nav-active" : ""}>Вхід</NavLink>
            <NavLink to="/register" className={({isActive}) => isActive ? "nav-active" : ""}>Реєстрація</NavLink></>
          ) : (
            <><NavLink to="/home" className={({isActive}) => isActive ? "nav-active" : ""}>Головна</NavLink>
            <NavLink to="/application" className={({isActive}) => isActive ? "nav-active" : ""}>Запис на ремонт</NavLink>
            <button className="nav-logout" type="button" onClick={handleLogout}>Вийти</button></>
          )}
        </nav>
      </div>
    </header>
  );
}
