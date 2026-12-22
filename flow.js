/* 오늘의 문제 · 다음 판 이어 풀기 (세 판 공통) */
window.QFLOW=(function(){
const T=new URLSearchParams(location.search).get('test')==='1'?'t':'';
const G=[['ym','🏮','오늘의 옛날 말','옛 물건 그림·옛말 6문제','yetmal-v3.html'],['tr','🎵','오늘의 트로트','가수·제목 맞히기 6문제','trot-v3.html'],['sd','📜','오늘의 속담','빈칸 채우기 6문제','sokdam-v3.html']];
const today=()=>new Date(Date.now()+9*3600e3).toISOString().slice(0,10);
const done=k=>{try{return localStorage.getItem('qd_'+k+T)===today()}catch(e){return false}};
function html(cur){const n=G.filter(g=>done(g[0])||g[0]===cur).length;const i=G.findIndex(g=>g[0]===cur);
 const nx=[...G.slice(i+1),...G.slice(0,i)].find(g=>!done(g[0])&&g[0]!==cur);
 const dots='<div class="qf-dots">'+G.map(g=>'<span class="'+((done(g[0])||g[0]===cur)?'on':'')+'">'+((done(g[0])||g[0]===cur)?'✓ ':'')+g[2].replace('오늘의 ','')+'</span>').join('')+'</div>';
 if(!nx)return '<div class="qf all">'+dots+'<b>🎉 오늘 세 판 다 푸셨어요!</b><small>내일 0시에 새 문제가 열려요</small></div>';
 return '<div class="qf">'+dots+'<div class="qf-t">오늘 '+n+' / 3판 · 다음 판도 이어서 풀어요</div><a class="qf-go" href="'+nx[4]+(T?'?test=1':'')+'" onclick="try{ev(\'next_game\',{to:\''+nx[0]+'\'})}catch(e){}"><span class="ic">'+nx[1]+'</span><span><b>▶ '+nx[2].replace('오늘의 ','')+' 풀기</b><small>'+nx[3]+'</small></span></a></div>'}
return {html,done};})();
/* 가족 순위 (세 판 합계, 처음 점수) - 서버 없이 링크로 이어 붙이기 */
window.QRANK=(function(){
const T=new URLSearchParams(location.search).get('test')==='1'?'t':'';
const qp=new URLSearchParams(location.search);
const START=Date.UTC(2026,11,22);
const dayN=()=>{const n=new Date(Date.now()+9*3600e3);return Math.floor((Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate())-START)/864e5)+1};
const ID=['ym','tr','sd'],NM={ym:'옛날 말',tr:'트로트',sd:'속담'};
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k+T))||d}catch(e){return d}};
const put=(k,v)=>{try{localStorage.setItem(k+T,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function scores(){const o=get('qs',{});return o.day===dayN()?o:{day:dayN()}}
function save(id,s){const o=scores();if(o[id]==null){o[id]=s;put('qs',o)}}
function mine(){const o=scores();const ids=ID.filter(i=>o[i]!=null);return {s:ids.reduce((a,i)=>a+o[i],0),c:ids.length,o}}
function me(){return get('qme','')||''}
function board(){const b=get('qboard',{});return b.day===dayN()?b.list:[]}
// 링크로 받은 순위 합치기
(function(){const r=qp.get('r'),rd=parseInt(qp.get('rd'));if(!r||rd!==dayN())return;const list=board();
 r.split('|').forEach(x=>{const p=x.split('~');const n=(p[0]||'').slice(0,10),s=parseInt(p[1]),c=parseInt(p[2])||3;if(!n||!(s>=0&&s<=18))return;const k=list.findIndex(y=>y[0]===n);if(k<0)list.push([n,s,c]);else if(c>list[k][2]||(c===list[k][2]&&s>list[k][1]))list[k]=[n,s,c]});
 put('qboard',{day:dayN(),list})})();
function rows(){const m=mine(),nm=me()||'나';let list=board().filter(x=>x[0]!==nm);if(m.c)list.push([nm,m.s,m.c,1]);
 list.sort((a,b)=>b[1]-a[1]);let rank=0,prev=-1;return list.map((x,i)=>{if(x[1]!==prev){rank=i+1;prev=x[1]}return {n:x[0],s:x[1],c:x[2],me:!!x[3],rank}})}
const MED=r=>r===1?'🥇':r===2?'🥈':r===3?'🥉':r+'위';
function tableHTML(){const R=rows();if(!R.length)return '';return '<div class="rk"><div class="rk-h">🏆 오늘 우리 가족 순위</div>'+R.map(x=>'<div class="rk-r r'+x.rank+(x.me?' me':'')+(x.rank<=3?' top':'')+'"><span class="m">'+MED(x.rank)+'</span><b>'+esc(x.n)+(x.me?' (나)':'')+'</b><span class="s">'+x.s+'점'+(x.c<3?' <small>'+x.c+'/3판</small>':'')+'</span></div>').join('')+'<div class="rk-f">세 판 18문제 중 처음에 맞힌 개수예요</div></div>'}
function link(){const R=rows().map(x=>x.n.replace(/[~|]/g,'')+'~'+x.s+'~'+x.c).join('|');const base=location.protocol==='file:'?'':location.origin+location.pathname.replace(/[^/]*$/,'')+'home.html';return base+'?rd='+dayN()+'&r='+encodeURIComponent(R)+(T?'&test=1':'')}
function text(){const R=rows();const d=new Date(Date.now()+9*3600e3);return '🏆 오늘의 문제 가족 순위 ('+(d.getUTCMonth()+1)+'월 '+d.getUTCDate()+'일)\n'+R.map(x=>MED(x.rank)+' '+x.n+' '+x.s+'점'+(x.c<3?'('+x.c+'/3판)':'')).join('\n')+'\n(세 판 18문제 중 처음 맞힌 개수)\n\n👇 나도 풀고 순위에 들어가기\n'+link()}
const WHO=['엄마','아빠','큰딸','작은딸','아들','며느리','사위','손주'];
function boxHTML(){const m=mine(),nm=me();const all=m.c===3;
 const chips='<div class="rk-who">'+(nm?'':'<div class="rk-q">순위에 쓸 이름을 골라 주세요</div>')+'<div class="chips">'+WHO.map(w=>'<button type="button" class="'+(nm===w?'on':'')+'" onclick="QRANK.pick(this,\''+w+'\')">'+w+'</button>').join('')+'<button type="button" onclick="QRANK.pick(this,\'\')">직접 쓰기</button></div><input id="rkme" class="me-in'+(nm&&!WHO.includes(nm)?' show':'')+'" maxlength="10" placeholder="이름 쓰기 (예: 순자)" value="'+esc(nm)+'" oninput="QRANK.setMe(this.value)"></div>';
 return '<div class="rkbox">'+tableHTML()+chips+(all?'<button class="btn kakao" onclick="QRANK.send()">🏆 가족방에 순위 올리기</button>':'<div class="rk-wait">세 판 다 풀면 <b>가족 순위</b>를 한 번에 올려요 ('+m.c+' / 3판)</div>')+'</div>'}
function pick(b,w){document.querySelectorAll('.rk-who .chips button').forEach(x=>x.classList.toggle('on',x===b));const i=document.getElementById('rkme');if(w){i.value=w;i.classList.remove('show');setMe(w);refresh()}else{i.value='';i.classList.add('show');i.focus()}}
function setMe(v){put('qme',String(v).trim().slice(0,10))}
function refresh(){const b=document.querySelector('.rkbox');if(b){const t=document.createElement('div');t.innerHTML=boxHTML();b.replaceWith(t.firstChild)}}
function send(){if(!me()){const i=document.getElementById('rkme');if(i){i.classList.add('show');i.focus()}try{toast('먼저 이름을 골라 주세요')}catch(e){}return}const t=text();try{ev&&ev('share',{to:'rank'})}catch(e){}
 try{if(navigator.share){navigator.share({text:t}).catch(()=>cp(t));return}}catch(e){}cp(t)}
function cp(t){try{navigator.clipboard.writeText(t).then(()=>{try{toast('복사했어요. 가족방에 붙여 넣으세요')}catch(e){alert('복사했어요. 가족방에 붙여 넣으세요')}})}catch(e){}}
return {save,mine,rows,boxHTML,tableHTML,pick,setMe,send,refresh,board,dayN};})();
