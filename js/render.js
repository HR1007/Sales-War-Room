/* ================= render ================= */
const META={
 overview:['總覽 · 2023 年 9 月','區域銷售主管檢視 · 中區',true],
 regions:['區域分析','四個區域對當月配額 · 2023 年 9 月',true],
 products:['產品線','五條產品線的組合、走勢與衰退追蹤 · 2023 年 9 月',true],
 team:['業務團隊','18 位業務員對個人配額的達成情況 · 2023 年 9 月',true],
 transactions:[null,'下鑽自 總覽 → 區域 → 縣市',true],
 followups:['跟進任務',null,false],
 reports:['報表與匯出','排程報表、訂閱名單與匯出紀錄',false],
 builder:['建立報表','報表與匯出 · 從目前的篩選條件開始',false],
 settings:['設定','主題、資料同步、通知規則與匯出預設',false],
 rules:['洞察規則','任務的來源：規則命中 → 洞察卡 → 指派跟進',false],
 more:['更多','其他頁面',false],
};
function render(){
  renderNav();renderFilters();
  const [t,s,filters]=META[state.view];
  $('#page-title').textContent=state.view==='transactions'?`交易明細 · ${state.county||(state.region==='all'?'全部區域':state.region)}`:t;
  $('#page-sub').textContent=state.view==='followups'?`${openCount()} 件未完成 · 依到期日排序`:s;
  $('#filters').hidden=!filters;
  $('#new-report').hidden=state.view==='builder';
  const V={overview,regions,products:productsView,team,transactions,followups,reports:reportsView,builder,settings,rules:rulesView,more:moreView};
  $('#view').innerHTML=V[state.view]();
  bindView();
}
function bindView(){
  const n=$('#b-name');if(n){n.addEventListener('input',e=>{state.builder.name=e.target.value;const pos=e.target.selectionStart;render();const m=$('#b-name');m.focus();m.setSelectionRange(pos,pos)})}
  const tm=$('#b-time');if(tm)tm.addEventListener('change',e=>{state.builder.time=e.target.value;render()});
  const th=$('#r-th');if(th)th.addEventListener('change',e=>{state.rule.th=+e.target.value;render();$('#r-th').focus()});
  const ru=$('#r-runs');if(ru)ru.addEventListener('change',e=>{state.rule.runs=+e.target.value;render();$('#r-runs').focus()});
  const ef=$('#export-fmt');if(ef)ef.addEventListener('change',e=>{state.exportFmt=e.target.value;toast(`匯出預設改為 ${e.target.value}`)});
}
