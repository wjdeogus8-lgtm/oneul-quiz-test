/* 오늘의 문제 · 말로 대답하기 (세 판 공통) */
(function(){
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const NUM=[['1번','일번','하나','한개','첫번째','첫째','첫번','1'],['2번','이번','둘','두번째','둘째','두번','2'],['3번','삼번','셋','세번째','셋째','세번','3'],['4번','사번','넷','네번째','넷째','네번','4']];
const norm=s=>String(s||'').replace(/\([^)]*\)/g,'').replace(/[\s.,!?~'"「」『』·…-]/g,'').toLowerCase();
const full=s=>String(s||'').replace(/[\s.,!?~'"「」『』·…()-]/g,'').toLowerCase();
function bg(s){const o=new Set();for(let i=0;i<s.length-1;i++)o.add(s.slice(i,i+2));return o}
function over(h,a){const A=bg(a);if(A.size<2)return 0;const H=bg(h);let n=0;A.forEach(x=>{if(H.has(x))n++});return n/A.size}
function alias(t){const m=String(t).match(/\(([^)]*)\)/);return m?m[1].split(/[,·\/]/).map(norm).filter(x=>x.length>=2):[]}
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=[...Array(n+1).keys()];for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
function opts(){return [...document.querySelectorAll('.opts button')].filter(b=>b.offsetParent!==null)}
function label(b){if(b.dataset.v)return b.dataset.v;const c=b.cloneNode(true);c.querySelectorAll('i').forEach(i=>i.remove());return c.textContent.trim()}
function match(alts){const bs=opts();if(!bs.length)return null;const L=bs.map(label);
 for(const raw of alts){const h=norm(raw);if(!h)continue;
  const ex=L.findIndex(t=>norm(t)===h||full(t)===h);if(ex>=0)return {i:ex,how:'text',heard:raw};
  // 번호로 말한 경우
  for(let k=0;k<NUM.length&&k<bs.length;k++){if(NUM[k].some(w=>h===w||h===w+'요'||h===w+'이요'||h===w+'입니다'||(h.length<=6&&h.startsWith(w)&&/^\d?번/.test(w))))return {i:k,how:'num',heard:raw}}
  // 글자로 말한 경우
  let best=-1,bs2=0;
  L.forEach((t,i)=>{const a=norm(t),b=full(t);let s=0;
   if(h===a||h===b||alias(t).includes(h))s=1;else if(alias(t).some(x=>h.includes(x)))s=.9;else if(a.length>=5&&over(h,a)>=.4)s=.6+over(h,a)*.3;else if(a.length>=2&&(h.includes(a)||(h.length>=2&&a.includes(h))))s=.9;else if(b.length>=2&&h.includes(b))s=.9;
   else{const d=lev(h,a);s=1-d/Math.max(h.length,a.length)}
   if(s>bs2){bs2=s;best=i}});
  if(best>=0&&bs2>=.6){const second=L.map((t,i)=>i===best?0:(()=>{const a=norm(t);return h.includes(a)&&a.length>=2?.9:Math.max(a.length>=5?over(h,a)*.9:0,1-lev(h,a)/Math.max(h.length,a.length))})()).reduce((x,y)=>Math.max(x,y),0);if(bs2-second>=.15||bs2===1)return {i:best,how:'text',heard:raw}}
 }
 return null}
window.__vmatch=t=>{const r=match([t]);return r?label(opts()[r.i]):null};
let rec=null,ov=null;
function close(){try{rec&&rec.abort()}catch(e){}rec=null;ov&&ov.remove();ov=null;document.querySelectorAll('.vbar .mic').forEach(b=>b.classList.remove('on'))}
function listen(){if(!SR)return;close();
 ov=document.createElement('div');ov.className='vov';ov.innerHTML='<div class="box"><div class="ring2">🎤</div><b>듣고 있어요</b><p>보기 이름이나 "3번"처럼 번호를 말씀해 주세요</p><div class="heard"></div><button class="x">그만 듣기</button></div>';
 document.body.appendChild(ov);ov.querySelector('.x').onclick=close;ov.onclick=e=>{if(e.target===ov)close()};
 document.querySelectorAll('.vbar .mic').forEach(b=>b.classList.add('on'));
 rec=new SR();rec.lang='ko-KR';rec.interimResults=true;rec.maxAlternatives=5;rec.continuous=false;let done=false;
 rec.onresult=e=>{const r=e.results[e.results.length-1];const alts=[...r].map(a=>a.transcript);ov&&(ov.querySelector('.heard').textContent='"'+alts[0].trim()+'"');
  if(!r.isFinal)return;done=true;const m=match(alts);
  if(m){const b=opts()[m.i];ov.querySelector('b').textContent=(m.i+1)+'번 '+label(b)+' 고르셨어요';ov.querySelector('.ring2').textContent='👌';try{window.ev&&ev('voice_answer',{how:m.how})}catch(x){}
   setTimeout(()=>{close();b&&!b.disabled&&b.click()},700)}
  else{ov.querySelector('b').textContent='잘 못 알아들었어요';ov.querySelector('p').textContent='보기 이름을 또박또박, 아니면 "1번, 2번"처럼 번호로 말씀해 주세요';ov.querySelector('.ring2').textContent='🤔';
   const x=ov.querySelector('.x');x.textContent='🎤 다시 말하기';x.onclick=listen;try{window.ev&&ev('voice_miss')}catch(y){}}};
 rec.onerror=e=>{if(!ov)return;const msg=e.error==='not-allowed'||e.error==='service-not-allowed'?'마이크 사용을 허락해 주셔야 말로 대답할 수 있어요':e.error==='no-speech'?'목소리가 안 들렸어요. 조금 더 크게 말씀해 주세요':'잠시 뒤 다시 눌러 주세요';
  ov.querySelector('b').textContent='다시 해 볼까요';ov.querySelector('p').textContent=msg;ov.querySelector('.ring2').textContent='🎤';const x=ov.querySelector('.x');x.textContent='🎤 다시 말하기';x.onclick=listen;done=true};
 rec.onend=()=>{document.querySelectorAll('.vbar .mic').forEach(b=>b.classList.remove('on'));if(!done&&ov){ov.querySelector('b').textContent='목소리가 안 들렸어요';const x=ov.querySelector('.x');x.textContent='🎤 다시 말하기';x.onclick=listen}};
 try{rec.start()}catch(e){close()}}
function bar(){const o=document.querySelector('.opts');if(!o)return;const live=opts().some(b=>!b.disabled);let v=o.nextElementSibling&&o.nextElementSibling.classList.contains('vbar')?o.nextElementSibling:null;
 if(!live){v&&v.remove();return}if(v)return;
 v=document.createElement('div');v.className='vbar'+(SR?'':' one');
 v.innerHTML='<button type="button" class="rd">🔊 읽어 주기</button>'+(SR?'<button type="button" class="mic">🎤 말로 대답</button>':'');
 v.querySelector('.rd').onclick=()=>window.speak&&speak();if(SR)v.querySelector('.mic').onclick=listen;o.after(v)}
new MutationObserver(()=>{clearTimeout(bar._t);bar._t=setTimeout(bar,30)}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['disabled','class']});
document.addEventListener('DOMContentLoaded',bar);setTimeout(bar,300);
})();