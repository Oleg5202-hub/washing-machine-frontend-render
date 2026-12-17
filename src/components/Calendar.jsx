import { useMemo, useState, useEffect } from "react";

const slots = ["10:00-12:00", "13:00-15:00", "16:00-18:00"];
const weekdays = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"];
const dayFormatter = new Intl.DateTimeFormat("uk-UA", { day: "numeric", month: "long", year: "numeric", weekday: "long" });
const monthFormatter = new Intl.DateTimeFormat("uk-UA", { month: "long", year: "numeric" });

function atMidnight(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}
function isoLocal(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export default function Calendar({ onSelect }) {
  const [today] = useState(() => atMidnight(new Date()));
  const [selected, setSelected] = useState(() => isoLocal(new Date()));
  const [monthOffset, setMonthOffset] = useState(0);
  const end = useMemo(() => new Date(today.getFullYear(), today.getMonth(), today.getDate() + 29), [today]);
  const visibleMonth = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
  const maxMonthOffset = (end.getFullYear() - today.getFullYear()) * 12 + end.getMonth() - today.getMonth();
  const firstWeekday = (visibleMonth.getDay() + 6) % 7;
  const daysInMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 0).getDate();
  const days = Array.from({ length: firstWeekday + daysInMonth }, (_, index) => {
    const day = index - firstWeekday + 1;
    if (day < 1) return null;
    const date = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), day);
    return { date, key: isoLocal(date), allowed: date >= today && date <= end };
  });
  const chosen = new Date(`${selected}T12:00:00`);
  const [busy, setBusy] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    async function refresh() {
      try {
        const r = await fetch("https://washing-machine-render-demo.onrender.com/availability/month");
        if (!r.ok) throw new Error("Сервер недоступний");
        const data = await r.json();
        if (active) { setBusy(data.busy || {}); setError(""); }
      } catch { if (active) setError("Не вдалося перевірити вільний час. Перевірте сервер."); }
      finally { if (active) setLoading(false); }
    }
    refresh();
    const timer = setInterval(refresh, 15000);
    return () => { active = false; clearInterval(timer); };
  }, []);

  return <section className="calendar-card" aria-labelledby="calendar-heading">
    <div className="section-heading"><div><span className="eyebrow">Крок 1 із 2</span><h2 id="calendar-heading">Оберіть час візиту майстра</h2></div>
      <p>Оберіть дату протягом найближчих 30 днів і зручний часовий проміжок.</p></div>
    <div className="month-navigation">
      <button type="button" className="month-nav-button" disabled={monthOffset === 0} onClick={() => setMonthOffset(v => v - 1)} aria-label="Попередній місяць">‹</button>
      <h3>{monthFormatter.format(visibleMonth)}</h3>
      <button type="button" className="month-nav-button" disabled={monthOffset >= maxMonthOffset} onClick={() => setMonthOffset(v => v + 1)} aria-label="Наступний місяць">›</button>
    </div>
    <div className="month-calendar-grid" role="group" aria-label="Оберіть дату">
      {weekdays.map(weekday => <span className="month-weekday" key={weekday}>{weekday}</span>)}
      {days.map((day, i) => day ? <button key={day.key} type="button" className={`month-day ${selected === day.key ? "is-selected" : ""}`} disabled={!day.allowed} aria-pressed={selected === day.key} aria-label={dayFormatter.format(day.date)} onClick={() => setSelected(day.key)}>{day.date.getDate()}</button> : <span key={`empty-${i}`} aria-hidden="true" />)}
    </div>
    <div className="selected-date-slots">
      <h3>Доступний час — {dayFormatter.format(chosen)}</h3>
      <div className="calendar-grid">{slots.map(time => { const unavailable = (busy[selected] || []).includes(time); return <button className="slot-button" type="button" key={`${selected}-${time}`} disabled={loading || !!error || unavailable} onClick={() => onSelect?.(selected, time)} aria-label={`${dayFormatter.format(chosen)}, ${time}, ${unavailable ? "зайнято" : "вільно"}`}><span aria-hidden="true">◷</span> {time} {unavailable ? "· Зайнято" : ""}</button>; })}</div>
    </div>
    <p className="helper-note">{loading ? "Перевіряємо час…" : error || "Зайнятий час заблоковано. Дані оновлюються автоматично."}</p>
  </section>;
}
