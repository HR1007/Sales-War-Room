/* ================= 設定 ================= */
function settings(){
  const cards=[['light','i-sun','亮色','#ffffff','#212121','#d9621a','#e7e9ec','#12855a'],['dark','i-moon','暗色','#202224','#f2f3f4','#ee7623','#383b3e','#1fa971'],['system','i-system','跟隨系統','linear-gradient(90deg,#ffffff 50%,#202224 50%)','#868c92','#ee7623','#c9ccd1','#1fa971']];
  return `<section class="panel">
    <div style="padding-bottom:16px"><h3 style="margin:0 0 4px;font-size:14px">外觀主題</h3><p style="margin:0 0 14px;color:var(--muted);font-size:12px;max-width:70ch">暗色適合多數主管整天開著這個畫面——暗底能讓圖表顏色在長時間注視下比較不刺眼。選「跟隨系統」會依作業系統設定自動切換。</p>
      <div class="themes">${cards.map(([k,icon,l,bg,ink,acc,ln,ok])=>`<button type="button" class="tcard" data-theme-set="${k}" aria-pressed="${(state.theme||'system')===k}"><span class="mini" style="background:${bg}"><i style="width:55%;background:${ink}"></i><i style="width:85%;background:${acc}"></i><i style="width:70%;background:${ln}"></i><i style="width:85%;background:${ok}"></i></span><span class="tl"><svg aria-hidden="true"><use href="#${icon}"/></svg>${l}${(state.theme||'system')===k?'（目前）':''}</span></button>`).join('')}
      <p>切換主題只換顏色語意，版型、字級與資料密度完全一致——兩個主題共用同一組 token 名稱，不會出現「亮色版比較好看但少一塊」的情況。</p></div></div>
    <div class="set-row"><div><h3>資料同步</h3><p>每日 00:10 自動同步前一日資料。若同步延遲超過 12 小時，儀表板頂端會顯示「資料非最新」標記，數字仍可讀但會標示時間。上次同步：<span class="num">${state.lastSync}</span></p></div><button type="button" class="btn btn-secondary btn-lg" id="sync" ${state.syncing?'disabled':''}>${state.syncing?'⟳ 同步中…':'立即同步'}</button></div>
    <div class="set-row"><div><h3>通知與洞察規則</h3><p>目前啟用 ${rules.filter(r=>r.on).length} 條規則。命中時會在總覽產生洞察卡，並依設定寄信給該區主管。</p></div><button type="button" class="btn btn-secondary btn-lg" data-go="rules">管理規則（${rules.filter(r=>r.on).length}）</button></div>
    <div class="set-row"><div><h3>匯出預設</h3><p>匯出時一律帶入目前畫面的篩選條件，並在檔名寫入期間與篩選（例：2023-09_中區_台中市.csv）。匯出前會顯示筆數與檔案大小確認。</p></div><label class="select"><select id="export-fmt" aria-label="匯出預設格式">${['CSV · UTF-8','CSV · Big5（舊版 Excel）','Excel (.xlsx)'].map(o=>`<option ${state.exportFmt===o?'selected':''}>${o}</option>`).join('')}</select></label></div>
  </section>`;
}
