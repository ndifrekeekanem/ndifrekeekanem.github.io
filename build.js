// Writes everything search engines and AI agents read, from assets/data.js.
// Run "node build.js" after changing data.js or the page text below.
const fs=require('fs'),U='https://ndifrekeekanem.github.io',day=new Date().toISOString().slice(0,10);
const {PROJECTS,JOBS,PRS}=new Function(fs.readFileSync('assets/data.js','utf8')+';return{PROJECTS,JOBS,PRS}')();
const GROUPS=['Products','Machine learning','Dashboards','Blockchain'],MORE=require('./assets/details.js'),LEAD=['amr','news','viction','books','blocra'];
const AWARDS=['Best Infrastructure Tooling, Buidlathon, for BlocRA','2nd place, Viction Chain Hackathon','Bounty winner, Lagos Web3 Hackathon'];
// Certificates: name, year, and a longer official name if the page shows a short one. The page, search data and text profile all use this list.
const CERTS=[['freeCodeCamp',[['Data Analysis with Python',2023],['Machine Learning with Python',2023],['College Algebra with Python',2024],['Scientific Computing with Python',2023],['Data Visualization with D3',2023],['Front End Development Libraries',2023],['JavaScript Algorithms and Data Structures',2022]]],
  ['Great Learning Academy',[['SQL for Data Science',2023],['Data Visualization with Power BI',2023],['Multivariate Time Series Forecasting in R',2023],['TensorFlow with Python',2023],['Marketing and Retail Analytics, Advanced',2023]]],
  ['Kaggle',[['Intermediate Machine Learning',2023],['Intro to Machine Learning',2023]]],
  ['LinkedIn Learning',[['Learning Data Analytics, Part 2',2023,'Learning Data Analytics Part 2: Extending and Applying Core Knowledge']]]];
const NCERT=CERTS.reduce((n,[,c])=>n+c.length,0);
const SKILLS=['Data science','Data engineering','Data pipelines','SQL','Python','Rust','TypeScript','On-chain data','Payment data','Dune Analytics','FastAPI','Data analysis','Machine learning','R','Excel','Power BI','Tableau','Hadoop','Big data'];
// What I am learning: area, then topic and an optional short note. Used on the page and in the text profile.
const LEARN=[['Data engineering',[['Daily pipelines with Airflow'],['Live data with Kafka'],['Cloud warehouses with BigQuery']]],
  ['Big data',[['Hadoop','Used before'],['Spark']]],
  ['AI engineering',[['Apps built on language models'],['Testing AI answers']]]];
// Five merged pull requests closest to data work. Only projects with an open source licence.
const PULLS=new Function(fs.readFileSync('assets/pulls.js','utf8').split("\nif(typeof document")[0]+';return PULLS')();
const LINKS=[['LinkedIn','https://www.linkedin.com/in/ndifreke-ekanem3101/'],['GitHub','https://github.com/Ndifreke000'],['Dune','https://dune.com/ndii'],['X','https://x.com/ndii_ekanem']];
const SEEK='I am open to data science, data engineering and analytics roles, including remote.';
const ABOUT='Ndifreke Ekanem is a data scientist moving into data engineering, who builds models and pipelines that turn messy payment and on-chain data into something teams can trust. Open to work, including remote.';

const h=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const ld=o=>`<script type="application/ld+json">${JSON.stringify(o).replace(/</g,'\\u003c')}</script>`;
const abs=l=>l[0]==='#'?U+'/'+l:l,page=p=>`${U}/projects/${p.k}/`,first=p=>p.s.match(/^.*?[.?](?= |$)/)?.[0]||p.s;
const cut=(s,n=158)=>s.length<=n?s:s.slice(0,s.lastIndexOf(' ',n-1)).replace(/[,.;:]$/,'')+'…';
const size=f=>{const b=fs.readFileSync(f),t=b.toString('latin1',12,16);return t==='VP8X'?[b.readUIntLE(24,3)+1,b.readUIntLE(27,3)+1]:t==='VP8L'?[(b.readUInt32LE(21)&16383)+1,(b.readUInt32LE(21)>>14&16383)+1]:[b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383]};
const save=(f,s)=>{fs.mkdirSync(require('path').dirname(f),{recursive:true});fs.writeFileSync(f,s)};

