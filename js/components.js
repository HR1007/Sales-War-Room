/* ================= 小元件 ================= */
const delta=(v,suffix='%',d=1)=>`<span class="delta ${v>=0?'up':'down'} num">${v>=0?'▲':'▼'} ${Math.abs(v).toFixed(d)}${suffix}</span>`;
const pctTxt=v=>`<span class="num ${v>=0?'txt-up':'txt-down'}">${v>=0?'▲':'▼'} ${Math.abs(v)}%</span>`;
const kpi=(label,value,row,meterW,meterC,foot,word)=>`<article class="kpi"><span class="label">${label}</span><span class="${word?'big-word':'value num'}">${value}</span><div class="row">${row}</div><div class="meter"><i style="width:${meterW}%;background:var(${meterC})"></i></div><span class="foot num">${foot}</span></article>`;
const panelHead=(t,s,right='')=>`<div class="panel-head"><div><h2>${t}</h2>${s?`<p>${s}</p>`:''}</div>${right}</div>`;
const exportBtn=`<button type="button" class="btn-text btn" data-export="1"><svg aria-hidden="true"><use href="#i-export"/></svg>匯出</button>`;
const narrowNow=()=>window.matchMedia('(max-width:767px)').matches;
const achColor=p=>p>=95?'var(--pos)':p>=85?'var(--warn)':'var(--neg)';

function barChart(data,narrow){
  const W=narrow?340:720,H=210,pl=34,pb=26,pt=10,max=550;
  const step=(W-pl)/data.length,bw=Math.min(20,step*.34),tw=Math.max(5,bw*.42);
  const y=v=>pt+(H-pt-pb)*(1-v/max);
  let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="近 ${data.length} 個月實際營收與目標，單位萬元"><g>`;
  [0,100,200,300,400,500].forEach(t=>{s+=`<line x1="${pl}" x2="${W}" y1="${y(t)}" y2="${y(t)}" stroke="var(--border)" stroke-width="1"/><text x="${pl-6}" y="${y(t)+3}" text-anchor="end">${t}</text>`});
  data.forEach(([m,a,t],i)=>{
    const cur=i===data.length-1,x=pl+step*i+step/2-(bw+tw+3)/2;
    s+=`<g class="${cur?'cur':''}"><rect x="${x}" y="${y(a)}" width="${bw}" height="${y(0)-y(a)}" rx="3" fill="var(${cur?'--accent':'--c1'})"><title>${m} 實際 ${a} 萬</title></rect><rect x="${x+bw+3}" y="${y(t)}" width="${tw}" height="${y(0)-y(t)}" rx="2" fill="var(--target)"><title>${m} 目標 ${t} 萬</title></rect><text class="m" x="${x+(bw+tw+3)/2}" y="${H-8}" text-anchor="middle">${m}</text></g>`;
  });
  return s+'</g></svg>';
}
function regionBars(){
  return `<div class="rbars">${regionRows.map(([r,v,t,c])=>{const p=v/t*100;return `<button type="button" class="rbar" data-region-go="${r}" aria-label="${r} 達成率 ${p.toFixed(1)}%，看明細"><span>${r}</span><span class="track"><i style="width:${Math.min(p,100)}%;background:${p<85?'var(--neg)':'var(--pos)'}"></i><span class="goal" style="left:85%"></span></span><span class="pct num ${p<85?'txt-down':''}">${p.toFixed(1)}%</span><span class="chg">${pctTxt(c)}</span></button>`}).join('')}</div>`;
}
function countyRank(){
  const maxC=counties[0][1];
  return `<div class="rank">${counties.map(([c,v,d])=>`<div class="rank-row"><button type="button" class="link" data-go="transactions" data-county="${c}">${c}</button><span class="track"><i style="width:${v/maxC*100}%;background:var(--c1)"></i></span><span class="num" style="text-align:right">${fmt(v)}</span><span style="text-align:right;font-size:11px">${pctTxt(d)}</span></div>`).join('')}</div>`;
}
function mixBlock(){
  return `<div class="stack" role="img" aria-label="產品線營收占比">${products.map(p=>`<i style="width:${p.share}%;background:var(${p.c})" title="${p.code} ${p.share}%"></i>`).join('')}</div>
  <div class="mix">${products.map(p=>`<div class="mix-row"><i style="background:var(${p.c})"></i><span>${p.code} ${p.name}</span><span class="num r amt">${fmt(p.rev)}</span><span class="num r">${p.share.toFixed(1)}%</span><span class="r" style="font-size:11px">${pctTxt(p.mom)}</span></div>`).join('')}</div>`;
}
function rankTable(rows,startIdx){
  return `<div class="table-wrap"><table><thead><tr><th>#</th><th>業務員</th><th>區域</th><th class="r">本月營收</th><th class="r">個人目標</th><th>達成率</th><th class="r">MoM</th><th>動作</th></tr></thead><tbody>
  ${rows.map((p,i)=>`<tr><td class="num" style="color:var(--faint)">${String(startIdx+i+1).padStart(2,'0')}</td><td><b>${p.name}</b></td><td style="color:var(--muted)">${p.region}</td><td class="r num">${fmt(p.rev)}</td><td class="r num" style="color:var(--faint)">${fmt(p.target)}</td><td><div style="display:flex;gap:10px;align-items:center"><span class="mini-track"><i style="width:${Math.min(p.pct,100)}%;background:${achColor(p.pct)}"></i></span><span class="num" style="width:44px;text-align:right">${p.pct.toFixed(0)}%</span></div></td><td class="r" style="font-size:11px">${pctTxt(p.mom)}</td><td>${p.pct<85?'<button type="button" class="link" data-assign="1">指派跟進</button>':`<button type="button" class="link" data-go="transactions" data-rep="${p.name}">看明細</button>`}</td></tr>`).join('')}
  </tbody></table></div>`;
}
