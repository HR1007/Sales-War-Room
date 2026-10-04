/* ================= 業務團隊 ================= */
function team(){
  const bands=[['達成 100% 以上',p=>p>=100,'--pos'],['95 – 100%',p=>p>=95&&p<100,'--pos'],['85 – 95%',p=>p>=85&&p<95,'--warn'],['低於 85%',p=>p<85,'--neg']];
  const counts=bands.map(([l,f])=>people.filter(p=>f(p.pct)).length);
  const low=people.filter(p=>p.pct<85);
  const lowGap=low.reduce((s,p)=>s+(p.target-p.rev),0);
  const avg=people.reduce((s,p)=>s+p.pct,0)/people.length;
  const sorted=people.map(p=>p.pct).sort((a,b)=>a-b);const median=(sorted[8]+sorted[9])/2;
  const per=8,pages=Math.ceil(people.length/per),pg=state.teamPage;
  const best=people[0];
  return `<div class="kpis">
    ${kpi('團隊人數 · 人',String(people.length),'<span class="delta up">滿編</span><span>離職 0 · 到職 1</span>',100,'--c1','北區 6 · 中區 5 · 南區 5 · 其他 2')}
    ${kpi('達標人數 · 人',String(counts[0]+counts[1]),`<span class="delta warn num">${Math.round((counts[0]+counts[1])/people.length*100)}%</span><span class="num">vs 上月 13 人</span>`,(counts[0]+counts[1])/people.length*100,'--warn','達成率 95% 以上者')}
    ${kpi('平均達成率 · %',avg.toFixed(1),`${delta(-4.1,'pp')}<span class="num">vs 上月 ${(avg+4.1).toFixed(1)}%</span>`,avg,'--neg',`中位數 ${median.toFixed(1)}%`)}
    ${kpi('最佳表現',best.name,`<span class="delta up num">${best.pct.toFixed(0)}%</span><span class="num">${best.region} · ${fmt(best.rev)}</span>`,100,'--pos','連續三個月超標',true)}
  </div>
  <div class="grid-2b">
    <section class="panel">${panelHead('達成率分佈',`${people.length} 人依對個人配額的達成率分四段 · 2023 年 9 月`,exportBtn)}
      <div class="dist">${bands.map(([l,f,c],i)=>`<div class="dist-row"><span>${l}</span><span class="track"><i style="width:${counts[i]/8*100}%;background:var(${c})"></i></span><span class="num">${counts[i]} 人</span></div>`).join('')}</div>
      <p class="note">低於 85% 的 ${low.length} 人全部在中區——這不是個人問題，是區域問題。</p>
      <div class="divider"></div>
      <h3 style="margin:0 0 6px;font-size:13px">低於 85% 的 ${low.length} 人</h3>
      <div class="people">${low.map(p=>`<div class="person"><b>${p.name}</b><span class="rg" style="color:var(--faint)">${p.region}</span><span class="num" style="text-align:right">${fmt(p.rev)}</span><span class="gap num txt-down" style="text-align:right">缺 ${fmt(p.target-p.rev)}</span><span class="num txt-down" style="text-align:right;font-weight:600">${p.pct.toFixed(0)}%</span></div>`).join('')}</div>
      <p class="note">三人合計缺口 NT$${fmt(lowGap)}，正好等於中區的整體缺口。跟進任務已依此建立，負責人就是他們的直屬主管。</p></section>
    <section class="panel">${panelHead('各縣市營收 Top 10','單位：新台幣 · 點縣市可下鑽到該縣市交易明細',exportBtn)}${countyRank()}<p class="note">排行只用一個顏色——長度已經負責比較，漲跌交給右側的月增率。</p></section>
  </div>
  <section class="panel">${panelHead('全員達成排行',`2023 年 9 月 · 對個人月配額 · 單位：新台幣 · 顯示 ${(pg-1)*per+1}–${Math.min(pg*per,people.length)} / ${people.length} 人`,exportBtn)}
    ${rankTable(people.slice((pg-1)*per,pg*per),(pg-1)*per)}
    <div class="pager" aria-label="分頁"><button type="button" data-teampage="${pg-1}" ${pg===1?'disabled':''} aria-label="上一頁">←</button>${Array.from({length:pages},(_,i)=>`<button type="button" data-teampage="${i+1}" ${pg===i+1?'aria-current="page"':''}>${i+1}</button>`).join('')}<button type="button" data-teampage="${pg+1}" ${pg===pages?'disabled':''} aria-label="下一頁">→</button><span>共 ${people.length} 人</span></div></section>`;
}
