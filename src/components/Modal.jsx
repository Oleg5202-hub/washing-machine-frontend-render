import { useEffect, useRef } from "react";
export default function Modal({children,onClose}) {
 const buttonRef=useRef(null);
 useEffect(()=>{const handleEsc=e=>{if(e.key==="Escape")onClose();};
 const previous=document.activeElement;
 document.addEventListener("keydown",handleEsc);buttonRef.current?.focus();
 return ()=>{document.removeEventListener("keydown",handleEsc);previous?.focus?.();};},[onClose]);
 return <div className="modal-overlay" onMouseDown={e=>{if(e.target===e.currentTarget)onClose();}}>
  <div className="modal-content" role="dialog" aria-modal="true" aria-label="Підтвердження заявки">
   {children}<button className="btn-primary" ref={buttonRef} onClick={onClose} type="button">Зрозуміло</button>
  </div></div>;
}
