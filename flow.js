/* 오늘의 문제 · 다음 판 이어 풀기 (세 판 공통) */
window.QFLOW=(function(){
const T=new URLSearchParams(location.search).get('test')==='1'?'t':'';
const G=[['ym','🏮','오늘의 옛날 말','옛 물건 그림·옛말 6문제','yetmal-v3.html'],['tr','🎵','오늘의 트로트','가수·제목 맞히기 6문제','trot-v3.html'],['sd','📜','오늘의 속담','빈칸 한 문제','sokdam-v3.html']];
const today=()=>new Date(Date.now()+9*3600e3).toISOString().slice(0,10);
const done=k=>{try{return localStorage.getItem('qd_'+k+T)===today()}catch(e){return false}};
function html(cur){const n=G.filter(g=>done(g[0])||g[0]===cur).length;const i=G.findIndex(g=>g[0]===cur);
 const nx=[...G.slice(i+1),...G.slice(0,i)].find(g=>!done(g[0])&&g[0]!==cur);
 const dots='<div class="qf-dots">'+G.map(g=>'<span class="'+((done(g[0])||g[0]===cur)?'on':'')+'">'+((done(g[0])||g[0]===cur)?'✓ ':'')+g[2].replace('오늘의 ','')+'</span>').join('')+'</div>';
 if(!nx)return '<div class="qf all">'+dots+'<b>🎉 오늘 세 판 다 푸셨어요!</b><small>내일 0시에 새 문제가 열려요</small></div>';
 return '<div class="qf">'+dots+'<div class="qf-t">오늘 '+n+' / 3판 · 다음 판도 이어서 풀어요</div><a class="qf-go" href="'+nx[4]+(T?'?test=1':'')+'" onclick="try{ev(\'next_game\',{to:\''+nx[0]+'\'})}catch(e){}"><span class="ic">'+nx[1]+'</span><span><b>▶ '+nx[2].replace('오늘의 ','')+' 이어서 풀기</b><small>'+nx[3]+'</small></span></a></div>'}
return {html,done};})();