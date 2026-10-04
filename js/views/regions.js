/* ================= 區域分析 ================= */
function regions(){
  const cls=v=>v>=15?'hp':v<=-15?'hn':v<0?'hw':'';
  return `<div class="kpis">
    ${kpi('全區達成率 · %','92.7','<span class="delta warn">差 7.3pp</span><span>目標 100%</span>',92.7,'--warn','四區加總 4,820,000 / 5,200,000')}
    ${kpi('最佳區域','北區',`<span class="delta up num">98.6%</span><span class="num">缺口僅 30,000</span>`,98.6,'--pos','連續四個月達成率高於 95%',true)}
    ${kpi('落後區域','中區',`<span class="delta down num">77.7%</span><span class="num">缺口 290,000</span>`,77.7,'--neg','連續兩個月低於 85%',true)}
    ${kpi('區域間差距 · pp','22.3','<span class="delta warn">擴大 3.1pp</span><span class="num">vs 上月 19.2pp</span>',52,'--warn','最高 100% − 最低 77.7%')}
  </div>
  <div class="grid-3">
    <section class="panel">${panelHead('區域達成率','2023 年 9 月 · 對當月配額')}${regionBars()}<p class="note">灰底代表當月配額，填色代表實際營收。中區缺口 NT$290,000，佔全公司缺口的 76%。</p></section>
    <section class="panel">${panelHead('區域 × 產品線月增率','找出問題出在哪一格：成長 15% 以上綠、衰退 15% 以上紅、小幅衰退黃',exportBtn)}
      <div class="heat-wrap"><div class="heat" role="table" aria-label="區域乘產品線月增率"><span></span>${heat.cols.map(c=>`<span class="h" role="columnheader">${c}</span>`).join('')}
      ${heat.rows.map(([r,vals])=>`<span class="rl" role="rowheader">${r}</span>${vals.map(v=>`<span class="cell ${cls(v)} num" role="cell">${v>=0?'▲':'▼'} ${Math.abs(v)}%</span>`).join('')}`).join('')}</div></div>
      <p class="note">中區 × CO-400 是唯一的深紅格（−31%），同一個產品在北區卻是 +9%——問題不在產品，在中區的跟單。</p></section>
  </div>
  <section class="panel">${panelHead('區域明細','2023 年 9 月 · 單位：新台幣 · 點「看縣市」可下鑽到縣市與業務員',exportBtn)}
    <div class="table-wrap"><table><thead><tr><th>區域</th><th class="r">本月營收</th><th class="r">當月配額</th><th class="r">缺口</th><th>達成率</th><th class="r">MoM</th><th>動作</th></tr></thead><tbody>
    ${regionRows.map(([r,v,t,m])=>{const p=v/t*100;return `<tr><td><b>${r}</b></td><td class="r num">${fmt(v)}</td><td class="r num" style="color:var(--faint)">${fmt(t)}</td><td class="r num">${t-v>0?fmt(t-v):'—'}</td><td><div style="display:flex;gap:10px;align-items:center"><span class="mini-track"><i style="width:${Math.min(p,100)}%;background:${p<85?'var(--neg)':'var(--pos)'}"></i></span><span class="num" style="width:52px;text-align:right">${p.toFixed(1)}%</span></div></td><td class="r" style="font-size:11px">${pctTxt(m)}</td><td>${p<85?'<button type="button" class="link" data-assign="1">指派跟進</button>':`<button type="button" class="link" data-region-go="${r}">看縣市</button>`}</td></tr>`}).join('')}
    </tbody></table></div></section>`;
}