// Structured data about me, shared by every page
const ME={'@type':'Person','@id':U+'/#me',name:'Ndifreke Ekanem',url:U+'/',image:U+'/assets/meet.jpg',description:ABOUT,jobTitle:'Data Scientist',
  alumniOf:{'@type':'CollegeOrUniversity',name:'Kaduna State University'},
  knowsAbout:SKILLS,award:AWARDS,hasCredential:CERTS.flatMap(([o,c])=>c.map(([n,y,full])=>({'@type':'EducationalOccupationalCredential',name:full||n,dateCreated:String(y),credentialCategory:'certificate',recognizedBy:{'@type':'Organization',name:o}}))),
  seeks:{'@type':'Demand',name:'Data science, data engineering or analytics role',description:SEEK},sameAs:LINKS.map(l=>l[1])};
const SITE={'@type':'WebSite','@id':U+'/#site',url:U+'/',name:'Ndifreke Ekanem',inLanguage:'en',author:{'@id':U+'/#me'}};
const list={'@type':'ItemList',name:'Projects by Ndifreke Ekanem',numberOfItems:PROJECTS.length,itemListElement:PROJECTS.map((p,i)=>({'@type':'ListItem',position:i+1,url:page(p),name:p.n}))};

// Main page: fill the marked parts
let s=fs.readFileSync('index.html','utf8');
const fill=(k,v)=>{const a=`<!--${k}-->`,b=`<!--/${k}-->`,i=s.indexOf(a),j=s.indexOf(b);if(i<0||j<i)throw Error('index.html has no '+k+' marker');s=s.slice(0,i+a.length)+v+s.slice(j)};
fill('ld',ld({'@context':'https://schema.org','@graph':[{'@type':'ProfilePage','@id':U+'/',url:U+'/',name:'Ndifreke Ekanem, data scientist',inLanguage:'en',dateCreated:'2026-12-29T00:00:00+01:00',dateModified:day+'T00:00:00+01:00',isPartOf:{'@id':U+'/#site'},mainEntity:{'@id':U+'/#me'}},ME,SITE,list,
  {'@type':'VideoObject',name:'Meet Ndifreke Ekanem in 50 seconds',description:'An animated introduction to Ndifreke Ekanem: past projects and the roles of interest.',thumbnailUrl:U+'/assets/meet.jpg',contentUrl:U+'/assets/meet.mp4',uploadDate:'2026-12-29T12:33:47+01:00',duration:'PT51S'}]}));
