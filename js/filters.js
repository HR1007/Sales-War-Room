/* ================= 篩選列 ================= */
$('#f-rep').innerHTML='<option value="all">業務員：全部</option>'+allReps.map(r=>`<option value="${r}">業務員：${r}</option>`).join('');
$('#f-region').addEventListener('change',e=>{state.region=e.target.value;state.county=null;render()});
$('#f-product').addEventListener('change',e=>{state.product=e.target.value;render()});
$('#f-rep').addEventListener('change',e=>{state.rep=e.target.value;render()});
$('#clear-all').addEventListener('click',()=>{state.region='all';state.product='all';state.rep='all';state.county=null;render();toast('已清除全部篩選')});
function renderFilters(){
  $('#f-region').value=state.region;$('#f-product').value=state.product;$('#f-rep').value=state.rep;
  ['f-region','f-product','f-rep'].forEach(id=>$('#'+id).classList.toggle('on',$('#'+id).value!=='all'));
  const chips=[];
  if(state.region!=='all') chips.push(['region',state.region]);
  if(state.county) chips.push(['county',state.county]);
  if(state.product!=='all') chips.push(['product',state.product]);
  if(state.rep!=='all') chips.push(['rep',state.rep]);
  $('#chips').innerHTML=chips.map(([k,v])=>`<span class="chip">${esc(v)}<button type="button" data-chip="${k}" aria-label="移除 ${esc(v)}">✕</button></span>`).join('');
  $('#clear-all').hidden=chips.length===0;
}
document.addEventListener('click',e=>{const c=e.target.closest('[data-chip]');if(!c)return;const k=c.dataset.chip;
  if(k==='region'){state.region='all';state.county=null}else if(k==='county')state.county=null;else state[k]='all';render()});
