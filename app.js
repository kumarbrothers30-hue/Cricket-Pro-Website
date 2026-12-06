const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
let coins=1250, users=3;
function showPage(id){$$('.page').forEach(p=>p.classList.toggle('active',p.id===id));$$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===id));}
$$('.nav-item').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
$$('[data-goto]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.goto)));
function renderCoins(){$('#coinTotal').textContent=coins.toLocaleString('en-IN');$('#walletCoins').textContent=coins.toLocaleString('en-IN');}
$('#addCoins').addEventListener('click',()=>{coins+=100;renderCoins();});
$('#resetCoins').addEventListener('click',()=>{coins=1250;renderCoins();});
$('#addUser').addEventListener('click',()=>{const name=$('#newUser').value.trim();if(!name){alert('Please enter a demo user name.');return;}const row=document.createElement('tr');[name,'User'].forEach(v=>{const td=document.createElement('td');td.textContent=v;row.appendChild(td);});const status=document.createElement('td');status.innerHTML='<span class="status active-status">Active</span>';row.appendChild(status);const action=document.createElement('td');action.textContent='Preview';row.appendChild(action);$('#userRows').appendChild(row);users++;$('#userCount').textContent=String(users).padStart(2,'0');$('#newUser').value='';});
$('#roleSelect').addEventListener('change',e=>{const role=e.target.value;$('#roleName').textContent=role;$$('.admin-only').forEach(el=>el.style.display=role==='Admin'?'flex':'none');});
$$('[data-answer]').forEach(b=>b.addEventListener('click',()=>{$('#quizResult').textContent=b.dataset.answer==='correct'?'Correct! Great sports knowledge.':'Not quite — try again!';$('#quizResult').style.color=b.dataset.answer==='correct'?'#167447':'#a45b36';}));
renderCoins();

const bookingForm=$('#bookingForm');
if(bookingForm){bookingForm.addEventListener('submit',e=>{e.preventDefault();const type=$('#bookingType').value;const event=$('#eventName').value;const team=$('#teamName').value.trim();const contact=$('#captainName').value.trim();$('#bookingResult').textContent=type+' preview ready for '+event+'. Team/participant: '+team+'. Contact: '+contact+'. This is only a local demo preview; no booking was sent.';bookingForm.reset();});}
