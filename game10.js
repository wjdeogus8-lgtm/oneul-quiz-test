
QS.forEach(q=>{q.head='<span class="tag">'+STAGE[q.s]+'</span>'+q.head});
function goHome(){location.href='home.html'+(TEST?'?test=1':'')}
function kstD(){return new Date(Date.now()+9*3600e3).toISOString().slice(0,10)}
function drawProg(){$('fire').textContent='🔥 '+(st.streak||0);$('ts').textContent=(function(){const d=new Date(Date.now()+9*3600e3);return (d.getUTCMonth()+1)+'월 '+d.getUTCDate()+'일 '+'일월화수목금토'[d.getUTCDay()]+'요일'})();
 if(cur.end&&!RM){$('prog').innerHTML='';return}
 if(RM){$('prog').innerHTML='<div class="lb"><span>🔁 틀린 문제 다시 풀기</span><b>'+(RM.pos+1)+' / '+RM.list.length+'</b></div><div class="rnote">점수는 그대로예요. 복습해 봐요 💪</div>';return}
 const q=QS[qi];$('prog').innerHTML='<div class="lb"><span>'+(qi+1)+' / '+N+' 문제</span><b>'+STAGE[q.s]+'</b></div><div class="seg">'+QS.map((x,i)=>'<i class="'+(i<cur.a.length?(cur.a[i]===x.ans?'ok':'bad'):(i===qi?'now':''))+'"></i>').join('')+'</div>'}
const _render=render;render=function(){_render();drawProg()};
const _rr=rrender;rrender=function(){_rr();drawProg()};

