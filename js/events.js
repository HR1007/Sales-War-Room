/* ================= 互動 ================= */
document.addEventListener('change',e=>{const c=e.target.closest('[data-blk]');if(!c)return;const b=state.builder;
  c.checked?b.blocks.add(c.dataset.blk):b.blocks.delete(c.dataset.blk);b.tpl=TPLS.find(t=>t[3].length===b.blocks.size&&t[3].every(k=>b.blocks.has(k)))?.[0]||'blank';render();$('#blk-'+c.dataset.blk).focus()});
document.addEventListener('click',e=>{
  const t=e.target;
  if(t.closest('[data-assign]')) return openAssign();
  if(t.closest('#dismiss')){state.insight='dismissed';render();return toast('已忽略本則洞察，記為一次誤報',()=>{state.insight='open';render()})}
  const rg=t.closest('[data-region-go]');if(rg){state.region=rg.dataset.regionGo==='其他'?'all':rg.dataset.regionGo;state.county=null;return go('transactions',{county:null})}
  const pd=t.closest('[data-product-go]');if(pd){state.product=pd.dataset.productGo;state.county=null;return go('transactions',{county:null})}
  const cr=t.closest('[data-crumb]');if(cr){if(cr.dataset.crumb==='all')state.region='all';state.county=null;return render()}
  if(t.closest('#more')){state.shown+=6;return render()}
  if(t.closest('#sort')){state.txSort=state.txSort==='amount'?'date':'amount';return render()}
  if(t.closest('#loosen')){state.product='all';state.rep='all';state.county=null;return render()}
  if(t.closest('[data-export]')||t.closest('#export-top')){const n=state.view==='transactions'?filteredTx().length:null;return toast(`${n!==null?`匯出 ${n} 筆交易明細`:'匯出目前畫面'}（${state.exportFmt}）——Demo 不會真的下載檔案`)}
  if(t.closest('#new-report')) return go('builder');
  const tt=t.closest('[data-tasktab]');if(tt){state.taskTab=tt.dataset.tasktab;return render()}
  const pg=t.closest('[data-progress]');if(pg){const k=tasks.find(x=>x.id==pg.dataset.progress);const prev=k.status;k.status=prev==='待處理'?'進行中':'已完成';render();return toast(`任務 #${k.id} 改為「${k.status}」`,()=>{k.status=prev;render()})}
  const tp=t.closest('[data-teampage]');if(tp&&!tp.disabled){state.teamPage=+tp.dataset.teampage;render();return document.querySelector('.pager').scrollIntoView({block:'nearest'})}
  const rt=t.closest('[data-reptab]');if(rt){state.repTab=rt.dataset.reptab;return render()}
  const rp=t.closest('[data-rep-pause]');if(rp){const r=reports[rp.dataset.repPause];r.status='已停用';r.sched='暫停中';render();return toast(`已停用「${r.name}」，設定保留`,()=>{r.status='排程中';r.sched=r._sched||'每月 1 日 08:00';render()})}
  const rr=t.closest('[data-rep-resume]');if(rr){const r=reports[rr.dataset.repResume];r.status='排程中';r.sched='每月 1 日 08:00';render();return toast(`已重新啟用「${r.name}」`)}
  const ra=t.closest('[data-rep-again]');if(ra){const r=reports[ra.dataset.repAgain];reports._log.unshift(['10/01 09:12',`${r.name} · CSV 42 KB · 成功 · 由高X文手動觸發`]);render();return toast('已重新匯出（Demo 不會真的下載檔案）')}
  // builder
  const tpl=t.closest('[data-tpl]');if(tpl){const T=TPLS.find(x=>x[0]===tpl.dataset.tpl);state.builder.tpl=T[0];state.builder.blocks=new Set(T[3]);const typeName=T[0]==='blank'?'自訂報表':T[1];state.builder.name=`2023 年 9 月 · ${state.region==='all'?'全區':state.region}${typeName}${T[0]==='monthly'?'月報':''}`;return render()}
  const fq=t.closest('[data-freq]');if(fq){state.builder.freq=fq.dataset.freq;return render()}
  const fm=t.closest('[data-fmt]');if(fm){state.builder.fmt=fm.dataset.fmt;return render()}
  const rm=t.closest('[data-rm-rcpt]');if(rm){state.builder.rcpts.splice(+rm.dataset.rmRcpt,1);return render()}
  if(t.closest('#add-rcpt')){const pool=['高X文（自己）','北區業務群組（6 人）','林協理'].filter(x=>!state.builder.rcpts.includes(x));if(!pool.length)return toast('示意名單已全部加入');state.builder.rcpts.push(pool[0]);return render()}
  if(t.closest('#b-create')){const b=state.builder;const freq=b.freq==='單次'?'單次（已完成）':`${b.freq} ${b.time}`;
    reports.unshift({name:b.name.trim(),type:(TPLS.find(x=>x[0]===b.tpl)||TPLS[3])[1],sched:freq,rcpt:b.rcpts.reduce((s,r)=>s+(/（(\d+) 人）/.test(r)?+r.match(/（(\d+) 人）/)[1]:1),0),last:b.freq==='單次'?'10/01 09:15':'尚未寄送',status:b.freq==='單次'?'已完成':'排程中',mine:true});
    const name=b.name.trim();state.builder=null;state.repTab='全部';go('reports');return toast(b.freq==='單次'?`已建立並匯出「${name}」`:`已建立「${name}」，預覽已寄到你的信箱`)}
  if(t.closest('#b-draft')){toast('已儲存為草稿（Demo 不會保留到下次開啟）');return}
  // settings
  if(t.closest('#sync')){state.syncing=true;render();setTimeout(()=>{state.syncing=false;state.lastSync='10/01 09:20';if(state.view==='settings')render();toast('同步完成，資料更新到 10/01 09:20')},1600);return}
  // rules
  const tg=t.closest('[data-rule-toggle]');if(tg){const x=rules[+tg.dataset.ruleToggle];x.on=!x.on;render();return toast(`「${x.name}」已${x.on?'啟用':'停用'}`,()=>{x.on=!x.on;render()})}
  if(t.closest('#r-save')){const n=backtest().filter(Boolean).length;rules[0].cond=`達成率 < ${state.rule.th}%，連續 ${state.rule.runs} 個月`;rules[0].hits=n;render();return toast(`已儲存規則（回測 12 個月命中 ${n} 次）`)}
  if(t.closest('#r-saveas')){const n=backtest().filter(Boolean).length;rules.push({name:`區域連續未達標（${state.rule.th}%）`,cond:`達成率 < ${state.rule.th}%，連續 ${state.rule.runs} 個月`,scope:'全部區域',hits:n,then:'洞察卡',on:false});render();return toast('已另存為新規則，預設為停用')}
});
