/* ================= 洞察規則 ================= */
function backtest(){
  const {th,runs}=state.rule;
  const below=btMonths.map(([,v])=>v<th);
  const hit=below.map((b,i)=>{if(!b)return false;let s=i,e=i;while(s>0&&below[s-1])s--;while(e<below.length-1&&below[e+1])e++;return e-s+1>=runs});
  return hit;
}
function rulesView(){
  const r=state.rule;const hit=backtest();const n=hit.filter(Boolean).length;
  const verdict=n<3?['v-bad',`12 個月只叫 ${n} 次，門檻太鬆，可能抓不到問題。`]:n>8?['v-bad',`12 個月叫了 ${n} 次，太吵，主管會開始無視。`]:['v-ok',`12 個月會叫 ${n} 次，落在 3–8 次的合理範圍。`];
  return `<nav class="crumbs" aria-label="位置"><button type="button" data-go="settings">設定</button> / <b>洞察規則</b></nav>
  <div class="kpis">
    ${kpi('啟用中規則 · 條',String(rules.filter(x=>x.on).length),`<span class="delta up">共 ${rules.length} 條</span><span>${rules.filter(x=>!x.on).length} 條停用中</span>`,75,'--c1','每日 01:00 全部重新評估')}
    ${kpi('本月命中 · 次','9',`<span class="delta warn">▲ 2 次</span><span>vs 上月 7 次</span>`,60,'--warn','平均每條規則 3 次')}
    ${kpi('產生任務 · 件','9','<span class="delta up">100%</span><span>命中即建立</span>',100,'--pos','其中 6 件已完成')}
    ${kpi('被忽略 · 次',state.insight==='dismissed'?'3':'2',`<span class="delta down">誤報率 ${state.insight==='dismissed'?'33':'22'}%</span><span>主管按「忽略本則」</span>`,22,'--neg','超過 30% 就該調門檻')}
  </div>
  <section class="panel">${panelHead('任務是怎麼來的','從資料進來到任務關閉的完整鏈路，每一段都有負責的畫面')}
    <div class="steps">${[['資料同步','每日 00:10 從 CRM 同步前一日交易'],['規則評估','每日 01:00 逐條套用啟用中的規則'],['產生洞察卡','命中就出現在總覽最上方，附原因與影響金額'],['指派跟進','主管按下 CTA，填負責人與到期日'],['任務與回寫','任務進入跟進任務頁；完成後回寫這條規則的命中紀錄']].map(([t,d],i)=>`<div class="step"><span class="n">${i+1}</span><b>${t}</b><span>${d}</span></div>`).join('')}</div>
    <p class="note">規則不會自己改數字，只會挑出「值得看一眼」的事。所有洞察卡都能追回是哪一條規則命中，主管按「忽略本則」也會回寫成誤報，用來調門檻。</p></section>
  <div class="grid-2">
    <section class="panel">${panelHead('編輯規則：區域連續未達標','條件用「指標 ＋ 運算子 ＋ 門檻 ＋ 連續期數」四格組成，不寫 SQL')}
      <div class="row-wrap">
        <label class="select"><select id="r-metric" aria-label="指標"><option>指標：達成率</option></select></label>
        <label class="select"><select id="r-op" aria-label="運算子"><option>低於</option></select></label>
        <label class="select"><select id="r-th" aria-label="門檻" class="on">${[80,85,88,90].map(v=>`<option value="${v}" ${r.th===v?'selected':''}>${v}%</option>`).join('')}</select></label>
        <label class="select"><select id="r-runs" aria-label="連續期數">${[1,2,3].map(v=>`<option value="${v}" ${r.runs===v?'selected':''}>連續 ${v} 個月</option>`).join('')}</select></label>
      </div>
      <div class="row-wrap" style="margin-top:10px"><span class="chip" style="background:var(--raised);border-color:var(--border);color:var(--ink)">適用範圍：全部區域</span><span class="chip" style="background:var(--raised);border-color:var(--border);color:var(--ink)">命中後：洞察卡 ＋ 通知</span><span class="chip" style="background:var(--raised);border-color:var(--border);color:var(--ink)">通知：該區主管</span></div>
      <p class="note" style="margin-top:16px">回測：這條規則套用在過去 12 個月會命中的月份（紅色）· 數字為當月最低的區域達成率</p>
      <div class="bt" role="list" aria-label="回測結果">${btMonths.map(([m,v],i)=>`<div role="listitem" class="${hit[i]?'hit':''} num" title="${m} 月最低區域達成率 ${v}%">${m}</div>`).join('')}</div>
      <p class="verdict ${verdict[0]}" style="margin:12px 0 0">${verdict[1]}低於 3 次代表門檻太鬆抓不到問題；高於 8 次代表太吵——這是建立規則前唯一能先看到的東西。</p>
      <div class="row-wrap" style="margin-top:14px"><button type="button" class="btn btn-primary btn-lg" id="r-save">儲存規則</button><button type="button" class="btn btn-secondary btn-lg" id="r-saveas">另存為新規則</button><button type="button" class="btn btn-text btn-lg" data-rule-toggle="0">${rules[0].on?'停用':'啟用'}</button></div></section>
    <section class="panel">${panelHead('這條規則的命中紀錄','近 12 個月 · 5 次',exportBtn)}
      <div class="hitlog num"><div>2023-09 中區 77.7% → 任務 #128 ${tasks.find(t=>t.id===128)?tasks.find(t=>t.id===128).status:'尚未指派'}</div><div>2023-08 中區 82.9% → 任務 #119 已完成</div><div>2023-07 中區 84.1% → 已忽略（主管判定為單月專案遞延）</div><div>2023-02 南區 81.3% → 任務 #77 已完成</div><div>2023-01 南區 83.6% → 任務 #71 已完成</div></div>
      <p class="note">每次命中都留下「後來怎麼了」。被忽略兩次以上的規則會在這裡標出來，提醒調門檻。</p></section>
  </div>
  <section class="panel">${panelHead('規則清單','停用不會刪除設定與歷史紀錄 · 新增規則一律先跑回測才能儲存')}
    <div class="table-wrap"><table><thead><tr><th>規則名稱</th><th>條件</th><th>適用範圍</th><th class="r">近 12 月命中</th><th>命中後動作</th><th>狀態</th><th>動作</th></tr></thead><tbody>
    ${rules.map((x,i)=>`<tr><td><b>${x.name}</b></td><td style="color:var(--muted)">${x.cond}</td><td style="color:var(--muted)">${x.scope}</td><td class="r num">${x.hits} 次</td><td style="color:var(--muted)">${x.then}</td><td class="${x.on?'st-on':'st-off'}">${x.on?'啟用':'停用中'}</td><td><button type="button" class="link" data-rule-toggle="${i}">${x.on?'停用':'啟用'}</button></td></tr>`).join('')}
    </tbody></table></div></section>`;
}
