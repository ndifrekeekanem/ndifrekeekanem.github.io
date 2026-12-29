{
const $=id=>document.getElementById(id),NS='http://www.w3.org/2000/svg',root=document.documentElement,slow=root.classList.contains('slow'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(p,n,a,t)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(t!=null)e.textContent=t;p.append(e);return e};
const tip=$('tip'),show=(ev,t)=>{tip.textContent=t;tip.style.whiteSpace='pre-line';tip.style.display='block';const w=tip.offsetWidth;tip.style.left=Math.max(8,Math.min(innerWidth-w-8,ev.clientX+14))+'px';tip.style.top=Math.max(8,ev.clientY-tip.offsetHeight-12)+'px'},hide=()=>tip.style.display='none';
const fmt=m=>m>=1000?'₦'+(m/1000).toFixed(m>=10000?1:2)+'bn':'₦'+Math.round(m)+'m',cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>x*x*(3-2*x),pic=p=>`assets/${p.i}.webp`;

// The lamp switches between day and night
const lamp=$('lamp'),flip=()=>{const d=$('desk'),off=!d.classList.contains('dark');d.classList.toggle('dark',off);d.querySelector('.night').classList.toggle('off',!off);d.querySelectorAll('.cone').forEach(c=>c.style.opacity=off?.62:'')};
lamp.onclick=flip;lamp.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}};

// My character looks toward the pointer
if(!still&&matchMedia('(hover:hover)').matches)$('hero').addEventListener('pointermove',e=>{const r=$('me').getBoundingClientRect(),dy=(e.clientY-r.top-r.height*.35)/innerHeight;$('me').style.setProperty('--a',Math.max(-3,Math.min(3.5,dy*7)).toFixed(2))},{passive:true});
$('wf').onclick=()=>$('fv').play().catch(()=>{});

// Excel: editable sheet with live totals
const GN=Object.keys(SHEET);let data,tab='IT running';
const sum=(g,c)=>data[g].reduce((s,r)=>s+r[c],0),tot=c=>GN.reduce((s,g)=>s+sum(g,c),0);
$('iso').innerHTML=GN.map(g=>`<button class="pr" aria-label="Open the ${g} sheet"><div><i></i><i></i><i></i></div><div><i></i><i></i><i></i></div><span><b></b>${g}</span></button>`).join('');
[...$('iso').children].forEach((b,i)=>b.onclick=()=>{tab=GN[i];sheet()});
const calc=()=>{const L=tot(1),D=tot(2),I=tot(3),a=L*5,b=I+D*5,p=a?Math.round(Math.abs(a-b)/a*100):0,sv=L-D,mo=sv>0?Math.max(1,Math.ceil(I/sv*12)):0;
  $('head').textContent=p<1?'Both cost about the same over five years':`Digital costs ${p}% ${b<a?'less':'more'} over five years`;
  $('sub').textContent=sv<=0?'It never pays back its setup cost.':I===0?'There is no setup cost to pay back.':mo<24?`It pays back its setup cost in about ${mo} month${mo>1?'s':''}.`:`It pays back its setup cost in about ${(I/sv).toFixed(1)} years.`;
  const mx=Math.max(1,...GN.flatMap(g=>[sum(g,1),sum(g,2)]));[...$('iso').children].forEach((e,i)=>{const l=sum(GN[i],1),d=sum(GN[i],2),v=e.children;v[0].style.setProperty('--h',Math.max(2,l/mx*185)+'px');v[1].style.setProperty('--h',Math.max(2,d/mx*185)+'px');v[2].firstChild.textContent=`${Math.round(l)} to ${Math.round(d)}`;e.classList.toggle('on',GN[i]===tab)});
  const R=$('tbl').rows,t=R[R.length-1].cells;for(let c=1;c<4;c++)t[c].textContent=+sum(tab,c).toFixed(1);
  const s=$('cost');s.replaceChildren();const W=s.clientWidth,H=230,l=8,r=92,T=20,B=28,m=Math.max(a,b,1)*1.04,x=i=>l+(W-l-r)*i/5,y=k=>H-B-(H-T-B)*k/m,A=[0,1,2,3,4,5].map(i=>L*i),C=[0,1,2,3,4,5].map(i=>I+D*i),path=q=>q.map((k,i)=>(i?'L':'M')+x(i)+' '+y(k)).join('');
  el(s,'path',{d:path(A)+[5,4,3,2,1,0].map(i=>'L'+x(i)+' '+y(C[i])).join('')+'Z',fill:'var(--hot)',opacity:.16});el(s,'line',{x1:l,x2:W-r,y1:H-B,y2:H-B,stroke:'var(--rule)'});
  for(let i=0;i<6;i++)el(s,'text',{x:x(i),y:H-7,'text-anchor':i?'middle':'start'},i?(W>420?'Year '+i:i):'Start');
  let ya=y(a),yb=y(b);if(Math.abs(ya-yb)<40){const q=(ya+yb)/2,u=ya<=yb?1:-1;ya=q-20*u;yb=q+20*u;const o=Math.max(0,Math.max(ya,yb)+18-(H-B));ya-=o;yb-=o}
  for(const [q,c,n,Y] of [[A,'var(--base)','Legacy',ya],[C,'var(--hot)','Digital',yb]]){el(s,'path',{d:path(q),fill:'none',stroke:c,'stroke-width':3});el(s,'circle',{cx:x(5),cy:y(q[5]),r:5,fill:c});el(s,'text',{x:x(5)+12,y:Y,class:'nm'},n);el(s,'text',{x:x(5)+12,y:Y+17},fmt(q[5]))}
  const h=el(s,'rect',{x:0,y:0,width:W-r+10,height:H,fill:'transparent'});h.onpointermove=e=>{const i=cl(Math.round((e.clientX-s.getBoundingClientRect().left-l)/(W-l-r)*5),0,5);show(e,`${i?'After year '+i:'At the start'}\nLegacy ${fmt(A[i])}\nDigital ${fmt(C[i])}`)};h.onpointerleave=hide};
