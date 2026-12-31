// Five merged pull requests: the text, the small pictures on the sheets, and the before and after views.
// build.js reads PULLS from this file, so the page, the search data and the text profile say the same thing.
const PULLS=[
{k:'swipe',n:'StellarSwipe',u:'https://github.com/AgesEmpire/StellarSwipe-Backends/pull/1393',d:'18 October 2026',t:'TypeScript and Postgres',p:'A crash sends a long job back to the start.',s:'After a crash, the job carries on.',
 what:'Made a long re-index job save its place after every batch, so a crash does not send it back to the start. It also reports every record that failed, and stops one event sending two notifications.',
 before:'The job only kept its place in memory. If the server stopped at record 600, the next run started again from 0.',
 after:'After every 100 records the job writes its place to a Postgres table. The next run reads that table and carries on.',
 how:['Read the next 100 records.','Write "600 of 1,000" to the checkpoint table.','On a new start, look up the last place. If the number of records has changed, start from 0 to be safe.'],
 limit:'The command reads each batch, but it does not write it to the search index yet. That gap was there before my change, and I did not close it.',
 arch:[['Command','Someone starts the job'],['Batches','Read 100 records at a time'],['Checkpoint table','Postgres keeps the last place',1],['Next run','Starts from the last place',1]]},
{k:'vault',n:'VaultDAO',u:'https://github.com/NovaGrids/VaultDAO/pull/111',d:'23 February 2026',t:'TypeScript and React',p:'The charts only show past spending.',s:'A forecast, and alerts for odd payments.',
 what:'Built spending forecasts with a likely range, and alerts for unusual amounts, busy periods and new recipients.',
 before:'The analytics page showed charts of past spending. It could not say what came next, or point out a strange payment.',
 after:'A new tab draws a trend line into the coming days with a likely range, and lists the payments that look unusual.',
 how:['Add up the spending for each day.','Fit a straight line through the days and extend it. The range is 1.96 standard deviations each way.','Flag a payment that is more than 2 standard deviations from the average, and any new recipient.'],
 limit:'A straight line misses weekly patterns. The project has since replaced this tab with a simpler one.',
 arch:[['Payments','Past payments from the vault'],['Daily totals','One number for each day',1],['Forecast','Straight line and range',1],['Alerts','Unusual amount, timing or recipient',1],['Analytics page','What the team sees']]},
{k:'box',n:'Boxmeout',u:'https://github.com/Netwalls/BOXMEOUT_STELLA/pull/32',d:'21 January 2026',t:'TypeScript and Postgres',p:'Nothing can be saved. There is no database.',s:'Three steps, saved together or not at all.',
 what:'Designed the first Postgres database: 12 tables, transactions that undo themselves on failure, and 38 tests.',
 before:'The server files for markets and users were lists of TODO notes. There was no database, so nothing could be saved.',
 after:'Twelve Postgres tables hold users, markets and predictions. The three steps of a prediction are saved together, or not at all.',
 how:['Check the market is open and the player has enough money.','In one transaction: save the prediction, take the money, update the market.','If any step fails, Postgres undoes all of them.'],
 limit:'The project restarted its code in April 2026, so this version of the database is no longer the one in use.',
 arch:[['Player','Makes a prediction'],['Services','Check the rules',1],['Repositories','One place for each kind of query',1],['Transaction','All steps, or none',1],['Postgres','12 tables',1]]},
{k:'predifi',n:'PrediFi',u:'https://github.com/Web3Novalabs/predifi/pull/1416',d:'26 July 2026',t:'Rust and Postgres',p:'A search can mean checking every pool.',s:'Quick lookups, and a reward paid only once.',
 what:'Added Postgres tables and indexes for faster queries, and a payout step that cannot pay the same reward twice.',
 before:'Common searches had no index to use, so Postgres could have to check every pool. People who created pools got no reward.',
 after:'Indexes lead straight to the matching pools. A pool creator can be paid a share of the fee, once.',
 how:['Add indexes that match the filters and sort orders people use most.','Work out the reward as a share of the fee.','Update the pool only "where not already paid". A second request changes nothing, even at the same moment.'],
 limit:'The step records the reward in the database. It does not move money itself. I did not measure how much faster the queries became.',
 arch:[['Request','Find pools, or pay a reward'],['Rust API','Checks the request'],['Indexes','Point to the matching rows',1],['Paid once check','Update only if not paid',1],['Postgres','Pools and rewards']]},
{k:'xelma',n:'Xelma',u:'https://github.com/TevaLabs/Xelma-Blockchain/pull/55',d:'25 February 2026',t:'Rust',p:'An old price can decide who wins.',s:'Old or wrong prices are turned away.',
 what:'Made the system check incoming price data, and reject it when it is more than 5 minutes old or belongs to the wrong round.',
 before:'The contract took a price and nothing else. An old price, or one from another round, could decide who won.',
 after:'A price now arrives with its time and its round. The contract checks both before anyone is paid.',
 how:['Send the price, the time and the round number together.','Reject it if the round number does not match.','Reject it if it is more than 300 seconds old.'],
 limit:'It checks the age and the round. It cannot tell whether the price itself is right.',
 arch:[['Price source','Sends the price'],['Data packet','Price, time and round',1],['Round check','Is it for this round?',1],['Age check','5 minutes or less?',1],['Payout','Winners are paid']]}];

