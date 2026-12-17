import { useState } from "react";
import Calendar from "../components/Calendar";
import RequestForm from "../components/RequestForm";
export default function ApplicationPage() {
 const [slot,setSlot]=useState(null);
 return <div className="booking-wrap"><div className="booking-heading"><span className="eyebrow">Онлайн-запис</span>
 <h1 className="page-title">Оформлення заявки на ремонт</h1>
 <p>Виберіть зручний час, а потім заповніть коротку форму.</p></div>
 {!slot?<Calendar onSelect={(day,time)=>setSlot({day,time})}/>:
 <><button className="back-button" type="button" onClick={()=>setSlot(null)}>← Обрати інший час</button><RequestForm slot={slot}/></>}
 </div>;
}
