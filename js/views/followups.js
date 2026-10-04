/* ================= 跟進任務 ================= */
function followups(){
  const tabs=['全部','待處理','進行中','已完成'];
  const cnt=k=>k==='全部'?tasks.length:tasks.filter(t=>t.status===k).length;
  const list=tasks.filter(t=>state.taskTab==='全部'||t.status===state.taskTab);
  const cls={'待處理':'warn','進行中':'up','已完成':''};
  return `<div class="tabs" role="tablist" aria-label="任務狀態">${tabs.map(t=>`<button type="button" role="tab" class="tab" aria-selected="${state.taskTab===t}" data-tasktab="${t}">${t} <span class="num">${cnt(t)}</span></button>`).join('')}</div>
  <div style="display:flex;flex-direction:column;gap:8px">
  ${list.length?list.map(t=>`<article class="task ${state.fresh===t.id?'fresh':''}"><span class="status ${cls[t.status]}" style="${t.status==='已完成'?'background:var(--raised);color:var(--faint)':''}">${t.status}</span>
    <div><h4>${esc(t.title)}</h4><p class="num">任務 #${t.id} · ${t.src} · ${esc(t.owner)} · ${t.due} 到期${t.note?` · 備註：${esc(t.note)}`:''}</p></div>
    ${t.status==='已完成'?'<span style="color:var(--faint);font-size:12px">結案已回寫規則</span>':`<button type="button" class="btn btn-secondary" data-progress="${t.id}">${t.status==='待處理'?'開始處理':'標記完成'}</button>`}</article>`).join(''):`<div class="empty">這個分類目前沒有任務。</div>`}
  </div>
  <p class="note">每件任務都帶著來源：「規則命中」來自洞察卡，「手動建立」是主管自己加的。結案後回寫到規則，之後才有依據調門檻——<button type="button" class="link" data-go="rules">看洞察規則</button>。</p>`;
}
