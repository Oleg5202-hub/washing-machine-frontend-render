import LoginForm from "../components/LoginForm";
export default function LoginPage() {
  return <div className="auth-layout">
    <section className="auth-intro">
      <span className="eyebrow">Зручно · Швидко · Зрозуміло</span>
      <h1>Ремонт пральної машини без зайвих дзвінків</h1>
      <p>Оберіть час візиту, залиште опис несправності та отримайте підтвердження заявки.</p>
      <div className="intro-points"><span>✓ Онлайн-запис</span><span>✓ Зручний календар</span><span>✓ Підтвердження заявки</span></div>
    </section>
    <LoginForm />
  </div>;
}
