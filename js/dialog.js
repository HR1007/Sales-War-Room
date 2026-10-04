/* ================= 指派對話框 ================= */
let lastFocus=null;
function openAssign(){
  lastFocus=document.activeElement;
  $('#modal-root').innerHTML=`<div class="scrim" id="scrim"><div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dlg-t">
    <h2 id="dlg-t">指派跟進</h2><p>這則洞察會變成一項任務，出現在負責人的「跟進任務」頁並寄出通知。</p>
    <form id="assign-form" novalidate style="display:flex;flex-direction:column;gap:12px">
      <div class="field"><label for="a-owner">負責人</label><select id="a-owner">${['鄭X妤（中區）','王X鈞（中區）','周X樺（中區）'].map(o=>`<option>${o}</option>`).join('')}</select><span class="hint">預設帶入洞察所在區域的業務。</span></div>
      <div class="field"><label for="a-due">到期日</label><input id="a-due" type="date" value="2023-10-07" min="2023-10-01"><span class="err" id="a-due-err" hidden>請選一個 10/01 之後的日期。</span></div>
      <div class="field"><label for="a-note">備註</label><textarea id="a-note" maxlength="120">先確認台中三家大客戶的續約進度</textarea><span class="hint">下一個接手的人只看得到這一句，所以它不是裝飾。</span></div>
      <div class="actions"><button type="button" class="btn btn-secondary btn-lg" id="a-cancel">取消</button><button type="submit" class="btn btn-primary btn-lg">建立任務</button></div>
    </form></div></div>`;
  const close=()=>{$('#modal-root').innerHTML='';document.removeEventListener('keydown',onKey);lastFocus&&lastFocus.isConnected&&lastFocus.focus()};
  const onKey=e=>{if(e.key==='Escape')close();if(e.key==='Tab'){const f=[...$('.dialog').querySelectorAll('select,input,textarea,button')];const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}};
  document.addEventListener('keydown',onKey);
  $('#scrim').addEventListener('click',e=>{if(e.target.id==='scrim')close()});
  $('#a-cancel').addEventListener('click',close);
  $('#assign-form').addEventListener('submit',e=>{
    e.preventDefault();
    const due=$('#a-due').value;if(!due||due<'2023-10-01'){$('#a-due-err').hidden=false;$('#a-due').focus();return}
    const owner=$('#a-owner').value.replace(/（.*）/,'');const [,mm,dd]=due.split('-');
    const task={id:128,title:'中區達成率 77.7%，連續兩月低於 85%',src:'規則命中',owner,due:`${mm}/${dd}`,status:'待處理',note:$('#a-note').value.trim()};
    tasks=tasks.filter(t=>t.id!==128);tasks.unshift(task);
    state.insight='assigned';state.assigned=task;state.fresh=128;
    close();render();
    toast(`已建立任務 #128，已通知${owner}`,()=>{tasks=tasks.filter(t=>t.id!==128);state.insight='open';state.assigned=null;state.fresh=null;render()});
  });
  setTimeout(()=>$('#a-owner').focus(),0);
}