/* 틀린 문제 다시 풀기: 복습만, 점수는 처음 점수 */
function FX(){return cur.fix||(cur.fix=[])}
function wrongLeft(){return QS.map((q,i)=>i).filter(i=>cur.a[i]!==QS[i].ans&&!FX().includes(i))}
startRetry=function(){const w=wrongLeft();if(!w.length)return;RM={list:w,pos:0,a:[]};$('done').classList.add('hide');$('play').classList.remove('hide');rrender();window.scrollTo({top:0})};
const _rpick=rpick;rpick=function(j){const i=RM.list[RM.pos];const first=!(RM.a.length>RM.pos);const ok=first&&j===QS[i].ans;_rpick(j);if(ok&&!FX().includes(i)){FX().push(i);st.days[SK]=cur;save()}drawProg()};
marks=function(h){return cur.a.map((a,i)=>{const m=a===QS[i].ans?'🟩':FX().includes(i)?'🟨':'🟥';return h?'<span style="animation-delay:'+(0.3+i*0.15)+'s">'+m+'</span>':m}).join('')};
function tabSw(i){document.querySelectorAll('.tabs button').forEach((b,k)=>b.classList.toggle('on',k===i));document.querySelectorAll('.panel').forEach((p,k)=>p.classList.toggle('hide',k!==i))}
renderDone=function(){if(SK===String(TODAY)){try{localStorage.setItem('qd_'+GAME.id+(TEST?'t':''),kstD())}catch(e){}try{if(!TEST||!qp.get('day'))QRANK.save(GAME.id,sc())}catch(e){}}const d=$('done');d.classList.remove('hide');$('prog').innerHTML='';
 const n=sc(),f=FX().filter(i=>cur.a[i]!==QS[i].ans).length,tot=n,[ic,gt]=grade(n),wrong=wrongLeft().length;
 const vs=DARE?'<div class="vs3"><div>나<b>'+n+'</b></div><div>vs</div><div>'+esc(DARE.n)+'<b>'+DARE.s+'</b></div></div><div class="gr">'+(n>DARE.s?'🎉 제가 이겼어요!':n<DARE.s?'😅 '+esc(DARE.n)+'님 승!':'🤝 무승부!')+'</div>':'';
 const WHO=['엄마','아빠','큰딸','작은딸','아들','며느리','손주'];const me=st.me||'';
 const dareBox=DARE?'<button class="btn kakao" onclick="sendBack()">💬 '+esc(DARE.n)+'님께 결과 보내기</button>'
  :'<div style="font-size:20px;font-weight:900;margin-top:18px">👵 가족은 몇 개 맞힐까요?</div><div style="font-size:17px;color:var(--sub);margin-top:4px">나는 누구인지 골라 주세요</div><div class="chips">'+WHO.map(w=>'<button type="button" class="'+(me===w?'on':'')+'" onclick="pickMe(this,\''+w+'\')">'+w+'</button>').join('')+'<button type="button" onclick="pickMe(this,\'\')">직접 쓰기</button></div><input id="me" class="me-in'+(me&&!WHO.includes(me)?' show':'')+'" maxlength="10" placeholder="이름 쓰기 (예: 김순자)" value="'+esc(me)+'"><button class="btn kakao" onclick="sendDare()">💌 카톡으로 도전장 보내기</button>';
 d.innerHTML='<div class="sum"><div class="gr">'+ic+' '+gt+'</div><div class="ring" style="--p:'+Math.round(tot/N*100)+'"><div><b>'+tot+'</b><small>/ '+N+' 맞힘</small></div></div>'+(f?'<div class="fixl">다시 풀어 맞힌 '+f+'개는 점수에 안 들어가요</div>':'')+'<div class="mk marks">'+marks(1)+'</div>'+vs
 +(SK===String(TODAY)&&window.QFLOW?QFLOW.html(GAME.id):'')
 +(wrong?'<button class="btn re" onclick="startRetry()">🔁 틀린 문제 다시 풀기 ('+wrong+'개)</button>':(f?'<div class="fixok">✅ 틀린 문제까지 다 풀었어요!</div>':''))
 +(DARE?dareBox:(window.QRANK&&SK===String(TODAY)?QRANK.boxHTML():''))+'</div>'
 +'<button class="home-link" onclick="goHome()">🏠 처음 화면으로</button>'
 +peekHTML()+'<div class="tmr">내일 새 문제까지<b id="cd"></b></div>'
 +'<div class="tabs"><button class="on" onclick="tabSw(0)">📅 출석</button><button onclick="tabSw(1)">'+GAME.dex+'</button><button onclick="tabSw(2)">🎖 배지</button></div>'
 +'<div class="panel">'+(SK===String(TODAY)?attHTML()+'<div style="text-align:center"><span class="frz">🧊 쉬는 날 지킴이 '+(st.freeze==null?2:st.freeze)+'개</span></div>':'<div class="att">도전 판은 출석에 들어가지 않아요</div>')+'</div><div class="panel hide">'+dexHTML()+'</div><div class="panel hide">'+achHTML()+'</div>'
 +'<details class="rev"><summary>오늘 문제·정답 다시 보기</summary><ol>'+QS.map((q,i)=>'<li>'+(cur.a[i]===q.ans?'⭕':FX().includes(i)?'🔁':'❌')+' '+q.rev+'</li>').join('')+'</ol></details>'
 +'<a class="lib" href="'+LIB+'" target="_blank" rel="noopener" onclick="ev(\'lib\')"><b>'+GAME.lib+'</b><br>잠들기 전 듣는 야담, 등불 도서관에서 들어 보세요 ›</a>'
 +(TEST?'<a class="tbtn" href="?test=1&day='+(DAY+1)+'">시험용: 내일 문제 ›</a><a class="tbtn" href="#" onclick="localStorage.removeItem(KEY);location.reload();return false">시험용: 기록 지우기</a>':'');
 drawProg();tick();try{markWin()}catch(e){}};
function pickMe(b,w){document.querySelectorAll('.chips button').forEach(x=>x.classList.toggle('on',x===b));const i=$('me');if(w){i.value=w;i.classList.remove('show');st.me=w;save()}else{i.value='';i.classList.add('show');i.focus()}}
(function(){const tb=toggleBig;toggleBig=function(){tb();const b=$('bigBtn2');if(b)b.textContent=document.body.classList.contains('big')?'글자 작게':'글자 크게'};const b=$('bigBtn2');if(b)b.textContent=document.body.classList.contains('big')?'글자 작게':'글자 크게'})();
document.querySelector('#tt').firstChild.nodeValue=GAME.title;if(cur.end&&!RM)renderDone();else render();drawProg();

(function(){const _dareT=dareText;dareText=function(){let t=_dareT();const m=st.me||'';if(m){const c=m.charCodeAt(m.length-1);const has=c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28!==0;t=t.replace(m+'는 ',m+(has?'은 ':'는 '))}return t}})();