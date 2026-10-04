/* ================= 主題 ================= */
function applyTheme(mode){
  const root=document.documentElement;
  if(mode==='system') root.removeAttribute('data-theme'); else root.setAttribute('data-theme',mode);
  state.theme=mode;
  document.querySelectorAll('[data-theme-set]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.themeSet===mode)));
  try{localStorage.setItem('swr-theme',mode)}catch(e){}
}
let savedTheme='system';try{savedTheme=localStorage.getItem('swr-theme')||'system'}catch(e){}
applyTheme(savedTheme);
document.addEventListener('click',e=>{const b=e.target.closest('[data-theme-set]');if(b){applyTheme(b.dataset.themeSet);if(state.view==='settings')render()}});
