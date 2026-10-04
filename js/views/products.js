/* ================= 產品線 ================= */
function productsView(){
  return `<div class="kpis">
    ${kpi('產品線總數 · 條','5','<span class="delta up">全部在售</span><span>無停售品項</span>',100,'--c1','合計營收 4,820,000')}
    ${kpi('成長最快','CO-200',`${delta(21,'%',0)}<span>電子簽核</span>`,100,'--pos','占比 24.5% · 已升至第二',true)}
    ${kpi('唯一衰退','CO-400',`${delta(-14,'%',0)}<span>會議室預約</span>`,58,'--neg','連續兩個月下滑 · 中區最嚴重',true)}
    ${kpi('新簽占比 · %','39.0',`${delta(2.4,'pp')}<span class="num">續約 47.9% · 加購 13.1%</span>`,39,'--c1','新簽金額 1,880,000')}
  </div>
  <div class="grid-2b">
    <section class="panel">${panelHead('產品線組合','2023 年 9 月營收占比 · 合計 NT$4,820,000',exportBtn)}${mixBlock()}<p class="note">CO-400 是唯一衰退的產品線，也是中區缺口的主要來源。</p></section>
    <section class="panel">${panelHead('各產品線 12 個月走勢','灰色為過去 11 個月，彩色為本月 · 2022/10 – 2023/09',exportBtn)}
      <div class="spark-list">${products.map(p=>{const mx=Math.max(...p.trend);return `<div class="spark-row"><i class="dot" style="background:var(${p.c})"></i><span>${p.code} ${p.name}</span><span class="spark" aria-hidden="true">${p.trend.map((v,i)=>`<b style="height:${v/mx*100}%;${i===11?`background:var(${p.c})`:''}"></b>`).join('')}</span><span class="num" style="text-align:right">${fmt(p.rev)}</span><span style="text-align:right;font-size:11px">${pctTxt(p.mom)}</span></div>`}).join('')}</div>
      <p class="note">CO-400 是唯一一條尾端往下的線，其餘四條本月都是區間高點。</p></section>
  </div>
  <section class="panel">${panelHead('產品線明細','2023 年 9 月 · 新簽 / 續約為筆數占比（%）· 單位：新台幣',exportBtn)}
    <div class="table-wrap"><table><thead><tr><th>代碼</th><th>產品線</th><th class="r">本月營收</th><th class="r">占比</th><th class="r">新簽 / 續約</th><th class="r">客戶數</th><th class="r">MoM</th><th>動作</th></tr></thead><tbody>
    ${products.map(p=>`<tr><td style="color:var(--faint)">${p.code}</td><td><b>${p.name}</b></td><td class="r num">${fmt(p.rev)}</td><td class="r num" style="color:var(--faint)">${p.share.toFixed(1)}%</td><td class="r num">${p.nw} / ${p.rn}</td><td class="r num">${p.cust}</td><td class="r" style="font-size:11px">${pctTxt(p.mom)}</td><td>${p.mom<0?`<button type="button" class="link" data-product-go="${p.code}">查衰退原因</button>`:`<button type="button" class="link" data-product-go="${p.code}">看明細</button>`}</td></tr>`).join('')}
    </tbody></table></div></section>`;
}
