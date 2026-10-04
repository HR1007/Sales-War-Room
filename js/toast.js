/* ================= toast ================= */
function toast(msg,undo){
  const el=document.createElement('div');el.className='toast';el.innerHTML=`<span>${esc(msg)}</span>`;
  if(undo){const b=document.createElement('button');b.type='button';b.textContent='復原';b.onclick=()=>{undo();el.remove()};el.appendChild(b)}
  $('#toasts').appendChild(el);setTimeout(()=>el.remove(),5200);
}
