/* ================= 報表與匯出 ================= */
function reportsView(){
  const tabs=[['全部',()=>true],['排程中',r=>r.status==='排程中'],['已停用',r=>r.status==='已停用'],['已完成',r=>r.status==='已完成'],['我建立的',r=>r.mine]];
  const f=(tabs.find(t=>t[0]===state.repTab)||tabs[0])[1];
  const list=reports.filter(f);
  const sched=reports.filter(r=>r.status==='排程中');
  const subs=sched.reduce((s,r)=>s+r.rcpt,0);
  return `<div class="tabs" role="tablist" aria-label="報表狀態">${tabs.map(([t,fn])=>`<button type="button" role="tab" class="tab" aria-selected="${state.repTab===t}" data-reptab="${t}">${t} <span class="num">${reports.filter(fn).length}</span></button>`).join('')}</div>
  <div class="kpis">
    ${kpi('排程中報表 · 份',String(sched.length),'<span class="delta up">正常</span><span>下一次 10/01 08:00</span>',60,'--c1',`涵蓋 ${subs} 位收件人`)}
    ${kpi('本月已寄送 · 次','12',`${delta(3,' 次',0)}<span>vs 上月 9 次</span>`,90,'--pos','失敗 0 次')}
    ${kpi('訂閱人數 · 人','23','<span class="delta up">含 2 個群組</span><span>最多：全區週報</span>',100,'--c1','平均每份報表 7 人')}
    ${kpi('最近一次匯出','CSV','<span class="delta warn num">09/30 16:20</span><span>台中市 · 186 筆</span>',80,'--warn','42 KB · 保留 30 天',true)}
  </div>
  <section class="panel">${panelHead('報表清單','排程中的報表會依設定自動寄送；停用不會刪除設定，可以隨時重新啟用。',`<button type="button" class="btn btn-primary" data-go="builder"><svg aria-hidden="true"><use href="#i-plus"/></svg>建立報表</button>`)}
    <div class="table-wrap"><table><thead><tr><th>報表名稱</th><th>類型</th><th>排程</th><th class="r">收件人</th><th>上次寄送</th><th>狀態</th><th>動作</th></tr></thead><tbody>
    ${list.length?list.map(r=>{const i=reports.indexOf(r);const st=r.status==='排程中'?'st-on':r.status==='已停用'?'st-off':'st-done';
      const act=r.status==='排程中'?`<button type="button" class="link" data-rep-pause="${i}">停用</button>`:r.status==='已停用'?`<button type="button" class="link" data-rep-resume="${i}">重新啟用</button>`:`<button type="button" class="link" data-rep-again="${i}">再匯出一次</button>`;
      return `<tr><td><b>${esc(r.name)}</b></td><td style="color:var(--muted)">${r.type}</td><td class="num">${r.sched}</td><td class="r num" style="color:var(--muted)">${r.rcpt?r.rcpt+' 人':'僅自己'}</td><td class="num" style="color:var(--muted)">${r.last}</td><td class="${st}">${r.status}</td><td>${act}</td></tr>`}).join(''):`<tr><td colspan="7" style="color:var(--faint);text-align:center;padding:24px">這個分類目前沒有報表。</td></tr>`}
    </tbody></table></div></section>
  <section class="panel">${panelHead('寄送與匯出紀錄','保留 90 天 · 失敗會自動重試三次，三次都失敗才通知建立者')}
    <div class="log num">${reports._log.map(([t,m])=>`<div><span class="t">${t}</span><span>${m}</span></div>`).join('')}</div></section>`;
}
reports._log=[['09/30 16:20','交易明細匯出 · 台中市 · CSV 42 KB · 成功 · 由高X文手動觸發'],['09/25 08:00','全區週報 · PDF 1.2 MB · 成功 · 寄送 23 人'],['09/18 08:00','全區週報 · PDF 1.1 MB · 成功 · 寄送 23 人']];
