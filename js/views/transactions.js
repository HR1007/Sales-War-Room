/* ================= 交易明細 ================= */
function filteredTx(){
  return txs.filter(t=>(state.region==='all'||t[6]===state.region)&&(!state.county||t[5]===state.county)&&(state.product==='all'||t[2]===state.product)&&(state.rep==='all'||t[7]===state.rep))
            .sort((a,b)=>state.txSort==='amount'?b[8]-a[8]:b[0].localeCompare(a[0]));
}
function transactions(){
  const list=filteredTx();const total=list.reduce((s,t)=>s+t[8],0);
  const shown=list.slice(0,state.shown);
  const scope=state.county||(state.region==='all'?'全部區域':state.region);
  return `<nav class="crumbs" aria-label="下鑽路徑"><button type="button" data-crumb="all">全部區域</button>${state.region!=='all'?` / <button type="button" data-crumb="region">${state.region}</button>`:''}${state.county?` / <b>${state.county}</b>`:''}</nav>
  <div class="kpis" style="grid-template-columns:repeat(2,minmax(0,1fr));max-width:560px">
    <article class="kpi"><span class="label">筆數 · 筆（示意樣本）</span><span class="value num">${list.length}</span><span class="foot">${esc(scope)} · 2023 年 9 月</span></article>
    <article class="kpi"><span class="label">金額 · NT$</span><span class="value num">${fmt(total)}</span><span class="foot">依目前篩選條件加總</span></article>
  </div>
  <section class="panel">${panelHead('交易明細',`${list.length} 筆 · 依${state.txSort==='amount'?'金額由高到低':'日期新到舊'}排序`,`<div style="display:flex;gap:8px"><button type="button" class="btn btn-secondary" id="sort">${state.txSort==='amount'?'改依日期':'改依金額'}</button><button type="button" class="btn btn-secondary" data-export="1"><svg aria-hidden="true"><use href="#i-export"/></svg>匯出</button></div>`)}
    ${shown.length?`<div class="tx-list">${shown.map(t=>`<div class="tx"><span class="d num">${t[0]}</span><span class="who">${t[1]}</span><span class="meta">${t[2]} ${t[3]} · ${t[4]} · ${t[5]} · ${t[7]}</span><span class="amt num">${fmt(t[8])}</span></div>`).join('')}</div>`:
      `<div class="empty">沒有符合的交易。${esc(scope)}＋目前的產品線／業務員條件在 9 月沒有成交紀錄。<br><button type="button" class="btn btn-secondary" style="margin-top:12px" id="loosen">放寬篩選</button></div>`}
    ${list.length>state.shown?`<button type="button" class="btn btn-secondary btn-lg" style="width:100%;justify-content:center;margin-top:12px" id="more">載入更多（還有 ${list.length-state.shown} 筆）</button>`:''}
    <p class="note">表格在手機上改成卡片列：日期與金額固定在第一行兩端，其餘欄位收進第二行。</p></section>
  ${state.region==='中區'||state.county==='台中市'?`<section class="insight"><div class="body"><span class="badge warn">與洞察相關</span><h3>中區 CO-400 本月只有 2 筆續約</h3><p>同期北區有 6 筆。看完明細若決定處理，可以直接從這裡指派。</p></div><div class="actions"><button type="button" class="btn btn-primary btn-lg" data-assign="1">指派跟進</button></div></section>`:''}`;
}
