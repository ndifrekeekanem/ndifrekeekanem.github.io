{
const $=id=>document.getElementById(id),NS='http://www.w3.org/2000/svg',root=document.documentElement,slow=root.classList.contains('slow'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(p,n,a,t)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(t!=null)e.textContent=t;p.append(e);return e};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>x*x*(3-2*x),pic=p=>`assets/${p.i}.webp`;

// The lamp switches between day and night
const lamp=$('lamp'),flip=()=>{const d=$('desk'),off=!d.classList.contains('dark');d.classList.toggle('dark',off);d.querySelector('.night').classList.toggle('off',!off);d.querySelectorAll('.cone').forEach(c=>c.style.opacity=off?.62:'')};
lamp.onclick=flip;lamp.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}};

// My character looks toward the pointer
if(!still&&matchMedia('(hover:hover)').matches)$('hero').addEventListener('pointermove',e=>{const r=$('me').getBoundingClientRect(),dy=(e.clientY-r.top-r.height*.35)/innerHeight;$('me').style.setProperty('--a',Math.max(-3,Math.min(3.5,dy*7)).toFixed(2))},{passive:true});
$('wf').onclick=()=>$('fv').play().catch(()=>{});

// The laptop shows my GitHub work by year. Its numbers are in laptop.js
// The laptop: five kinds of chart, all drawn from assets/laptop.js
{const L=window.LAPTOP||(typeof LAPTOP!=='undefined'&&LAPTOP);if(!L||!L.charts?.length)$('lt').remove();else{
  const T=L.charts,hot='#ff6a3d',cool='#8fa0ff',ring=['#e0602f','#3f8fe0','#b8860b','#9b6bf0','#1fa187','#6d7391'];let k=0,g;
  const num=(v,m)=>v.toLocaleString('en-GB',m>9999?{notation:'compact',maximumFractionDigits:0}:{});
  const tx=(x,y,s,size,a='middle',c='')=>el(g,'text',{x,y,'text-anchor':a,class:c,style:`font-size:${size}px;paint-order:stroke;stroke:#0f1220;stroke-width:5px`},s);
  const kinds={
    bar(D,m){const n=D.length,W=290/n,bw=Math.min(40,W*.68),[big,small]=n<5?[25,20]:n<6?[22,14.5]:n<7?[20,15]:[19,11.5];D.forEach(([a,v],i)=>{const x=216+W*i+W/2,h=Math.max(4,v/m*88);el(g,'rect',{x:x-bw/2,y:590-h,width:bw,height:h,fill:i===n-1?hot:cool});tx(x,583-h,num(v,m),big);tx(x,618,a,small,'middle','y')})},
    side(D,m){const n=D.length,H=146/n,f=n<4?17:14.5;D.forEach(([a,v],i)=>{const y=474+H*i+H/2,h=Math.min(24,H*.62),w=Math.max(3,v/m*92);tx(230,y+5,a,f,'start','y');el(g,'rect',{x:362,y:y-h/2,width:w,height:h,fill:i?cool:hot});tx(368+w,y+6,num(v,m),f+2,'start')})},
    line(D,m){const n=D.length,P=D.map(([,v],i)=>[242+i*236/(n-1),592-v/m*84]),d='M'+P.map(p=>p.join(' ')).join('L');el(g,'path',{d:d+`L${P[n-1][0]} 596L242 596z`,fill:cool,opacity:.2});el(g,'path',{d,fill:'none',stroke:cool,'stroke-width':4,'stroke-linejoin':'round'});P.forEach(([x,y],i)=>{el(g,'circle',{cx:x,cy:y,r:6,fill:i===n-1?hot:cool,stroke:'#0f1220','stroke-width':2});tx(x-(i<n-1&&y-P[i+1][1]>25?11:0),y-12,num(D[i][1],m),19);tx(x,618,D[i][0],15,'middle','y')})},
    ring(D){const all=D.reduce((a,b)=>a+b[1],0),R=46,C=2*Math.PI*R;let o=0;D.forEach(([a,v],i)=>{const l=v/all*C;el(g,'circle',{cx:286,cy:546,r:R,fill:'none',stroke:ring[i],'stroke-width':24,'stroke-dasharray':`${l-2} ${C-l+2}`,'stroke-dashoffset':-o,transform:'rotate(-90 286 546)'});o+=l;const y=486+i*25;el(g,'rect',{x:366,y:y-11,width:13,height:13,fill:ring[i]});tx(387,y,a,15,'start','y');tx(494,y,v,16,'end')});tx(286,554,all,24)},
    dots(D){const [[a,v],[,all]]=D;for(let i=0;i<all;i++)el(g,'circle',{cx:238+i%20*13.2,cy:488+Math.floor(i/20)*18,r:5,fill:i<v?cool:hot});tx(232,602,v,30,'start');tx(276,601,a,16,'start','y')}};
  const draw=()=>{const {title,type='bar',data:D}=T[k];$('lc').replaceChildren();g=el($('lc'),'g',{});el(g,'text',{x:232,y:462,class:'t'},title);kinds[type](D,Math.max(...D.map(d=>d[1]),1));if(!still)g.animate([{opacity:0},{opacity:1}],400);$('lt').setAttribute('aria-label',`${title}: `+D.map(d=>`${d[0]}, ${d[1]}`).join('; '))},next=()=>{k=(k+1)%T.length;draw()};
  draw();let tm=still?0:setInterval(()=>{if(!document.hidden&&scrollY<innerHeight)next()},4000);$('lt').onclick=()=>{clearInterval(tm);next()}}}

