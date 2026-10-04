/* ================= 建立報表 ================= */
const BLOCKS=[['kpi','KPI 摘要','營收、筆數、客單價、需跟進區域',.3],['trend','近 12 個月營收 vs 目標','含缺口收斂的文字註記',.5],['region','區域達成率','四區對配額，標出低於 85% 者',.3],['county','各縣市營收 Top 10','依目前篩選範圍排序',.6],['mix','產品線組合','五條產品線的占比與月增率',.4],['team','業務團隊達成排行','五名業務員對個人配額',.5],['tx','交易明細（186 筆）','逐筆列出，適合對帳不適合閱讀',4.2]];
const TPLS=[['monthly','月度營收達成','四張 KPI ＋ 趨勢 ＋ 區域達成',['kpi','trend','region','county','team']],['region','區域比較','各區與縣市排行，含缺口分析',['kpi','region','county']],['mix','產品線組合','占比、月增率與衰退品項',['kpi','mix']],['blank','空白自訂','從零挑選要放哪些區塊',[]]];
function newBuilder(){return {name:'2023 年 9 月 · 中區營收達成月報',tpl:'monthly',blocks:new Set(TPLS[0][3]),freq:'每月 1 日',time:'08:00',rcpts:['陳協理','中區業務群組（6 人）'],fmt:'PDF'}}
function builder(){
  const b=state.builder;
  const pages=[...b.blocks].reduce((s,k)=>s+BLOCKS.find(x=>x[0]===k)[3],0);
  const people=b.rcpts.reduce((s,r)=>s+(/（(\d+) 人）/.test(r)?+r.match(/（(\d+) 人）/)[1]:1),0);
  const next=b.freq==='單次'?'建立後立即產生':b.freq==='每週一'?'2023/10/02 08:00'.replace('08:00',b.time):`2023/10/01 ${b.time}`;
  return `<nav class="crumbs" aria-label="位置"><button type="button" data-go="reports">報表與匯出</button> / <b>建立報表</b></nav>
  <div class="grid-builder">
  <section class="panel">
    <div class="sec"><h3><label for="b-name">報表名稱</label></h3><input id="b-name" class="text-input" value="${esc(b.name)}" maxlength="60"><p class="hint" style="margin:0">預設由「期間 ＋ 區域 ＋ 報表類型」自動組名，可以改。</p></div>
    <div class="sec"><h3>從範本開始</h3><div class="tpls">${TPLS.map(([k,t,d])=>`<button type="button" class="tpl" data-tpl="${k}" aria-pressed="${b.tpl===k}"><b>${t}</b><span>${d}</span></button>`).join('')}</div></div>
    <div class="sec"><h3>資料範圍</h3><p class="hint">已帶入你剛才在總覽的篩選條件。改這裡不會影響總覽畫面。</p>
      <div class="row-wrap"><span class="chip" style="background:var(--raised);border-color:var(--border);color:var(--ink)">期間：2023 年 9 月</span><span class="chip">區域：${state.region==='all'?'全部':state.region}</span><span class="chip" style="background:var(--raised);border-color:var(--border);color:var(--ink)">產品線：${state.product==='all'?'全部':state.product}</span><span class="chip" style="background:var(--raised);border-color:var(--border);color:var(--ink)">業務員：${state.rep==='all'?'全部':state.rep}</span></div></div>
    <div class="sec"><h3>要放哪些區塊</h3><p class="hint">右側預覽會即時反映勾選結果，並換算頁數。</p>
      <div class="checks">${BLOCKS.map(([k,t,d,p])=>`<label class="check" for="blk-${k}"><input type="checkbox" id="blk-${k}" data-blk="${k}" ${b.blocks.has(k)?'checked':''}><span>${t}</span><span class="d">${d}</span><span class="p num ${p>1?'heavy':''}">約 ${p} 頁</span></label>`).join('')}</div></div>
    <div class="sec"><h3>排程與收件人</h3>
      <div class="row-wrap"><div class="seg-lg" role="group" aria-label="頻率">${['單次','每週一','每月 1 日'].map(f=>`<button type="button" data-freq="${f}" aria-pressed="${b.freq===f}">${f}</button>`).join('')}</div>
      <label class="select"><select id="b-time" aria-label="寄送時間">${['07:00','08:00','09:00','18:00'].map(t=>`<option ${b.time===t?'selected':''}>${t}</option>`).join('')}</select></label></div>
      <div class="row-wrap">${b.rcpts.map((r,i)=>`<span class="chip">${esc(r)}<button type="button" data-rm-rcpt="${i}" aria-label="移除 ${esc(r)}">✕</button></span>`).join('')}<button type="button" class="add-chip" id="add-rcpt">＋ 新增收件人</button></div></div>
    <div class="sec"><h3>輸出格式</h3><div class="fmt" role="group" aria-label="輸出格式">${[['PDF','PDF · 適合閱讀與轉寄'],['CSV','CSV · 適合再運算'],['PDF+CSV','PDF ＋ CSV']].map(([k,l])=>`<button type="button" data-fmt="${k}" aria-pressed="${b.fmt===k}">${l}</button>`).join('')}</div></div>
  </section>
  <aside class="panel preview" aria-label="預覽">
    <h2 style="margin:0;font-size:14px">預覽</h2>
    <div class="paper"><span class="pt">${esc(b.name)||'（未命名報表）'}</span><span class="ps num">資料期間 2023/09/01 – 09/30 · 產製於 ${next}</span>
      ${b.blocks.size?[...b.blocks].map(k=>k==='kpi'?'<div class="blk-row"><div class="blk" style="height:22px"></div><div class="blk" style="height:22px"></div><div class="blk" style="height:22px"></div><div class="blk" style="height:22px"></div></div>':`<div class="blk" style="height:${k==='tx'?70:k==='trend'?46:30}px"></div>`).join(''):'<div class="ps" style="padding:20px 0;text-align:center">還沒有勾選任何區塊</div>'}</div>
    <dl class="facts num"><dt>包含區塊</dt><dd>${b.blocks.size} 個（未選 ${BLOCKS.length-b.blocks.size} 個）</dd><dt>預估頁數</dt><dd>${pages.toFixed(1)} 頁（A4 直式）</dd><dt>涵蓋交易</dt><dd>186 筆 · NT$560,000</dd><dt>收件人</dt><dd>${people} 人</dd><dt>下次寄送</dt><dd>${b.freq==='單次'?'不排程':next}</dd></dl>
    ${pages>3?'<div class="callout">交易明細一項就佔 4 頁以上。只是要給主管看的話，可以改附 CSV。</div>':''}
    <div class="callout">排程建立後，系統會先寄一份預覽到你自己的信箱。你確認無誤之前，不會發給任何收件人。</div>
    <button type="button" class="btn btn-primary btn-lg" id="b-create" style="justify-content:center" ${b.blocks.size&&b.name.trim()?'':'disabled'}>${b.freq==='單次'?'建立並匯出':'建立並排程'}</button>
    <button type="button" class="btn btn-secondary btn-lg" id="b-draft" style="justify-content:center">儲存為草稿</button>
    <p class="note" style="margin:0">${!b.name.trim()?'請先填寫報表名稱。':!b.blocks.size?'至少勾選一個區塊。':'建立後會出現在「報表與匯出」，可以隨時暫停排程或改收件人。'}</p>
  </aside></div>`;
}