const sheet=()=>{const D=data[tab],n=D.length;$('fx').textContent=`=SUM(B2:B${n+1})`;
  $('tabs').innerHTML=GN.map(g=>`<button aria-pressed="${g===tab}">${g}</button>`).join('');[...$('tabs').children].forEach((b,i)=>b.onclick=()=>{tab=GN[i];sheet();$('tabs').children[i].focus()});
  $('tbl').innerHTML='<tr><th>₦ million a year</th><th>Legacy</th><th>Digital</th><th>Setup</th></tr>'+D.map((r,i)=>`<tr><td>${r[0]}</td>${[1,2,3].map(c=>`<td><input id="c${i}_${c}" inputmode="decimal" aria-label="${r[0]}, ${['','legacy','digital','setup'][c]}" value="${r[c]}" class="${r[c]!==SHEET[tab][i][c]?'ch':''}"></td>`).join('')}</tr>`).join('')+'<tr><td>Total</td><td></td><td></td><td></td></tr>';
  $('tbl').querySelectorAll('input').forEach(e=>{const [i,c]=e.id.slice(1).split('_').map(Number);e.onfocus=()=>{e.select();$('fx').textContent=`${'ABCD'[c]}${i+2}: ${e.value}`};e.onblur=()=>{e.value=D[i][c];$('fx').textContent=`=SUM(${'ABCD'[c]}2:${'ABCD'[c]}${n+1})`};e.oninput=()=>{const v=parseFloat(e.value.replace(/,/g,''));D[i][c]=isFinite(v)?cl(v,0,100000):0;e.classList.toggle('ch',D[i][c]!==SHEET[tab][i][c]);calc()};e.onkeydown=k=>{if(k.key==='Enter'||k.key==='ArrowDown'||k.key==='ArrowUp'){k.preventDefault();$(`c${i+(k.key==='ArrowUp'?-1:1)}_${c}`)?.focus()}}});calc()};
const reset=()=>{data=JSON.parse(JSON.stringify(SHEET));sheet()};$('rs').onclick=reset;