// Project details
const LEADS=['amr','news','viction','books','blocra'];let at=0;const dlg=$('dlg'),open=k=>{dlg.nav=null;at=(typeof k==='number'?k+PROJECTS.length:PROJECTS.findIndex(p=>p.k===k))%PROJECTS.length;const p=PROJECTS[at];$('dt').textContent=`${p.t}, ${p.c.toLowerCase()}`;$('dn').textContent=p.n;$('dd').innerHTML=[['Problem',p.p],['What I did',p.d],['Result',p.r],['Limit',p.x]].map(r=>`<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('');$('dl').innerHTML=(p.k==='educhain'?'<button type="button" class="btn on" data-live="educhain">Open the live site here</button>':'')+links_(p)+`<a class="btn" href="projects/${p.k}/">More details</a>`;if(!dlg.open)dlg.showModal();dlg.scrollTop=0;mountDemo($('di'),p.k)};
const links_=p=>p.l.map(l=>`<a class="btn" href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`).join('');
$('dp').onclick=()=>dlg.nav?dlg.nav(-1):open(at-1);$('dx').onclick=()=>dlg.nav?dlg.nav(1):open(at+1);$('dc').onclick=()=>dlg.close();dlg.onclose=()=>{if(dlg.open)return;$('di').__off?.();$('di').replaceChildren()};dlg.onclick=e=>{if(e.target===dlg)dlg.close()};document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b&&!(e.ctrlKey||e.metaKey||e.shiftKey)){e.preventDefault();open(b.dataset.open)}});


// Names, sheets and jobs are written into index.html by build.js, so they can be read without JavaScript
// Lead projects: the preview follows the name you point at
const LEAD=LEADS.map(k=>PROJECTS.find(p=>p.k===k)),wl=$('wl'),names=[...wl.querySelectorAll('a')],pv=$('pv'),narrow=matchMedia('(max-width:1000px)'),touch=()=>narrow.matches||matchMedia('(hover:none)').matches,seat=()=>{if(narrow.matches)names[Math.max(0,cur)].after(pv);else wl.parentNode.append(pv)};let cur=-1;
const peek=i=>{if(i===cur)return;cur=i;const p=LEAD[i];names.forEach((b,j)=>b.classList.toggle('on',j===i));$('pt').innerHTML=`<p class="tool">${p.t}</p><p><strong>${p.n}.</strong> ${p.s}</p><a class="btn on" href="projects/${p.k}/" data-open="${p.k}">Open project</a>`;mountDemo($('pd'),p.k,{mini:true})};
pv.innerHTML='<div id="pt"></div><div id="pd"></div>';
names.forEach((b,i)=>{b.onpointerenter=e=>{if(e.pointerType==='mouse')peek(i)};b.onfocus=()=>{if(!touch())peek(i)};b.onclick=e=>{if(!touch()||e.ctrlKey||e.metaKey)return;e.preventDefault();e.stopPropagation();peek(i);seat();if(!narrow.matches)return;const y=b.getBoundingClientRect().top;if(y<60||y>innerHeight*.5)scrollBy({top:y-70,behavior:still?'auto':'smooth'})}});
peek(0);seat();narrow.addEventListener('change',seat);

// Try it yourself: every project, one at a time
const picks_=[...$('pk').querySelectorAll('button')];let tk='';
const use=(k,b)=>{tk=k;const p=PROJECTS.find(q=>q.k===k);picks_.forEach(x=>x.setAttribute('aria-pressed',x.dataset.k===k));$('sn').textContent=p.n;$('sl').innerHTML=(hasLive(k)?`<button type="button" class="btn" data-live="${k}">Open in a window</button>`:'')+`<button type="button" class="btn" data-open="${k}">Read about it</button>`;mountDemo($('stage'),k);if(b){if(hasLive(k))openLive(k,b);else{const s=document.querySelector('.stage'),t=s.getBoundingClientRect().top;if(t>innerHeight*.55||t<0)s.scrollIntoView({behavior:still?'auto':'smooth'})}}};
picks_.forEach(b=>b.onclick=()=>use(b.dataset.k,b));
new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();if(!tk)use('amr')}},{rootMargin:'900px'}).observe($('try'));
if(location.hash==='#viction'){use('viction');$('try').scrollIntoView()}
(window.requestIdleCallback||(f=>setTimeout(f,1500)))(()=>{if(!slow){const l=document.createElement('link');l.rel='prefetch';l.href='assets/books.js';document.head.append(l)}});

// Loose sheets that sort themselves into four groups as you scroll
const CT=['Products','Machine learning','Dashboards','Blockchain'],deck=$('deck'),N=PROJECTS.length,R=Math.max(...CT.map(c=>PROJECTS.filter(p=>p.c===c).length)),rnd=(i,s)=>{const x=Math.sin(i*91.7+s*47.3)*9999;return x-Math.floor(x)};
const labs=[...deck.querySelectorAll('.gl')],cards=[...deck.querySelectorAll('.c')];let DW,DH,w,h,mob,P0=-1,ph=-1;const wk=$('sort');
const lay=()=>{mob=innerWidth<760;DW=deck.clientWidth;DH=still?Math.max(520,deck.clientHeight):deck.clientHeight;if(still)deck.style.minHeight='560px';const co=mob?2:4;w=DW/co-(mob?8:16);h=mob?(DH-66)/(2*R)-6:Math.min(170,(DH-44)/R-10);deck.style.setProperty('--w',w+'px');deck.style.setProperty('--h',h+'px')};
const place=p=>{for(let i=0;i<N;i++){const c=CT.indexOf(PROJECTS[i].c),k=PROJECTS.slice(0,i).filter(q=>q.c===PROJECTS[i].c).length,e=ease(cl((p-.12-i/N*.3)/.42)),mx=(i*7%N)/(N-1)*(DW-w),my=rnd(i,2)*(DH-h-10),mr=(rnd(i,3)-.5)*44,bx=mob?c%2:c,by=mob?(c<2?0:34+R*(h+6)):0,sx=bx*(DW/(mob?2:4)),sy=by+(mob?28:44)+k*(h+(mob?6:10));
  cards[i].style.transform=`translate(${mx+(sx-mx)*e}px,${my+(sy-my)*e}px) rotate(${mr*(1-e)}deg)`;if(k===0)labs[c].style.transform=`translate(${sx}px,${by}px)`}
 const g=cl((p-.72)/.12);labs.forEach(l=>l.style.opacity=g);const q=p<.3?0:p<.78?1:2;if(q!==ph){ph=q;$('wh').textContent=['Twenty projects, one mess.','Give me a minute.','Sorted.'][q];$('wp').textContent=['Keep scrolling and I will sort them.','Products here, dashboards there.','Click any sheet for the full story.'][q]}};
const prog=()=>still?1:cl((scrollY-wk.offsetTop)/(wk.offsetHeight-innerHeight));let anim=0;
const tick=()=>{const g=prog(),d=g-P0;P0=P0<0||Math.abs(d)<.0006?g:P0+d*.18;place(P0);anim=P0!==g?requestAnimationFrame(tick):0};
cards.forEach(c=>c.addEventListener('focus',()=>{if(c.matches(':focus-visible')&&P0<.8&&!still)scrollTo({top:wk.offsetTop+(wk.offsetHeight-innerHeight)*.95})}));

// Chat: prepared answers, no live AI
const log=$('log'),say=(t,me)=>{const p=document.createElement('p');p.textContent=t;if(me)p.className='me';log.append(p);log.scrollTop=log.scrollHeight;return p},btns=(host,A)=>A.forEach(([t,f])=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=f;host.append(b)}),row=A=>{const d=document.createElement('div');d.className='row';btns(d,A);log.append(d);log.scrollTop=log.scrollHeight},go=id=>()=>{closeChat();$(id).scrollIntoView()},proj=L=>row(L.map(p=>[p.n,()=>{say(p.n,1);say(p.s+'\n\nResult: '+p.r);row([['Full details',()=>open(p.k)],...p.l.filter(l=>l[1][0]!=='#').slice(0,1).map(l=>[l[0],()=>window.open(l[1],'_blank','noopener')])])}])),picks=(...k)=>k.map(x=>PROJECTS.find(p=>p.k===x));
const Q=[['What do you do?',()=>{say('I am a data scientist moving into data engineering. I build models and pipelines that turn messy payment and on-chain data into something your team can trust.');row([['Show the best projects',()=>{say('Start with these four.');proj(picks('amr','news','viction','blocra'))}]])}],['Best projects',()=>{say('Start with these four. Pick one to see more.');proj(picks('amr','news','viction','blocra'))}],['Dashboards',()=>{say('I build these in Excel, Power BI and Tableau.');proj(PROJECTS.filter(p=>p.c==='Dashboards'))}],['Machine learning',()=>{say('These use Python and R.');proj(PROJECTS.filter(p=>p.c==='Machine learning'))}],['Blockchain',()=>{say('Mostly SQL on Dune, plus tools I built.');proj(PROJECTS.filter(p=>p.c==='Blockchain'))}],['BlocRA',()=>{const p=picks('blocra')[0];say(p.d+'\n\n'+p.r);row([['Full details',()=>open('blocra')],['Open BlocRA',()=>window.open(p.l[0][1],'_blank','noopener')]])}],['Where have you worked?',()=>{say(JOBS.filter(j=>!j[5]).map(j=>`${j[1]}: ${j[2]}, ${j[0]}`).join('\n\n'));row([['Show the timeline',go('experience')]])}],['Where did you study?',()=>{say('Kaduna State University, BSc Computer Science, 2019 to 2023. I also have 15 certifications from freeCodeCamp, Great Learning Academy, Kaggle and LinkedIn Learning.');row([['Show certifications',go('experience')]])}],['Awards',()=>say('Best Infrastructure Tooling at the Buidlathon, for BlocRA.\n\n2nd place at the Viction Chain Hackathon.\n\nBounty winner at the Lagos Web3 Hackathon.')],['Open source',()=>{const j=JOBS.find(j=>j[1]==='Open source');say(j[4].join('\n\n'));row([['Five of them, before and after',go('pulls')],['See the pull requests',()=>window.open(PRS,'_blank','noopener')]])}],['How do I reach you?',()=>{say('I am open to data engineering, analytics engineering and data analyst roles, including remote.');row([['WhatsApp',()=>window.open('https://wa.me/2348148291293','_blank','noopener')],['Telegram',()=>window.open('https://t.me/ekhanem','_blank','noopener')],['All contacts',go('contact')]])}]];
btns($('op'),Q.map(([t,f])=>[t,()=>{say(t,1);f()}]));const openChat=()=>{$('chat').hidden=false;$('cb').hidden=true;$('cb').setAttribute('aria-expanded','true');if(!log.children.length)say('Hello, I am Ndifreke. Pick a question below. These are answers I prepared, not live AI.');$('cx').focus()},closeChat=()=>{$('chat').hidden=true;$('cb').hidden=false;$('cb').setAttribute('aria-expanded','false')};
$('cb').onclick=openChat;$('cx').onclick=()=>{closeChat();$('cb').focus()};$('chat').onkeydown=e=>{if(e.key==='Escape'){closeChat();$('cb').focus()}};
$('cf').onsubmit=e=>{e.preventDefault();const v=$('ci').value.trim();if(!v)return;say(v,1);$('ci').value='';const w=v.toLowerCase().split(/[^a-z0-9]+/).filter(x=>x.length>1&&!['the','you','your','have','do','can','what','with','about','show','me','are','in','projects','project','used','use','any'].includes(x)),m=PROJECTS.map(p=>[p,w.filter(x=>new RegExp('\\b'+x).test([p.n,p.t,p.c,p.s,p.d].join(' ').toLowerCase())).length]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,5).map(x=>x[0]);if(m.length){say(m.length===1?'I found one project.':`I found ${m.length} projects.`);proj(m)}else say('I found no project for that. Try a tool such as Excel, SQL, Python or Rust, or pick a question below.')};


// Discord has no profile link by name, so copy it
$('dsc').onclick=async()=>{let ok=1;try{await navigator.clipboard.writeText('yosemite0057')}catch{ok=0}$('dsc').textContent=ok?'Copied yosemite0057':'Discord: yosemite0057'};

// Menu follows the page
const links=[...document.querySelectorAll('nav a')],secs=links.map(a=>document.querySelector(a.hash)),scr=()=>{const y=innerHeight*.45;let b=links.length-1,t=-1e9;secs.forEach((s,i)=>{const r=s.getBoundingClientRect().top;if(r<=y&&r>t){t=r;b=i}});links.forEach((a,i)=>{a.classList.toggle('on',i===b);if(i===b)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});if(!anim)anim=requestAnimationFrame(tick)};
addEventListener('scroll',scr,{passive:true});const all_=()=>{lay();P0=prog();place(P0);scr()};all_();
let ww=innerWidth;addEventListener('resize',()=>{if(innerWidth!==ww||!mob){ww=innerWidth;all_()}});
}