if(typeof document!=='undefined'){
const D=window.DEMOS,$=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,num=v=>Math.round(v).toLocaleString('en-GB');
const both=(ctl,note)=>`<div class="ct">${ctl}</div><div class="ba"><section class="b"><h4>Before</h4><div class="x"></div></section><section class="a"><h4>After</h4><div class="y"></div></section></div><p class="nt">${note}</p>`;
const says=(c,b,t='')=>`<div class="vd ${c}" aria-live="polite"><b>${b}</b>${t}</div>`,SIM='Simulation of my change, sample data';

// A job of 1,000 records that you can crash
D['pr-swipe']={l:SIM,t:'Start the job, crash it, then start it again.',m(r,o,ctx){
  r.innerHTML=both('<div class="bt"><button type="button" class="go">Start the job</button><button type="button" class="rs">Reset</button></div>','Both sides do the same work and crash at the same moment.');
  const q=s=>r.querySelector(s);let a,b,ra,rb,on,hit,run=0;
  const bar=(v,from)=>`<div class="bar" role="img" aria-label="${v} of 10 batches done">${Array.from({length:10},(_,i)=>`<i class="${i<v?(i<from?'old':'on'):''}"></i>`).join('')}</div>`;
  const draw=()=>{const end=x=>x===10;q('.x').innerHTML=bar(a,0)+says(end(a)?'mid':hit&&!on?'no':'',end(a)?'Finished':hit&&!on?'Place lost':on?'Working':'Ready',`${num(ra*100)} records read so far`);q('.y').innerHTML=bar(b,hit)+says(end(b)?'yes':hit&&!on?'yes':'',end(b)?'Finished':hit&&!on?`Saved at ${num(b*100)}`:on?'Working':'Ready',`${num(rb*100)} records read so far`);
    q('.go').textContent=on?'Crash the server':hit&&!(end(a)&&end(b))?'Start it again':end(a)&&end(b)?'Run it once more':'Start the job'};
  const reset=()=>{run++;a=b=ra=rb=hit=0;on=false;draw()},step=id=>ctx.later(()=>{if(id!==run||!on)return;if(a<10){a++;ra++}if(b<10){b++;rb++}if(a===10&&b===10)on=false;draw();if(on)step(id)},calm?60:330);
  q('.go').onclick=()=>{if(on){on=false;run++;hit=b;a=0;draw();return}if(a===10&&b===10)reset();on=true;draw();step(++run)};q('.rs').onclick=reset;reset();return{draw}}};

// The same sums as the pull request: straight line, 1.96 standard deviations, and a limit of 2 for alerts
D['pr-vault']={l:SIM,t:'Move the slider to make the last payment bigger.',m(r){
  const P=[420,460,440,510,480,530,500,470,540,520,560,530,580];let v=560,nw=false;
  r.innerHTML=both('<label>Last payment: $<output></output><input type="range" min="100" max="2500" step="20" value="560"></label><div class="bt"><button type="button" class="nw" aria-pressed="false">Pay someone new</button></div>','Fourteen sample payments, one a day. The dotted part is the forecast for the next 7 days.');
  const q=s=>r.querySelector(s),W=420,H=190;
  const draw=()=>{const A=[...P,v],n=A.length,x=A.map((_,i)=>i),S=a=>a.reduce((p,c)=>p+c,0),mx=S(x)/n,my=S(A)/n,k=S(x.map((c,i)=>(c-mx)*(A[i]-my)))/S(x.map(c=>(c-mx)**2)),c0=my-k*mx,sd=Math.sqrt(S(A.map((y,i)=>(y-(k*i+c0))**2))/n),sa=Math.sqrt(S(A.map(y=>(y-my)**2))/n),bad=A.map(y=>sa>0&&Math.abs(y-my)/sa>2);
    const F=[1,2,3,4,5,6,7].map(i=>{const p=k*(n-1+i)+c0;return[n-1+i,Math.max(0,p),Math.max(0,p-1.96*sd),p+1.96*sd]}),top=Math.max(900,...A,...F.map(f=>f[3]))*1.06,X=i=>14+i*(W-28)/20,Y=t=>H-22-(H-34)*t/top,path=a=>'M'+a.map(p=>p.map(z=>z.toFixed(1)).join(' ')).join('L');
    const line=`<path d="${path(A.map((y,i)=>[X(i),Y(y)]))}" fill="none" stroke="var(--ind)" stroke-width="3" stroke-linejoin="round"/>`,ax=`<path d="M0 ${H-22}H${W}" stroke="var(--rule)"/><text x="14" y="${H-4}">Day 1</text><text x="${X(13)}" y="${H-4}" text-anchor="middle">Day 14</text>`,svg=t=>`<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${ax}${t}</svg>`;
    const AL=[];A.forEach((y,i)=>{if(bad[i])AL.push(`Day ${i+1}: $${num(y)} is unusual`)});if(nw)AL.push('New recipient');
    q('output').textContent=num(v);q('.x').innerHTML=svg(line)+says('','A chart of the past','No forecast and no alerts.');
    q('.y').innerHTML=svg(`<path d="${path([...F.map(f=>[X(f[0]),Y(f[3])]),...F.slice().reverse().map(f=>[X(f[0]),Y(f[2])])])}Z" fill="var(--ind)" opacity=".16"/><path d="${path([[X(13),Y(k*13+c0)],...F.map(f=>[X(f[0]),Y(f[1])])])}" fill="none" stroke="var(--ind)" stroke-width="3" stroke-dasharray="3 6"/>${line}${A.map((y,i)=>bad[i]?`<circle cx="${X(i)}" cy="${Y(y)}" r="8" fill="var(--hot)" stroke="#fff" stroke-width="2"/>`:'').join('')}<text x="${W-6}" y="${H-4}" text-anchor="end">Forecast</text>`)+says(AL.length?'no':'yes',AL.length?AL.join('. '):'Nothing unusual',`In 7 days: about $${num(F[6][1])}, likely $${num(F[6][2])} to $${num(F[6][3])}.`)};
  q('input').oninput=e=>{v=+e.target.value;draw()};q('.nw').onclick=e=>{nw=!nw;e.currentTarget.setAttribute('aria-pressed',nw);draw()};draw();return{draw}}};

// One prediction is three writes
D['pr-box']={l:SIM,t:'Make a prediction, then try one that crashes halfway.',m(r,o,ctx){
  r.innerHTML=both('<div class="bt"><button type="button" class="go">Predict with $20</button><button type="button" class="cr">Predict, but crash halfway</button><button type="button" class="rs">Reset</button></div>','A player starts with $100. One prediction has to change three things.');
  const q=s=>r.querySelector(s),L=['Save the prediction','Take $20 from the player','Add $20 to the market'];let done,st,mode,msg,bad,run=0,tried;
  const tb=S=>`<table class="tb"><tr><th>Stored</th><th>Value</th></tr>${S.map(a=>`<tr><td>${a[0]}</td><td>${a[1]}</td></tr>`).join('')}</table>`;
  const draw=()=>{q('.x').innerHTML=`<ul class="st3">${L.map(l=>`<li>TODO: ${l.toLowerCase()}</li>`).join('')}</ul>`+tb([['Predictions','none'],['Player balance','none'],['Market total','none']])+says(tried?'no':'',tried?'Nothing was saved':'No database',tried?'There is nowhere to put it.':'The files only had notes.');
    q('.y').innerHTML=`<ul class="st3">${L.map((l,i)=>`<li class="${mode==='undo'?'un':i<st?'ok':''}">${l}</li>`).join('')}</ul>`+tb([['Predictions',done?1:0],['Player balance','$'+(done?80:100)],['Market total','$'+(done?20:0)]])+says(bad?'mid':done?'yes':'',msg[0],msg[1]);r.querySelectorAll('.go,.cr').forEach(b=>b.disabled=mode==='run')};
  const reset=()=>{run++;done=false;st=0;mode='';bad=false;tried=false;msg=['Ready','Twelve tables are waiting.'];draw()};
  const go=crash=>{const id=++run;tried=true;if(done){bad=true;msg=['Not allowed','This player already has a prediction in this market.'];draw();return}st=0;bad=false;mode='run';msg=['Saving','Nothing counts until all three are done.'];draw();const T=calm?40:520,nx=()=>ctx.later(()=>{if(id!==run)return;if(crash&&st===2){mode='undo';bad=true;st=0;msg=['Crashed, so all undone','The player still has $100.'];draw();return}st++;if(st===3){mode='';done=true;msg=['All three saved','They were saved together.'];draw();return}draw();nx()},T);nx()};
  q('.go').onclick=()=>go(false);q('.cr').onclick=()=>go(true);q('.rs').onclick=reset;reset();return{draw}}};

// 120 pools: every row, or only the ones the index points to
D['pr-predifi']={l:SIM,t:'Find the open football pools, then pay the reward twice.',m(r,o,ctx){
  r.innerHTML=both('<div class="bt"><button type="button" class="go">Find open football pools</button><button type="button" class="pay">Pay the creator</button><button type="button" class="rs">Reset</button></div>','120 sample pools, 6 of them open football pools. The sample pool holds $10,000, the fee is 2%, and the creator gets 5% of the fee.');
  const q=s=>r.querySelector(s),hit=new Set([9,31,52,74,88,113]),H=[...hit];let a,b,pay,run=0,look;
  const dots=f=>`<div class="dots" aria-hidden="true">${Array.from({length:120},(_,i)=>`<i class="${f(i)}"></i>`).join('')}</div>`;
  const draw=()=>{q('.x').innerHTML=dots(i=>i<a?(hit.has(i)?'dh':'dq'):'')+says(a===120?'mid':'',`${a} pools checked`,pay?'There was no reward for creators.':a===120?'It found 6 by checking all of them.':'No index for this search.');
    q('.y').innerHTML=dots(i=>H.indexOf(i)>-1&&H.indexOf(i)<b?'dh':'')+says(pay>1?'mid':b===6||pay?'yes':'',pay>1?'Already paid':pay?'Paid $10':`${b} pools checked`,pay>1?'The second request changed nothing.':pay?'The pool is now marked as paid.':b===6?'The index led straight to all 6.':'An index is ready.');q('.pay').textContent=pay?'Pay the creator again':'Pay the creator'};
  const reset=()=>{run++;a=b=pay=0;draw()};q('.go').onclick=()=>{const id=++run;a=b=pay=0;draw();const f=()=>ctx.later(()=>{if(id!==run)return;a=Math.min(120,a+(calm?120:5));b=Math.min(6,b+(calm?6:1));draw();if(a<120)f()},60);f()};q('.pay').onclick=()=>{run++;pay++;draw()};q('.rs').onclick=reset;reset();return{draw}}};

// The two checks, in the same order as the contract
D['pr-xelma']={l:SIM,t:'Make the price older, or send it from the last round.',m(r){
  let m=2,old=false;r.innerHTML=both('<label>Age of the price: <output></output><input type="range" min="0" max="15" step="0.5" value="2"></label><div class="sg" role="group" aria-label="Which round the price is for"><button type="button" aria-pressed="true">This round</button><button type="button" aria-pressed="false">Last round</button></div>','The same price goes to both sides.');
  const q=s=>r.querySelector(s),B=r.querySelectorAll('.sg button'),age=()=>{const s=m*60;return`${Math.floor(s/60)} min${s%60?` ${s%60} sec`:''}`};
  const gate=(L,ok)=>`<div class="gt ${ok?'ok':'no'}"><span class="gp">Price</span>${L.map(l=>`<span class="ck ${l[1]===null?'':l[1]?'y':'n'}">${l[0]}</span>`).join('')}<span class="gz">Payout</span></div>`;
  const draw=()=>{q('output').textContent=age();const late=m*60>300,wrong=old||late;q('.x').innerHTML=gate([],1)+says(wrong?'no':'',wrong?'Accepted anyway':'Accepted',wrong?`Winners are decided with ${old?'a price from the last round':'an old price'}.`:'Nothing was checked, but this one is fine.');
    q('.y').innerHTML=gate([['Round',!old],['Age',old?null:!late]],!wrong)+says(wrong?'mid':'yes',wrong?'Rejected':'Accepted',old?'It belongs to another round.':late?'It is more than 5 minutes old.':'Right round, and fresh enough.')};
  q('input').oninput=e=>{m=+e.target.value;draw()};B.forEach((b,i)=>b.onclick=()=>{old=!!i;B.forEach((c,j)=>c.setAttribute('aria-pressed',i===j));draw()});draw();return{draw}}};

// The full story opens in the same window as the projects
const dlg=$('dlg');let at=0;
const openPull=i=>{at=(i+PULLS.length)%PULLS.length;const p=PULLS[at],row=(a,b)=>`<dt>${a}</dt><dd>${b}</dd>`;$('dt').textContent=`${p.t}, merged ${p.d}`;$('dn').textContent=p.n;
  $('dd').innerHTML=row('What I did',p.what)+row('Before',p.before)+row('After',p.after)+row('How it works',`<ol class="hw">${p.how.map(x=>`<li>${x}</li>`).join('')}</ol>`)+row('Architecture',`<ol class="arc">${p.arch.map(a=>`<li class="${a[2]?'me':''}"><b>${a[0]}</b>${a[1]}</li>`).join('')}</ol><p class="ak">Blue parts are what I added.</p>`)+row('Limit',p.limit);
  $('dl').innerHTML=`<a class="btn on" href="${p.u}" target="_blank" rel="noopener">See the pull request</a>`;if(!dlg.open)dlg.showModal();dlg.nav=d=>openPull(at+d);dlg.scrollTop=0;mountDemo($('di'),'pr-'+p.k)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-pull]');if(b&&!(e.ctrlKey||e.metaKey||e.shiftKey)){e.preventDefault();openPull(PULLS.findIndex(p=>p.k===b.dataset.pull))}});

// Wide screens: loose sheets that line up as you scroll. Phones and tablets: a deck, one big card at a time.
// With reduced motion the sheets are a plain grid that shows the merged side.
const wk=$('pulls'),dk=$('pdk'),C=[...dk.querySelectorAll('.pc')],N=C.length,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>x*x*(3-2*x),R=[[0,.1,-7],[.24,.75,5],[.5,.05,-4],[.75,.8,6],[1,.2,8]],dots=$('pdots');let W,H,w,h,deck,P=-1,ph='',raf=0;
if(calm){C.forEach(c=>c.classList.add('in'));$('ph').textContent='Merged.';$('pp').textContent='Open any sheet to see it before and after.'}else{
const span=()=>wk.offsetHeight-innerHeight,to=f=>scrollTo({top:wk.offsetTop+span()*f}),say=(a,b)=>{if(ph!==a+b){ph=a+b;$('ph').textContent=a;$('pp').textContent=b}};
const lay=()=>{deck=innerWidth<1100||innerHeight<560;wk.className=deck?'deck':'row';W=dk.clientWidth;H=dk.clientHeight;w=deck?W:(W-14*(N-1))/N;h=deck?H:Math.min(H-8,w*2.05);wk.classList.toggle('flatc',deck&&w>h*1.25&&w>440);dk.style.setProperty('--w',w+'px');dk.style.setProperty('--h',h+'px');C.forEach((c,i)=>c.style.zIndex=deck?N-i:'')};
const row=p=>{C.forEach((c,i)=>{const e=ease(cl((p-.1-i*.07)/.36)),x=R[i][0]*(W-w),y=R[i][1]*Math.max(24,H-h);c.style.transform=`translate(${(x+(i*(w+14)-x)*e).toFixed(1)}px,${(y*(1-e)).toFixed(1)}px) rotate(${(R[i][2]*(1-e)).toFixed(2)}deg)`;c.classList.toggle('in',e>.98)});say(...p<.2?['Before the merge.','Five problems in open source projects. Keep scrolling.']:p<.72?['Merging.','My pull requests are going in.']:['Merged.','Click any sheet to see how it works.'])};
const deal=p=>{const t=Math.min(p*N,N-.001),i=Math.floor(t),l=t-i,out=i<N-1?ease(cl((l-.74)/.26)):0;C.forEach((c,j)=>{const d=j-i-out,side=j%2?1:-1;c.style.transform=j<i||j===i&&out?`translate(${(side*(j<i?1:out)*(W+90)).toFixed(1)}px,${(-(j<i?1:out)*30).toFixed(1)}px) rotate(${(side*(j<i?1:out)*14).toFixed(2)}deg)`:`translateY(${(Math.max(0,Math.min(d,2))*9).toFixed(1)}px) rotate(${(side*Math.min(Math.max(d,0),1)*1.8).toFixed(2)}deg) scale(${(1-Math.max(0,Math.min(d,2))*.035).toFixed(3)})`;c.classList.toggle('in',j<i||j===i&&l>.34)});
  [...dots.children].forEach((b,j)=>b.setAttribute('aria-current',j===i));say(l>.34?'Merged.':'Before the merge.',l>.34?'Tap the card to see how it works.':`Problem ${i+1} of ${N}. Keep scrolling.`)};
const put=p=>deck?deal(p):row(p),goal=()=>cl((scrollY-wk.offsetTop)/span()),tick=()=>{const g=goal(),d=g-P;P=P<0||Math.abs(d)<.0006?g:P+d*(deck?.3:.2);put(P);raf=P!==g?requestAnimationFrame(tick):0};
dots.innerHTML=PULLS.map(p=>`<button type="button" aria-label="Go to ${p.n}"></button>`).join('');[...dots.children].forEach((b,j)=>b.onclick=()=>to((j+.1)/N));
let near=false;new IntersectionObserver(e=>{near=e[e.length-1].isIntersecting;if(near&&!raf)raf=requestAnimationFrame(tick)},{rootMargin:'200px'}).observe(wk);
addEventListener('scroll',()=>{if(near&&!raf)raf=requestAnimationFrame(tick)},{passive:true});const all=()=>{lay();P=goal();put(P)};all();let lw=innerWidth,lh=innerHeight;addEventListener('resize',()=>{if(innerWidth!==lw||Math.abs(innerHeight-lh)>140||!matchMedia('(pointer:coarse)').matches){lw=innerWidth;lh=innerHeight;all()}});
C.forEach((c,j)=>c.addEventListener('focus',()=>{if(!c.matches(':focus-visible'))return;if(deck)to((j+.55)/N);else if(goal()<.7)to(.95)}));
}
}
