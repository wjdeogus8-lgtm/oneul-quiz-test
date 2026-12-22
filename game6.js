
QS.forEach(q=>{q.head='<span class="tag">'+STAGE[q.s]+'</span>'+q.head});
function goHome(){location.href='home.html'+(TEST?'?test=1':'')}
function kstD(){return new Date(Date.now()+9*3600e3).toISOString().slice(0,10)}
function drawProg(){$('fire').textContent='🔥 '+(st.streak||0);$('ts').textContent=(DARE?'도전 판 · ':'')+DAY+'번째 판';
 if(cur.end&&!RM){$('prog').innerHTML='';return}
 if(RM){$('prog').innerHTML='<div class="lb"><span>🔁 틀린 문제 다시 풀기</span><b>'+(RM.pos+1)+' / '+RM.list.length+'</b></div><div class="rnote">맞히면 결과에 바로 반영돼요 💪</div>';return}
 const q=QS[qi];$('prog').innerHTML='<div class="lb"><span>'+(qi+1)+' / 6 문제</span><b>'+STAGE[q.s]+'</b></div><div class="seg">'+QS.map((x,i)=>'<i class="'+(i<cur.a.length?(cur.a[i]===x.ans?'ok':'bad'):(i===qi?'now':''))+'"></i>').join('')+'</div>'}
const _render=render;render=function(){_render();drawProg()};
const _rr=rrender;rrender=function(){_rr();drawProg()};

/* 틀린 문제 다시 풀기: 맞히면 결과에 반영 (도전장 점수는 처음 점수) */
function FX(){return cur.fix||(cur.fix=[])}
function wrongLeft(){return QS.map((q,i)=>i).filter(i=>cur.a[i]!==QS[i].ans&&!FX().includes(i))}
startRetry=function(){const w=wrongLeft();if(!w.length)return;RM={list:w,pos:0,a:[]};$('done').classList.add('hide');$('play').classList.remove('hide');rrender();window.scrollTo({top:0})};
const _rpick=rpick;rpick=function(j){const i=RM.list[RM.pos];const first=!(RM.a.length>RM.pos);const ok=first&&j===QS[i].ans;_rpick(j);if(ok&&!FX().includes(i)){FX().push(i);st.days[SK]=cur;save()}drawProg()};
marks=function(h){return cur.a.map((a,i)=>{const m=a===QS[i].ans?'🟩':FX().includes(i)?'🟨':'🟥';return h?'<span style="animation-delay:'+(0.3+i*0.15)+'s">'+m+'</span>':m}).join('')};
function tabSw(i){document.querySelectorAll('.tabs button').forEach((b,k)=>b.classList.toggle('on',k===i));document.querySelectorAll('.panel').forEach((p,k)=>p.classList.toggle('hide',k!==i))}
renderDone=function(){if(SK===String(TODAY)){try{localStorage.setItem('qd_'+GAME.id+(TEST?'t':''),kstD())}catch(e){}}const d=$('done');d.classList.remove('hide');$('prog').innerHTML='';const n=sc(),f=FX().filter(i=>cur.a[i]!==QS[i].ans).length,tot=n+f,[ic,gt]=grade(tot),wrong=wrongLeft().length;
 const vs=DARE?'<div class="vs3"><div>나<b>'+n+'</b></div><div>vs</div><div>'+esc(DARE.n)+'<b>'+DARE.s+'</b></div></div><div class="gr">'+(n>DARE.s?'🎉 제가 이겼어요!':n<DARE.s?'😅 '+esc(DARE.n)+'님 승!':'🤝 무승부!')+'</div>':'';
 d.innerHTML='<div class="sum"><div class="gr">'+ic+' '+gt+'</div><div class="ring" style="--p:'+Math.round(tot/6*100)+'"><div><b>'+tot+'</b><small>/ 6 맞힘</small></div></div>'+(f?'<div class="fixl">처음 '+n+'개 + 다시 풀어 '+f+'개 💪</div>':'')+'<div class="mk marks">'+marks(1)+'</div>'+vs
 +(DARE?'<button class="btn kakao" onclick="sendBack()">💬 '+esc(DARE.n)+'님께 결과 보내기</button>':'<div style="font-size:19px;font-weight:800;margin-top:4px">👵 엄마·아빠는 몇 개 맞힐까요?</div><input id="me" maxlength="10" placeholder="내 이름 (예: 큰딸)" value="'+esc(st.me||'')+'"><button class="btn kakao" onclick="sendDare()">💌 카톡으로 도전장 보내기</button>')
 +(wrong?'<button class="btn re" onclick="startRetry()">🔁 틀린 문제 다시 풀기 ('+wrong+'개)</button>':(f?'<div class="fixok">✅ 틀린 문제까지 다 풀었어요!</div>':''))+(f&&!DARE?'<div class="fixs">도전장에는 처음 점수 '+n+'개로 보내져요 (공정하게)</div>':'')
 +'<div class="tmr">다음 판까지<b id="cd"></b></div></div>'
 +peekHTML()
 +'<div class="tabs"><button class="on" onclick="tabSw(0)">📅 출석</button><button onclick="tabSw(1)">'+GAME.dex+'</button><button onclick="tabSw(2)">🎖 배지</button></div>'
 +'<div class="panel">'+(SK===String(TODAY)?attHTML()+'<div style="text-align:center"><span class="frz">🧊 쉬는 날 지킴이 '+(st.freeze==null?2:st.freeze)+'개</span></div>':'<div class="att">도전 판은 출석에 들어가지 않아요</div>')+'</div><div class="panel hide">'+dexHTML()+'</div><div class="panel hide">'+achHTML()+'</div>'
 +'<details class="rev"><summary>오늘 문제·정답 다시 보기</summary><ol>'+QS.map((q,i)=>'<li>'+(cur.a[i]===q.ans?'⭕':FX().includes(i)?'🔁':'❌')+' '+q.rev+'</li>').join('')+'</ol></details>'
 +'<button class="btn ghost" onclick="goHome()">🏠 다른 문제 풀러 가기</button>'
 +'<a class="lib" href="'+LIB+'" target="_blank" rel="noopener" onclick="ev(\'lib\')"><b>'+GAME.lib+'</b><br>잠들기 전 듣는 야담, 등불 도서관에서 들어 보세요 ›</a>'
 +(TEST?'<a class="tbtn" href="?test=1&day='+(DAY+1)+'">시험용: 다음 판 ›</a><a class="tbtn" href="#" onclick="localStorage.removeItem(KEY);location.reload();return false">시험용: 기록 지우기</a>':'');
 drawProg();tick()};
document.querySelector('#tt').firstChild.nodeValue=GAME.title;if(cur.end&&!RM)renderDone();else render();drawProg();
