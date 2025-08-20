/* AutoQuiz Pro - Vanilla JS SPA + PWA */
const $ = (sel)=>document.querySelector(sel);
const appState = {
  category:null, idx:0, order:[], score:0, xp:0, streak:0, answered:false
};

// Persistence
const save = ()=> localStorage.setItem('aqp-state', JSON.stringify({
  score: appState.score, xp: appState.xp, streak: appState.streak
}));
const load = ()=> {
  try{
    const s = JSON.parse(localStorage.getItem('aqp-state')||'{}');
    if(s){ appState.score = s.score||0; appState.xp = s.xp||0; appState.streak = s.streak||0; }
  }catch(e){}
};

function setStats(){
  $('#totalScore').textContent = appState.score;
  $('#xpPoints').textContent = appState.xp + ' 🚘';
  $('#streak').textContent = appState.streak;
}

function showHome(){
  $('#home').classList.remove('hidden');
  $('#quiz').classList.add('hidden');
  setStats();
}

function startQuiz(cat){
  appState.category = cat;
  const arr = window.AQ_DATA[cat].slice();
  appState.order = arr.map((_,i)=>i).sort(()=>Math.random()-0.5);
  appState.idx = 0;
  appState.answered = false;
  $('#qCat').textContent = cat.charAt(0).toUpperCase()+cat.slice(1);
  nextQuestion();
  $('#home').classList.add('hidden');
  $('#quiz').classList.remove('hidden');
}

function nextQuestion(){
  const data = window.AQ_DATA[appState.category];
  if(appState.idx >= data.length){ showHome(); return; }
  const q = data[appState.order[appState.idx]];
  $('#qIndex').textContent = `Question ${appState.idx+1}/${data.length}`;
  $('#questionText').textContent = q.q;
  const opts = q.options.slice();
  // ensure correct answer included; if not, push it
  if(!opts.includes(q.a)) opts[Math.floor(Math.random()*opts.length)] = q.a;
  const shuffled = opts.sort(()=>Math.random()-0.5);
  const container = $('#options'); container.innerHTML='';
  shuffled.forEach(opt=>{
    const b = document.createElement('button');
    b.className = 'option';
    b.textContent = opt;
    b.addEventListener('click',()=> selectAnswer(b, opt===q.a));
    container.appendChild(b);
  });
  $('#feedback').textContent='';
  appState.answered = false;
}

function selectAnswer(btn, correct){
  if(appState.answered) return;
  appState.answered = true;
  const icon = correct ? '✅️' : '❌️';
  btn.classList.add(correct ? 'correct' : 'wrong');
  $('#feedback').textContent = (correct ? 'Correct ' : 'Wrong ') + icon;
  if(correct){
    appState.score += 1;
    appState.xp += 1; // 1 XP per correct
    appState.streak += 1;
  }else{
    appState.streak = 0;
  }
  setStats();
  save();
}

$('#nextBtn').addEventListener('click', ()=>{ appState.idx++; nextQuestion(); });
$('#homeBtn').addEventListener('click', showHome);
document.querySelectorAll('.cat').forEach(el=> el.addEventListener('click', ()=> startQuiz(el.dataset.cat)));

load(); setStats(); showHome();

// PWA install prompt tip
let deferredPrompt;
window.addEventListener('beforeinstallprompt',(e)=>{
  e.preventDefault(); deferredPrompt = e;
  const tip = document.getElementById('installTip'); tip.style.display='block';
});
window.addEventListener('load', ()=>{
  if('serviceWorker' in navigator){
    navigator.serviceWorker.register('./sw.js');
  }
});
