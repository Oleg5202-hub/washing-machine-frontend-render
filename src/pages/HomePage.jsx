import { Link } from "react-router-dom";
export default function HomePage() {
 return <div className="home-wrap"><section className="hero-panel">
 <span className="eyebrow">Сервіс поруч</span><h1>Вашій пральній машині потрібна допомога?</h1>
 <p>Заповніть просту заявку та оберіть час візиту майстра. Жодних зайвих кроків.</p>
 <Link className="btn-primary primary-link" to="/application">Обрати час ремонту <span aria-hidden="true">→</span></Link>
 </section><section className="steps-panel" aria-label="Як це працює">
 <article><span className="step-number">01</span><h2>Оберіть час</h2><p>Позначте зручний часовий проміжок.</p></article>
 <article><span className="step-number">02</span><h2>Опишіть проблему</h2><p>Зазначте марку техніки та несправність.</p></article>
 <article><span className="step-number">03</span><h2>Надішліть заявку</h2><p>Отримайте підтвердження оформлення.</p></article>
 </section></div>;
}
