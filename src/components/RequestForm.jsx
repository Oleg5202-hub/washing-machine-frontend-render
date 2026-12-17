import { useState } from "react";
import Modal from "./Modal";
import { createRequest } from "../services/request";
export default function RequestForm({slot}) {
 const [name,setName]=useState("");const [phone,setPhone]=useState("");
 const [machine,setMachine]=useState("");const [model,setModel]=useState("");
 const [desc,setDesc]=useState("");const [showModal,setShowModal]=useState(false);
 const [error,setError]=useState("");const [loading,setLoading]=useState(false);
 const handleSubmit=async e=>{e.preventDefault();setError("");setLoading(true);
  try{await createRequest({name,phone,machine,model,desc,day:slot.day,time:slot.time});setShowModal(true);}
  catch(err){setError(err.message||"Не вдалося відправити заявку. Спробуйте ще раз.");}
  finally{setLoading(false);}
 };
 return <><form className="form-card request-form" onSubmit={handleSubmit} aria-busy={loading}>
  <span className="eyebrow">Крок 2 із 2</span><h2>Розкажіть про несправність</h2>
  <p className="form-subtitle">Заповніть поля, щоб майстер отримав усю необхідну інформацію.</p>
  <div className="selected-slot"><span>Обраний час</span><strong>{slot.day} · {slot.time}</strong></div>
  <div className="form-two-columns"><div className="field"><label htmlFor="request-name">Ваше ім’я *</label><input id="request-name" value={name} onChange={e=>setName(e.target.value)} placeholder="Як до вас звертатися" required /></div>
  <div className="field"><label htmlFor="request-phone">Номер телефону *</label><input id="request-phone" type="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+380..." autoComplete="tel" required /></div>
  <div className="field"><label htmlFor="request-machine">Марка пральної машини *</label><input id="request-machine" value={machine} onChange={e=>setMachine(e.target.value)} placeholder="Наприклад, Bosch" required /></div>
  <div className="field"><label htmlFor="request-model">Модель (необов’язково)</label><input id="request-model" value={model} onChange={e=>setModel(e.target.value)} placeholder="Наприклад, Serie 4" /></div></div>
  <div className="field"><label htmlFor="request-desc">Опис несправності *</label><textarea id="request-desc" value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Опишіть, що сталося з пральною машиною…" rows={5} required /></div>
  {error&&<p className="error-message" role="alert">{error}</p>}
  <button className="btn-primary" type="submit" disabled={loading}>{loading?"Надсилаємо заявку…":"Надіслати заявку"}</button>
  <p className="required-note">* Обов’язкові поля</p>
 </form>
 {showModal&&<Modal onClose={()=>setShowModal(false)}><span className="success-icon" aria-hidden="true">✓</span><h3>Заявку прийнято!</h3>
 <p>Пральна машина: <strong>{machine}{model?`, ${model}`:""}</strong></p><p>Дата: <strong>{slot.day}</strong></p><p>Час: <strong>{slot.time}</strong></p>
 <p>Заявку записано. Майстер зв’яжеться з вами для підтвердження деталей.</p></Modal>}
 </>;
}
