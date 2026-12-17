import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../services/auth";
export default function RegisterPage() {
  const navigate = useNavigate();
  const [email,setEmail] = useState(""); const [password,setPassword] = useState("");
  const [error,setError] = useState("");const [loading,setLoading] = useState(false);
  const handleSubmit = async(e)=>{ e.preventDefault();setError("");setLoading(true);
    try {await register(email,password);navigate("/login");}
    catch(err){setError(err.message || "Не вдалося зареєструватися");}
    finally{setLoading(false);}
  };
  return <div className="auth-layout register-layout">
    <section className="auth-intro"><span className="eyebrow">Почнімо з простого</span>
      <h1>Створіть акаунт і запишіться на ремонт</h1>
      <p>Реєстрація потрібна, щоб перейти до оформлення заявки та вибрати зручний час.</p>
    </section>
    <form className="form-card auth-form" onSubmit={handleSubmit} aria-busy={loading}>
      <span className="eyebrow">Новий користувач</span><h2>Реєстрація</h2>
      <p className="form-subtitle">Заповніть поля нижче.</p>
      <label htmlFor="register-email">Електронна пошта</label>
      <input id="register-email" type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@example.com" required />
      <label htmlFor="register-password">Пароль</label>
      <input id="register-password" type="password" autoComplete="new-password" minLength={10} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Не менше 10 символів" required />
      {error && <p className="error-message" role="alert">{error}</p>}
      <button className="btn-primary" disabled={loading} type="submit">{loading ? "Створення акаунта…":"Зареєструватися"}</button>
      <p className="form-footnote">Вже зареєстровані? <Link to="/login">Увійти</Link></p>
    </form>
  </div>;
}