fill('wl',LEAD.map(k=>PROJECTS.find(p=>p.k===k)).map(p=>`<a href="projects/${p.k}/" data-open="${p.k}">${h(p.n)}</a>`).join(''));
fill('pk',PROJECTS.map(p=>`<button type="button" data-k="${p.k}" aria-pressed="false">${h(p.n)}<small>${h(p.t)}</small></button>`).join(''));
const PX=require('./pics.js');
fill('deck',GROUPS.map(c=>`<div class="gl">${c}</div>`+PROJECTS.filter(p=>p.c===c).map(p=>`<a class="c" href="projects/${p.k}/" data-open="${p.k}"><svg viewBox="0 0 100 80" aria-hidden="true"><g class="q0">${PX[p.k][0]}</g><g class="q1">${PX[p.k][1]}</g></svg><span class="tx"><small>${h(p.t)}</small><b>${h(p.n)}</b><i>${h(first(p))}</i></span></a>`).join('')).join(''));
fill('jobs',JOBS.map(j=>`<div class="emp ${j[5]||''}"><p>${h(j[0])}${j[3]?'<br>'+h(j[3]):''}</p><div><h3>${h(j[1])}</h3><p>${h(j[2])}</p></div><ul>${j[4].map(x=>`<li>${h(x)}</li>`).join('')}</ul></div>`).join(''));
const certs=([o,c])=>`<h4>${o}</h4><ul>${c.map(([n,y])=>`<li>${n.replace('Power BI','Power&nbsp;BI')}<span>${y}</span></li>`).join('')}</ul>`;
fill('CERTS',`<h3 class="big">${NCERT} certificates</h3>${CERTS.map(c=>`<div>${certs(c)}</div>`).join('')}`);
fill('LEARN',`<h3 class="big">Learning in 2027</h3>${LEARN.map(([a,t])=>`<div><h4>${a}</h4><ul>${t.map(([n,x])=>`<li>${n}${x?`<span>${x}</span>`:''}</li>`).join('')}</ul></div>`).join('')}`);
// Small pictures for the sheets: .q0 shows before the merge, .q1 after it
const dot=(i,c,r=5)=>`<circle cx="${12+i%10*19.5}" cy="${14+Math.floor(i/10)*21}" r="${r}" fill="${c}"/>`,PIC={
  swipe:['<rect x="4" y="36" width="192" height="26" fill="#e3e5ea"/><rect x="4" y="36" width="115" height="26" fill="#ff6a3d"/><path d="M119 26v46" stroke="#0f1220" stroke-width="4"/><path d="M112 88H14m10-9-10 9 10 9" fill="none" stroke="#0f1220" stroke-width="3"/>','<rect x="4" y="36" width="115" height="26" fill="#8b90a3"/><rect x="119" y="36" width="77" height="26" fill="#1f2f86"/><path d="M84 90l12 11 22-25" fill="none" stroke="#1f2f86" stroke-width="5"/>'],
  vault:['<path d="M6 78l24-12 24 6 24-20 24 8 22-14" fill="none" stroke="#8b90a3" stroke-width="4"/><path d="M4 100h192" stroke="#c9cbd0" stroke-width="2"/>','<path d="M124 46l70-34v52z" fill="#1f2f86" opacity=".18"/><path d="M6 78l24-12 24 6 24-20 24 8 22-14" fill="none" stroke="#1f2f86" stroke-width="4"/><path d="M124 46l70-12" stroke="#1f2f86" stroke-width="4" stroke-dasharray="4 6"/><circle cx="78" cy="52" r="8" fill="#ff6a3d"/><path d="M4 100h192" stroke="#c9cbd0" stroke-width="2"/>'],
  box:['<rect x="30" y="12" width="140" height="84" fill="none" stroke="#8b90a3" stroke-width="3" stroke-dasharray="7 7"/><path d="M50 36h70M50 54h90M50 72h50" stroke="#c9cbd0" stroke-width="5"/>','<rect x="30" y="12" width="140" height="24" fill="#1f2f86"/><rect x="30" y="42" width="140" height="24" fill="#1f2f86"/><rect x="30" y="72" width="140" height="24" fill="#1f2f86"/><path d="M44 24h40M44 54h64M44 84h52" stroke="#fff" stroke-width="4"/>'],
  predifi:[Array.from({length:50},(_,i)=>dot(i,'#ff6a3d')).join(''),Array.from({length:50},(_,i)=>[7,22,31,45].includes(i)?dot(i,'#1f2f86',8):dot(i,'#d5d8e0')).join('')],
  xelma:['<circle cx="44" cy="54" r="30" fill="none" stroke="#ff6a3d" stroke-width="5"/><path d="M44 36v18l13 9" fill="none" stroke="#ff6a3d" stroke-width="5"/><path d="M90 54h92m-14-12 14 12-14 12" fill="none" stroke="#0f1220" stroke-width="4"/>','<circle cx="44" cy="54" r="30" fill="none" stroke="#8b90a3" stroke-width="5"/><path d="M44 36v18l13 9" fill="none" stroke="#8b90a3" stroke-width="5"/><path d="M90 54h34" stroke="#8b90a3" stroke-width="4"/><path d="M134 14v80" stroke="#1f2f86" stroke-width="12"/><path d="M158 42l24 24m0-24-24 24" stroke="#1f2f86" stroke-width="5"/>']};
fill('PULLS',PULLS.map(p=>`<a class="pc" href="${p.u}" data-pull="${p.k}"><small>${h(p.t)}</small><b>${h(p.n)}</b><svg viewBox="0 0 200 108" aria-hidden="true"><g class="q0">${PIC[p.k][0]}</g><g class="q1">${PIC[p.k][1]}</g></svg><span class="ln"><span class="q0"><i>Before</i>${h(p.p)}</span><span class="q1"><i>After</i>${h(p.s)}</span></span><u>See how it works</u></a>`).join(''));
save('index.html',s);