// Scatter
const fit=P=>{const n=P.length,mx=P.reduce((s,p)=>s+p[2],0)/n,my=P.reduce((s,p)=>s+p[3],0)/n;let a=0,b=0,c=0;for(const p of P){a+=(p[2]-mx)*(p[3]-my);b+=(p[2]-mx)**2;c+=(p[3]-my)**2}const k=a/b;return{r:a/Math.sqrt(b*c),f:u=>my+k*(u-mx),lo:Math.min(...P.map(p=>p[2])),hi:Math.max(...P.map(p=>p[2]))}};
const names=[...new Set(CITIES.map(c=>c[0]))],all=fit(CITIES),by=names.map(n=>[n,fit(CITIES.filter(c=>c[0]===n))]);let mode='pa';
const scat=()=>{
  for(const k of ['pa','pc'])$(k).setAttribute('aria-pressed',k===mode);
  $('sh').textContent=mode==='pa'?'Prices fall as unemployment rises':'Prices rise in all eight cities';
  const s=$('sc');s.replaceChildren();const W=s.clientWidth,H=330,l=40,r=10,t=14,b=46,x=u=>l+(W-l-r)*(u-6)/14,y=p=>H-b-(H-t-b)*p/110;
  for(const p of [0,50,100]){el(s,'line',{x1:l,x2:W-r,y1:y(p),y2:y(p),stroke:'var(--rule)'});el(s,'text',{x:l-6,y:y(p)+5,'text-anchor':'end'},p?'₦'+p:'0')}
  el(s,'text',{x:l+4,y:y(100)-6},'million');
  for(const u of [8,12,16,20])el(s,'text',{x:x(u),y:H-b+20,'text-anchor':u===20?'end':'middle'},u+'%');
  el(s,'text',{x:l+(W-l-r)/2,y:H-6,'text-anchor':'middle'},'Unemployment rate');
  for(const c of CITIES){el(s,'circle',{cx:x(c[2]),cy:y(c[3]),r:4.5,fill:'var(--base)',opacity:.55,stroke:'var(--pan)'});const h=el(s,'circle',{cx:x(c[2]),cy:y(c[3]),r:12,fill:'transparent'});h.onpointermove=e=>show(e,`${c[0]}, ${c[1]}\nUnemployment ${c[2]}%\nPrice ₦${c[3]} million`);h.onpointerleave=hide}
  for(const [n,f] of mode==='pa'?[['',all]]:by){el(s,'line',{x1:x(f.lo),x2:x(f.hi),y1:y(f.f(f.lo)),y2:y(f.f(f.hi)),stroke:'var(--hot)','stroke-width':3,'stroke-linecap':'round','pointer-events':'none'});if(n==='Lagos')el(s,'text',{x:x(f.hi)+8,y:y(f.f(f.hi))+4,class:'nm'},n);if(n==='Abuja')el(s,'text',{x:x(f.lo),y:y(f.f(f.lo))+24,class:'nm'},n)}
};
$('pa').onclick=()=>{mode='pa';scat()};$('pc').onclick=()=>{mode='pc';scat()};

