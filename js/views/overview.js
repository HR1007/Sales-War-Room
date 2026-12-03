/* ================= 總覽 ================= */
function insightHTML(){
  if(state.insight==='dismissed') return `<section class="insight" aria-label="洞察"><div class="assigned">已忽略本則洞察。這會記成一次「誤報」，用來調整規則門檻。</div></section>`;
  if(state.insight==='assigned'){const a=state.assigned;return `<section class="insight" aria-label="洞察"><div class="body"><span class="badge up">已指派</span><h3>中區達成率 77.7%，連續兩個月低於 85%</h3><div class="assigned"><span class="tick">✓</span><span>任務 #${a.id} 已指派給 <b>${esc(a.owner)}</b>，${esc(a.due)} 到期。</span></div></div><div class="actions"><button type="button" class="btn btn-secondary btn-lg" data-go="followups">看跟進任務</button></div></section>`}
  return `<section class="insight" aria-label="需要注意的洞察"><div class="body"><span class="badge warn">需要注意</span><h3>中區達成率 77.7%，連續兩個月低於 85%</h3><p>主因是 CO-400 會議室預約在中區月減 31%（台中市減少 NT$18 萬）。同期北區同一產品成長 9%，問題看起來不在產品本身，而在中區的跟單節奏。</p></div>
    <div class="actions"><button type="button" class="btn btn-primary btn-lg" data-assign="1">指派跟進</button><button type="button" class="btn btn-secondary btn-lg" data-go="transactions" data-county="台中市">看中區明細</button><button type="button" class="btn btn-text btn-lg" id="dismiss">忽略本則</button></div></section>`;
}
function overview(){
  const narrow=narrowNow();
  return `<div class="kpis">
    ${kpi('本月營收 · NT$','4,820,000',`${delta(8.4)}<span class="num">vs 上月 4,447,000</span>`,92.7,'--c1','目標 5,200,000 · 達成 92.7%')}
    ${kpi('成交筆數 · 筆','1,250',`${delta(12.0)}<span class="num">vs 上月 1,116</span>`,100,'--pos','目標 1,200 · 已達成 104%')}
    ${kpi('平均客單價 · NT$','3,856',`${delta(-3.2)}<span class="num">vs 上月 3,985</span>`,76,'--neg','承諾基準 4,000 · 低於 3.6%')}
    ${kpi('需跟進區域 · 個','2','<span class="delta warn">需處理</span><span>中區 · 苗栗縣</span>',40,'--warn','達成率低於 85% 的區域')}
  </div>
  ${insightHTML()}
  <div class="grid-2">
    <section class="panel chart">${panelHead(`近 ${narrow?6:12} 個月營收 vs 目標`,`單位：萬元 · 橘色為本月${narrow?' · 桌機版可看完整 12 個月':''}`)}
      <div class="legend"><span><i style="background:var(--c1)"></i>實際營收</span><span><i style="background:var(--target)"></i>當月目標</span><span><i style="background:var(--accent)"></i>目前選取月份</span></div>
      ${barChart(narrow?months.slice(-6):months,narrow)}<p class="note">連續三個月實際低於目標，缺口從 7 月的 71 萬收斂到 9 月的 38 萬。</p></section>
    <section class="panel">${panelHead('區域達成率','2023 年 9 月 · 對當月配額 · 點一列看明細',`<button type="button" class="btn-text btn" data-go="regions">更多 →</button>`)}${regionBars()}<p class="note">細線為 85% 警戒線。中區缺口 NT$290,000，佔全公司缺口的 76%。</p></section>
  </div>
  <div class="grid-2b">
    <section class="panel">${panelHead('各縣市營收 Top 10','單位：新台幣 · 點縣市可下鑽到交易明細')}${countyRank()}<p class="note">排行只看一個指標——營收；比較已經在旁邊的區域達成率裡。</p></section>
    <section class="panel">${panelHead('產品線組合','2023 年 9 月營收占比 · 合計 NT$4,820,000',`<button type="button" class="btn-text btn" data-go="products">更多 →</button>`)}${mixBlock()}<p class="note">CO-400 是唯一衰退的產品線，也是中區缺口的主因。</p></section>
  </div>
  <section class="panel">${panelHead('業務團隊達成排行','2023 年 9 月 · 對個人配額 · 前五名',`<button type="button" class="btn-text btn" data-go="team">看全部 18 人 →</button>`)}${rankTable(people.filter(p=>['林X妤','陳X廷','黃X霖','鄭X妤','吳X宇'].includes(p.name)).sort((a,b)=>b.rev-a.rev),0)}</section>`;
}