// Project pages
const icon=s.match(/<link rel="icon"[^\n]*>/)[0];
const shell=(o,body)=>`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${h(o.title)}</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${h(o.desc)}"><meta name="author" content="Ndifreke Ekanem"><link rel="canonical" href="${o.url}">
<meta property="og:type" content="${o.type}"><meta property="og:site_name" content="Ndifreke Ekanem"><meta property="og:url" content="${o.url}"><meta property="og:title" content="${h(o.title)}"><meta property="og:description" content="${h(o.desc)}"><meta property="og:image" content="${o.img}"><meta name="twitter:card" content="summary_large_image">
${icon}
<link rel="stylesheet" href="/assets/page.css">${o.demo?'<link rel="stylesheet" href="/assets/demos.css">':''}
${ld({'@context':'https://schema.org','@graph':o.graph})}</head>
<body><header><a class="me" href="/">Ndifreke Ekanem</a><nav aria-label="Site"><a href="/projects/">All projects</a><a href="/#experience">Experience</a><a href="/#contact">Contact</a></nav></header>
<main>${body}</main>
${o.demo?['cities','viction','data','demos'].map(f=>`<script src="/assets/${f}.js"></script>`).join(''):''}<footer><h2>Need work like this?</h2><p>${SEEK}</p><p class="btns"><a class="btn hot" href="/#contact">Contact me</a>${LINKS.slice(0,2).map(l=>`<a class="btn" href="${l[1]}">${l[0]}</a>`).join('')}</p></footer></body></html>
`;
const more=p=>{const m=MORE[p.k];if(!m)throw Error('No details for '+p.k);const li=A=>A.map(x=>`<li>${h(x)}</li>`).join('');const sec=(t,A)=>A?`<section><h2>${t}</h2><ul>${li(A)}</ul></section>`:'';return`${m.flow?`<ol class="flow" aria-label="How the data moves">${li(m.flow)}</ol>`:''}<div class="deep"><section><h2>The data</h2><p>${h(m.data)}</p></section><section><h2>How I built it</h2><ol>${li(m.steps)}</ol></section>${sec('What went wrong, and the fix',m.wrong)}${sec('How I know it works',m.tests)}<section><h2>What it shows</h2><ul>${li(m.found)}</ul></section>${sec('What I would do next',m.next)}<section><h2>What each tool does</h2><dl class="perf">${m.parts.map(x=>`<dt>${h(x[0])}</dt><dd>${h(x[1])}</dd>`).join('')}</dl></section></div>`};
const crumbs=(...L)=>({'@type':'BreadcrumbList',itemListElement:L.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))});
const who={'@type':'Person','@id':U+'/#me',name:'Ndifreke Ekanem',url:U+'/'};
PROJECTS.forEach((p,i)=>{
  const [w,ht]=size(`assets/${p.i}.webp`),nx=PROJECTS[(i+1)%PROJECTS.length],img=`${U}/assets/og/${p.k}.jpg`,code=p.l.map(l=>l[1]).find(x=>x.startsWith('https://github.com/'));
  if(!fs.existsSync(`assets/og/${p.k}.jpg`))console.warn('No sharing picture: assets/og/'+p.k+'.jpg');
  const alt=p.i.startsWith('art-')?`Illustration for ${p.n}`:`Screenshot of ${p.n}`,desc=cut(p.s+' '+p.r);
  const media=`<div class="pgd" data-demo="${p.k}"><img src="/assets/${p.i}.webp" width="${w}" height="${ht}" alt="${h(alt)}"></div>`,perf=p.perf?`<h2>How it performs</h2><dl class="perf">${p.perf.map(x=>`<dt>${h(x[0])}</dt><dd>${h(x[1])}</dd>`).join('')}</dl>`:'';
  save(`projects/${p.k}/index.html`,shell({title:`${p.n}: ${p.t} project by Ndifreke Ekanem`,desc,url:page(p),type:'article',img,demo:1,graph:[
    {'@type':'CreativeWork','@id':page(p),url:page(p),name:p.n,headline:p.n,description:p.s,abstract:p.r,genre:p.c,keywords:p.t.split(' and ').concat(p.c).join(', '),image:img,inLanguage:'en',creator:who,author:who,isPartOf:{'@id':U+'/#site'},...(code?{sameAs:code}:{})},
    crumbs(['Home',U+'/'],['Projects',U+'/projects/'],[p.n,page(p)])]},
  `<article><p class="tool">${h(p.t)}, ${h(p.c.toLowerCase())}</p><h1>${h(p.n)}</h1><p class="lead">${h(p.s)}</p>${media}<div class="cols"><section><h2>Problem</h2><p>${h(p.p)}</p></section><section><h2>What I did</h2><p>${h(p.d)}</p></section><section><h2>Result</h2><p>${h(p.r)}</p></section><section><h2>Limit</h2><p>${h(p.x)}</p></section></div>${more(p)}${perf}${p.l.length?`<p class="btns">${p.k==='educhain'?'<button type="button" class="btn hot" data-live="educhain">Open the live site here</button>':''}${p.l.map(l=>`<a class="btn" href="${h(l[1][0]==='#'?'/'+l[1]:l[1])}">${h(l[0])}</a>`).join('')}</p>`:''}</article><p class="next">Next project: <a href="/projects/${nx.k}/">${h(nx.n)}</a></p>`));
});
save('projects/index.html',shell({title:'Projects by Ndifreke Ekanem, data scientist',desc:'Twenty data projects by Ndifreke Ekanem in SQL, Rust, TypeScript, Python, R, Excel, Power BI and Tableau, each with its result and its limits.',url:U+'/projects/',type:'website',img:U+'/assets/meet.jpg',graph:[{'@type':'CollectionPage','@id':U+'/projects/',url:U+'/projects/',name:'Projects by Ndifreke Ekanem',author:who,isPartOf:{'@id':U+'/#site'},mainEntity:list},crumbs(['Home',U+'/'],['Projects',U+'/projects/'])]},
  `<h1>All my projects</h1><p class="lead">Each page has the problem, what I did, the result and its limits.</p>`+GROUPS.map(g=>`<h2>${g}</h2><ul class="all">${PROJECTS.filter(p=>p.c===g).map(p=>`<li><a href="/projects/${p.k}/">${h(p.n)}</a> <span class="tool">${h(p.t)}</span><br>${h(p.s)}</li>`).join('')}</ul>`).join('')));

