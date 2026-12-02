/* ================= 導覽 ================= */
const NAV=[
 ['nav-a','overview','總覽','i-overview'],['nav-a','regions','區域分析','i-regions'],['nav-a','products','產品線','i-products'],['nav-a','team','業務團隊','i-team'],
 ['nav-w','transactions','交易明細','i-tx'],['nav-w','followups','跟進任務','i-tasks'],['nav-w','reports','報表與匯出','i-reports'],
 ['nav-s','settings','設定','i-settings']];
const NAV_PARENT={builder:'reports',rules:'settings',more:'more'};
const TABS=[['overview','總覽','i-overview'],['regions','區域','i-regions'],['transactions','明細','i-tx'],['followups','任務','i-tasks'],['more','更多',null]];
const MORE_VIEWS=['products','team','reports','builder','settings','rules','more'];
const openCount=()=>tasks.filter(t=>t.status!=='已完成').length;
function renderNav(){
  const cur=NAV_PARENT[state.view]||state.view;
  ['nav-a','nav-w','nav-s'].forEach(id=>$('#'+id).innerHTML='');
  NAV.forEach(([g,key,label,icon])=>{
    const b=document.createElement('button');b.type='button';b.dataset.go=key;b.title=label;
    if(cur===key) b.setAttribute('aria-current','page');
    b.innerHTML=`<svg aria-hidden="true"><use href="#${icon}"/></svg><span>${label}</span>`+(key==='followups'?`<span class="count num" aria-label="${openCount()} 件未完成">${openCount()}</span>`:'');
    $('#'+g).appendChild(b);
  });
  $('#tabbar').innerHTML=TABS.map(([key,label,icon])=>{
    const on=key==='more'?MORE_VIEWS.includes(state.view):cur===key;
    return `<button type="button" data-go="${key}" ${on?'aria-current="page"':''}>${icon?`<svg aria-hidden="true"><use href="#${icon}"/></svg>`:'<svg aria-hidden="true"><use href="#i-more"/></svg>'}${label}</button>`;
  }).join('');
}
function go(view,opts={}){
  if(view==='more'&&!window.matchMedia('(max-width:767px)').matches) view='products';
  state.view=view;
  if(view==='transactions'){if(opts.county!==undefined)state.county=opts.county;state.shown=6}
  if(view==='builder'&&!state.builder) state.builder=newBuilder();
  render();$('#view').focus({preventScroll:true});window.scrollTo({top:0});
}
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(!g)return;
  if(g.dataset.rep){state.rep=g.dataset.rep;state.region='all';state.county=null}
  go(g.dataset.go,{county:g.dataset.county});});
