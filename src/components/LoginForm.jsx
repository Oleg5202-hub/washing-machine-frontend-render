import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { login as loginRequest } from "../services/auth";
export default function LoginForm() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault(); setError(""); setLoading(true);
    try { const data = await loginRequest(email, password); login(data); navigate("/application"); }
    catch (err) { setError(err.message || "Не вдалося увійти. Перевірте підключення до сервера."); }
    finally { setLoading(false); }
  };
  return <form className="form-card auth-form" onSubmit={handleSubmit} aria-busy={loading}>
    <span className="eyebrow">Ваш обліковий запис</span><h2>З поверненням!</h2>
    <p className="form-subtitle">Увійдіть, щоб оформити заявку на ремонт.</p>
    <label htmlFor="login-email">Електронна пошта</label>
    <input id="login-email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="name@example.com" autoComplete="email" required />
    <label htmlFor="login-password">Пароль</label>
    <input id="login-password" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Введіть пароль" autoComplete="current-password" required />
    {error && <p className="error-message" role="alert">{error}</p>}
    <button className="btn-primary" type="submit" disabled={loading}>{loading ? "Виконується вхід…" : "Увійти"}</button>
    <p className="form-footnote">Ще немає акаунта? <Link to="/register">Зареєструватися</Link></p>
  </form>;
}