// Plain text for AI agents, robots and sitemap
const contact=[`- Contact buttons: ${U}/#contact`,...LINKS.map(l=>`- ${l[0]}: ${l[1]}`)].join('\n');
save('llms.txt',`# Ndifreke Ekanem

> ${ABOUT}

${SEEK}

## Profile

- [Full profile as plain text](${U}/llms-full.txt): experience, education, awards, certificates, skills and every project
- [Main site](${U}/): interactive version, with demos
- [All projects](${U}/projects/): index of project pages

${GROUPS.map(g=>`## ${g}\n\n`+PROJECTS.filter(p=>p.c===g).map(p=>`- [${p.n}](${page(p)}): ${p.t}. ${p.s}`).join('\n')).join('\n\n')}

## Contact

${contact}
`);
save('llms-full.txt',`# Ndifreke Ekanem

${ABOUT}

Website: ${U}/
Updated: ${day}

## Looking for

${SEEK}

## Contact

${contact}

## Skills

${SKILLS.join(', ')}

## Experience

${JOBS.filter(j=>!j[5]).map(j=>`### ${j[2]}, ${j[1]}\n\n${j[0]}.${j[3]?' '+j[3]+'.':''}\n\n${j[4].map(x=>'- '+x).join('\n')}`).join('\n\n')}

Merged pull requests in other people's projects: ${PRS}

${PULLS.map(p=>`### ${p.n}, merged ${p.d}\n\n${p.what} ${p.u}\n\n- Before: ${p.before}\n- After: ${p.after}\n- How it works: ${p.how.join(' ')}\n- Parts: ${p.arch.map(a=>a[0]+(a[2]?' (mine)':'')).join(', ')}\n- Limit: ${p.limit}`).join('\n\n')}

## Education

${JOBS.filter(j=>j[5]).map(j=>`${j[2]}, ${j[1]}, ${j[0]}. ${j[4].join(' ')}`).join('\n\n')}

## Awards

${AWARDS.map(a=>'- '+a).join('\n')}

## Certificates

${CERTS.map(([o,c])=>`- ${o}: ${c.map(([n,y,full])=>`${full||n} (${y})`).join('; ')}`).join('\n')}

## Learning in 2027

${LEARN.map(([a,t])=>`- ${a}: ${t.map(([n,x])=>n+(x?` (${x.toLowerCase()})`:'')).join('; ')}`).join('\n')}

## Projects

${PROJECTS.map(p=>`### ${p.n}\n\nTools: ${p.t}. Type: ${p.c}. Page: ${page(p)}\n\n${p.s}\n\n- Problem: ${p.p}\n- What I did: ${p.d}\n- Result: ${p.r}\n${(p.perf||[]).map(x=>`- ${x[0]}: ${x[1]}\n`).join('')}- Limit: ${p.x}\n- Data: ${MORE[p.k].data}\n- Steps: ${MORE[p.k].steps.join(' ')}\n${[['What went wrong, and the fix','wrong'],['How I know it works','tests'],['What I would do next','next']].filter(x=>MORE[p.k][x[1]]).map(x=>`- ${x[0]}: ${MORE[p.k][x[1]].join(' ')}\n`).join('')}- What it shows: ${MORE[p.k].found.join(' ')}${p.l.map(l=>`\n- ${l[0]}: ${abs(l[1])}`).join('')}`).join('\n\n')}
`);
save('robots.txt',`# Search engines and AI agents are welcome.
# Plain-text profile: ${U}/llms-full.txt
User-agent: *
Allow: /

Sitemap: ${U}/sitemap.xml
`);
save('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[U+'/',U+'/projects/',...PROJECTS.map(page)].map(u=>`<url><loc>${u}</loc><lastmod>${day}</lastmod></url>`).join('\n')}
</urlset>
`);
console.log('Built',PROJECTS.length,'project pages');