// Viction charts: weekly users, weekly contracts, or one day hour by hour
let vm=0;const VT=[['Active addresses peaked in the week of 18\u00a0November','Addresses that sent a transaction, each week from November 2024 to January 2025.','Week starting','Active addresses'],['Contract use jumped in the week of 6\u00a0January','Smart contracts used, each week from November 2024 to January 2025.','Week starting','Active contracts'],['No hour strayed more than 17% from normal','Transactions each hour, from 03:00 on Monday 20 to 03:00 on Tuesday 21 January 2025, UTC.','Hour','Transactions']];
const vic=()=>{const s=$('vc'),W=s.clientWidth,H=380,l=54,r=6,t=26,b=44,wk=vm<2,D=wk?VIC.weeks.map(x=>[x[0],x[vm+1]]):VIC.hours.map(x=>[String(x[0]).padStart(2,'0')+':00',x[1],x[2]]),mx=[100000,10000,25000][vm],pk=wk?D.reduce((a,x,i)=>x[1]>D[a][1]?i:a,0):11,y=v=>H-b-(H-t-b)*v/mx,st=(W-l-r)/D.length,small=W<620,N=v=>v.toLocaleString('en-GB');
  document.querySelectorAll('.vic .seg button').forEach((x,i)=>x.setAttribute('aria-pressed',i===vm));$('vh').textContent=VT[vm][0];$('vs').textContent=VT[vm][1];
  $('vn').textContent=(wk?'The last bar covers only the first day or so of its week. ':'The line shows the usual level for that hour. ')+(vm===0?'One person can own many addresses. ':'')+'Figures are the ones published in my Dune dashboard in January 2025.';
  $('vt').innerHTML=`<tr><th>${VT[vm][2]}</th><th>${VT[vm][3]}</th>${wk?'':'<th>Usual level</th>'}</tr>`+D.map(x=>`<tr>${x.map((v,i)=>`<td>${i?N(v):v}</td>`).join('')}</tr>`).join('');
  s.replaceChildren();for(const v of [0,mx/2,mx]){el(s,'line',{x1:l,x2:W-r,y1:y(v),y2:y(v),stroke:'var(--rule)'});el(s,'text',{x:l-8,y:y(v)+5,'text-anchor':'end'},N(v))}
  D.forEach((x,i)=>{const X=l+st*i,g=Math.min(st*.24,18),hot=i===pk,part=wk&&i===D.length-1,bar=el(s,'rect',{x:X+g/2,width:st-g,y:y(x[1]),height:H-b-y(x[1]),fill:hot?'var(--hot)':'var(--ind)',opacity:part?.4:1});
    if(!still)bar.animate([{transform:'scaleY(0)'},{transform:'none'}],{duration:500,delay:i*(wk?40:16),easing:'cubic-bezier(.2,.8,.3,1)',fill:'backwards'});bar.style.transformOrigin=`0 ${H-b}px`;
    if(wk?(!small||i%2===0):i%(small?6:3)===0)el(s,'text',{x:X+st/2,y:H-b+22,'text-anchor':'middle'},x[0]);
    if(hot)el(s,'text',{x:X+st/2,y:wk?y(x[1])-8:y(23600),'text-anchor':i?'middle':'start',class:'nm',...(i?{}:{x:X+g/2})},wk?N(x[1]):'14:00 was 16.3% below usual');
    const hit=el(s,'rect',{x:X,y:t,width:st,height:H-t-b,fill:'transparent'});hit.onpointermove=e=>show(e,`${wk?'Week of ':''}${x[0]}\n${N(x[1])} ${VT[vm][3].toLowerCase()}${wk?(part?' (part week)':''):'\nUsually '+N(x[2])}`);hit.onpointerleave=hide});
  if(!wk)for(const [c,w] of [['var(--pap)',7],['var(--ink)',2.5]])el(s,'polyline',{points:D.map((x,i)=>`${l+st*(i+.5)},${y(x[2])}`).join(' '),fill:'none',stroke:c,'stroke-width':w,'pointer-events':'none'})};
document.querySelectorAll('.vic .seg button').forEach((x,i)=>x.onclick=()=>{vm=i;vic()});

// Books: BOOKS.t = titles, BOOKS.n = [index, similarity x 1000, ...]
if(typeof BOOKS!=='undefined'){
  $('bl').append(...BOOKS.t.map(t=>{const o=document.createElement('option');o.value=t;return o}));
  const pick=i=>{$('bk').value=BOOKS.t[i];$('bm').textContent='Readers who liked it also liked:';const n=BOOKS.n[i],R=[];for(let k=0;k<n.length;k+=2){const li=document.createElement('li'),b=document.createElement('button'),w=document.createElement('span'),bar=document.createElement('i');b.textContent=BOOKS.t[n[k]];b.onclick=()=>pick(n[k]);bar.style.width=Math.max(3,n[k+1]/5)+'%';if(n[k+1]>500)bar.style.width='100%';w.title='Similarity '+(n[k+1]/1000).toFixed(2);w.append(bar);li.append(b,w);R.push(li)}$('br').replaceChildren(...R)};
  const find=()=>{const q=$('bk').value.trim().toLowerCase();if(!q)return;let i=BOOKS.t.findIndex(t=>t.toLowerCase()===q);if(i<0&&q.length>2)i=BOOKS.t.findIndex(t=>t.toLowerCase().includes(q));if(i<0){$('br').replaceChildren();$('bm').textContent='That book is not among the 673 with enough ratings. Try Harry Potter or The Da Vinci Code.'}else pick(i)};
  $('bk').onchange=find;$('bk').onfocus=()=>$('bk').select();
  pick(Math.max(0,BOOKS.t.findIndex(t=>t.startsWith('Harry Potter'))));
}


