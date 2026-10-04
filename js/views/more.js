/* ================= 手機「更多」 ================= */
function moreView(){
  const items=[['products','產品線','i-products'],['team','業務團隊','i-team'],['reports','報表與匯出','i-reports'],['rules','洞察規則','i-settings'],['settings','設定','i-settings']];
  return `<section class="panel"><div class="more-list">${items.map(([k,l,ic])=>`<button type="button" data-go="${k}"><svg aria-hidden="true"><use href="#${ic}"/></svg>${l}</button>`).join('')}</div></section>
  <p class="note">手機沒有側欄，所以底部只放最常用的四頁，其餘收進這裡。</p>`;
}