// Power BI people and the word ball
$('ppl').innerHTML=[...Array(50)].map((_,i)=>`<i style="--d:${(i%10)*.04}s"></i>`).join('')+'<p style="left:0">60% rated bad</p><p style="right:0">40% rated good</p>';
const ppl=k=>{$('pe').setAttribute('aria-pressed',!k);$('pf').setAttribute('aria-pressed',!!k);$('ppl').classList.toggle('on',!!k);[...$('ppl').querySelectorAll('i')].forEach((e,i)=>{const bad=i*7%50<30,r=bad?i*7%50:i*7%50-30;const x=k?(bad?0:54)+(r%6)*(bad?7.6:7.6):(i%10)*9.7+1,y=k?floorDiv(r,6)*44:floorDiv(i,10)*48;e.style.setProperty('--x',x+'%');e.style.setProperty('--y',y+'px');e.style.setProperty('--c',k?(bad?'var(--red)':'var(--ind)'):'var(--ink)')})};
const floorDiv=(a,b)=>Math.floor(a/b);$('pe').onclick=()=>ppl(0);$('pf').onclick=()=>ppl(1);ppl(0);
// Project details
const CLIPS=['blocra','excel','viction','books','powerbi','asuu','educhain'];let at=0;const dlg=$('dlg'),open=k=>{at=(typeof k==='number'?k+PROJECTS.length:PROJECTS.findIndex(p=>p.k===k))%PROJECTS.length;const p=PROJECTS[at];$('di').innerHTML=CLIPS.includes(p.k)&&!slow&&!still?`<video src="assets/clips/${p.k}.mp4" poster="${pic(p)}" autoplay muted loop playsinline controls aria-label="Short clip of ${p.n}"></video>`:`<img src="${pic(p)}" alt="">`;$('dt').textContent=`${p.t}, ${p.c.toLowerCase()}`;$('dn').textContent=p.n;$('dd').innerHTML=[['Problem',p.p],['What I did',p.d],['Result',p.r],['Limit',p.x]].map(r=>`<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('');$('dl').innerHTML=p.l.map((l,i)=>`<a class="btn ${i?'':'on'}" href="${l[1]}">${l[0]}</a>`).join('');$('dl').querySelectorAll('[href^="#"]').forEach(a=>a.addEventListener('click',()=>dlg.close()));if(!dlg.open)dlg.showModal();dlg.scrollTop=0};
$('dp').onclick=()=>open(at-1);$('dx').onclick=()=>open(at+1);$('dc').onclick=()=>dlg.close();dlg.onclose=()=>$('di').replaceChildren();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b&&!(e.ctrlKey||e.metaKey||e.shiftKey)){e.preventDefault();open(b.dataset.open)}});


// Names, sheets and jobs are written into index.html by build.js, so they can be read without JavaScript
// Lead projects: the preview follows the name you point at
const LEAD=CLIPS.map(k=>PROJECTS.find(p=>p.k===k)),wl=$('wl');let cur=-1;
const peek=i=>{if(i===cur)return;cur=i;const p=LEAD[i];[...wl.children].forEach((b,j)=>b.classList.toggle('on',j===i));$('pv').innerHTML=(slow?'':`<div class="im"><img src="${pic(p)}" alt="Screenshot of ${p.n}">${still?'':`<video src="assets/clips/${p.k}.mp4" muted loop playsinline preload="none" aria-label="Short clip of ${p.n}"></video><button type="button">Pause</button>`}</div>`)+`<p class="tool">${p.t}</p><p><strong>${p.s}</strong></p><p>${p.r}</p>`;
  const v=$('pv').querySelector('video');if(v){const b=v.nextElementSibling;v.muted=true;v.onplaying=()=>v.classList.add('go');b.onclick=()=>{held=!held;b.textContent=held?'Play':'Pause';held?v.pause():v.play().catch(()=>{})};held=false;run()}};
// Clips play only while the preview is on screen
let held=false,seen=false;const run=()=>{const v=$('pv').querySelector('video');if(v&&!held)seen?v.play().catch(()=>{}):v.pause()};
new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;run()},{threshold:.25}).observe($('pv'));
[...wl.children].forEach((b,i)=>{b.onpointerenter=b.onfocus=()=>peek(i)});peek(0);

// Sixteen loose sheets that sort themselves into four groups as you scroll
const CT=['Dashboards','Machine learning','Blockchain','Products'],deck=$('deck'),N=PROJECTS.length,rnd=(i,s)=>{const x=Math.sin(i*91.7+s*47.3)*9999;return x-Math.floor(x)};
const labs=[...deck.querySelectorAll('.gl')],cards=[...deck.querySelectorAll('.c')];let DW,DH,w,h,mob,P0=-1,ph=-1;const wk=$('sort');
const lay=()=>{mob=innerWidth<760;DW=deck.clientWidth;DH=still?Math.max(520,deck.clientHeight):deck.clientHeight;if(still)deck.style.minHeight='560px';const co=mob?2:4;w=DW/co-(mob?8:16);h=mob?(DH-70)/8-6:Math.min(170,(DH-44)/4-10);deck.style.setProperty('--w',w+'px');deck.style.setProperty('--h',h+'px')};
const place=p=>{for(let i=0;i<N;i++){const c=CT.indexOf(PROJECTS[i].c),k=PROJECTS.slice(0,i).filter(q=>q.c===PROJECTS[i].c).length,e=ease(cl((p-.12-i/N*.3)/.42)),mx=(i*5%16)/15*(DW-w),my=rnd(i,2)*(DH-h-10),mr=(rnd(i,3)-.5)*44,bx=mob?c%2:c,by=mob?(c<2?0:DH/2):0,sx=bx*(DW/(mob?2:4)),sy=by+(mob?28:44)+k*(h+(mob?6:10));
  cards[i].style.transform=`translate(${mx+(sx-mx)*e}px,${my+(sy-my)*e}px) rotate(${mr*(1-e)}deg)`;if(k===3||k===0)labs[c].style.transform=`translate(${sx}px,${by}px)`}
 const g=cl((p-.72)/.12);labs.forEach(l=>l.style.opacity=g);const q=p<.3?0:p<.78?1:2;if(q!==ph){ph=q;$('wh').textContent=['Sixteen projects, one mess.','Give me a minute.','Sorted.'][q];$('wp').textContent=['Keep scrolling and I will sort them.','Dashboards here, blockchain there.','Click any sheet for the full story.'][q]}};
const prog=()=>still?1:cl((scrollY-wk.offsetTop)/(wk.offsetHeight-innerHeight));let anim=0;
const tick=()=>{const g=prog(),d=g-P0;P0=P0<0||Math.abs(d)<.0006?g:P0+d*.18;place(P0);anim=P0!==g?requestAnimationFrame(tick):0};
cards.forEach(c=>c.addEventListener('focus',()=>{if(c.matches(':focus-visible')&&P0<.8&&!still)scrollTo({top:wk.offsetTop+(wk.offsetHeight-innerHeight)*.95})}));

// Chat: prepared answers, no live AI
const log=$('log'),say=(t,me)=>{const p=document.createElement('p');p.textContent=t;if(me)p.className='me';log.append(p);log.scrollTop=log.scrollHeight;return p},btns=(host,A)=>A.forEach(([t,f])=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=f;host.append(b)}),row=A=>{const d=document.createElement('div');d.className='row';btns(d,A);log.append(d);log.scrollTop=log.scrollHeight},go=id=>()=>{closeChat();$(id).scrollIntoView()},proj=L=>row(L.map(p=>[p.n,()=>{say(p.n,1);say(p.s+'\n\nResult: '+p.r);row([['Full details',()=>open(p.k)],...p.l.filter(l=>l[1][0]!=='#').slice(0,1).map(l=>[l[0],()=>window.open(l[1],'_blank','noopener')])])}])),picks=(...k)=>k.map(x=>PROJECTS.find(p=>p.k===x));
const Q=[['Best projects',()=>{say('Start with these four. Pick one to see more.');proj(picks('blocra','excel','viction','books'))}],['Dashboards',()=>{say('I build these in Excel, Power BI and Tableau.');proj(PROJECTS.filter(p=>p.c==='Dashboards'))}],['Machine learning',()=>{say('These use Python and R.');proj(PROJECTS.filter(p=>p.c==='Machine learning'))}],['Blockchain',()=>{say('Mostly SQL on Dune, plus tools I built.');proj(PROJECTS.filter(p=>p.c==='Blockchain'))}],['BlocRA',()=>{const p=picks('blocra')[0];say(p.d+'\n\n'+p.r);row([['Full details',()=>open('blocra')],['Open BlocRA',()=>window.open(p.l[0][1],'_blank','noopener')]])}],['Where have you worked?',()=>{say(JOBS.filter(j=>!j[5]).map(j=>`${j[1]}: ${j[2]}, ${j[0]}`).join('\n\n'));row([['Show the timeline',go('experience')]])}],['Where did you study?',()=>{say('Kaduna State University, BSc Computer Science, 2018 to 2023. I also have seven certifications from freeCodeCamp and Great Learning Academy.');row([['Show certifications',go('experience')]])}],['Awards',()=>say('Best Infrastructure Tooling at the Buidlathon, for BlocRA.\n\n2nd place at the Viction Chain Hackathon.\n\nBounty winner at the Lagos Web3 Hackathon.')],['Open source',()=>{const j=JOBS.find(j=>j[1]==='Open source');say(j[4].join('\n\n'));row([['See the pull requests',()=>window.open(PRS,'_blank','noopener')]])}],['How do I reach you?',()=>{say('I am open to data analyst, analytics engineering and data engineering roles, remote or in Abuja.');row([['WhatsApp',()=>window.open('https://wa.me/2348148291293','_blank','noopener')],['Telegram',()=>window.open('https://t.me/ekhanem','_blank','noopener')],['All contacts',go('contact')]])}]];
btns($('op'),Q.map(([t,f])=>[t,()=>{say(t,1);f()}]));const openChat=()=>{$('chat').hidden=false;$('cb').hidden=true;$('cb').setAttribute('aria-expanded','true');if(!log.children.length)say('Hello, I am Ndifreke. Pick a question below. These are answers I prepared, not live AI.');$('cx').focus()},closeChat=()=>{$('chat').hidden=true;$('cb').hidden=false;$('cb').setAttribute('aria-expanded','false')};
$('cb').onclick=openChat;$('cx').onclick=()=>{closeChat();$('cb').focus()};$('chat').onkeydown=e=>{if(e.key==='Escape'){closeChat();$('cb').focus()}};
$('cf').onsubmit=e=>{e.preventDefault();const v=$('ci').value.trim();if(!v)return;say(v,1);$('ci').value='';const w=v.toLowerCase().split(/[^a-z0-9]+/).filter(x=>x.length>1&&!['the','you','your','have','do','can','what','with','about','show','me','are','in','projects','project','used','use','any'].includes(x)),m=PROJECTS.map(p=>[p,w.filter(x=>new RegExp('\\b'+x).test([p.n,p.t,p.c,p.s,p.d].join(' ').toLowerCase())).length]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,5).map(x=>x[0]);if(m.length){say(m.length===1?'I found one project.':`I found ${m.length} projects.`);proj(m)}else say('I found no project for that. Try a tool such as Excel, SQL, Python or Rust, or pick a question below.')};


// Discord has no profile link by name, so copy it
$('dsc').onclick=async()=>{let ok=1;try{await navigator.clipboard.writeText('yosemite0057')}catch{ok=0}$('dsc').textContent=ok?'Copied yosemite0057':'Discord: yosemite0057'};

// Menu follows the page
const links=[...document.querySelectorAll('nav a')],secs=links.map(a=>document.querySelector(a.hash)),scr=()=>{const y=innerHeight*.45;let b=links.length-1,t=-1e9;secs.forEach((s,i)=>{const r=s.getBoundingClientRect().top;if(r<=y&&r>t){t=r;b=i}});links.forEach((a,i)=>{a.classList.toggle('on',i===b);if(i===b)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});if(!anim)anim=requestAnimationFrame(tick)};
addEventListener('scroll',scr,{passive:true});const all_=()=>{lay();calc();scat();vic();P0=prog();place(P0);scr()};reset();all_();document.fonts?.ready.then(()=>{calc();scat()});
let ww=innerWidth;addEventListener('resize',()=>{if(innerWidth!==ww||!mob){ww=innerWidth;all_()}});
new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){o.disconnect();setTimeout(()=>ppl(1),900)}}),{threshold:.5}).observe($('ppl'));
}
