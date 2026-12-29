// Writes everything search engines and AI agents read, from assets/data.js.
// Run "node build.js" after changing data.js or the page text below.
const fs=require('fs'),U='https://ndifrekeekanem.github.io',day=new Date().toISOString().slice(0,10);
const {PROJECTS,JOBS,PRS}=new Function(fs.readFileSync('assets/data.js','utf8')+';return{PROJECTS,JOBS,PRS}')();
const GROUPS=['Dashboards','Machine learning','Blockchain','Products'],LEAD=['blocra','excel','viction','books','powerbi','asuu','educhain'];
const AWARDS=['Best Infrastructure Tooling, Buidlathon, for BlocRA','2nd place, Viction Chain Hackathon','Bounty winner, Lagos Web3 Hackathon'];
const CERTS=[['freeCodeCamp',['Data Analysis with Python','Machine Learning with Python','Scientific Computing with Python','Data Visualization with D3']],['Great Learning Academy',['SQL for Data Science','Data Visualization with Power BI','TensorFlow with Python']]];
const SKILLS=['Python','SQL','R','Excel','Power BI','Tableau','Machine learning','Data analysis','Data visualization','Dune Analytics','On-chain analysis','Rust','TypeScript','FastAPI'];
const LINKS=[['LinkedIn','https://www.linkedin.com/in/ndifreke-ekanem3101/'],['GitHub','https://github.com/Ndifreke000'],['Dune','https://dune.com/ndii'],['X','https://x.com/ndii_ekanem']];
const SEEK='I am open to data analyst, analytics engineering and data engineering roles, remote or in Abuja.';
const ABOUT='Ndifreke Ekanem is a data scientist, data analyst and instructor in Abuja, Nigeria, who builds dashboards, machine learning models, SQL analysis and data products. Open to work, remote or in Abuja.';

const h=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const ld=o=>`<script type="application/ld+json">${JSON.stringify(o).replace(/</g,'\\u003c')}</script>`;
const abs=l=>l[0]==='#'?U+'/'+l:l,page=p=>`${U}/projects/${p.k}/`,first=p=>p.s.match(/^.*?\.(?= |$)/)?.[0]||p.s;
const cut=(s,n=158)=>s.length<=n?s:s.slice(0,s.lastIndexOf(' ',n-1)).replace(/[,.;:]$/,'')+'…';
const size=f=>{const b=fs.readFileSync(f),t=b.toString('latin1',12,16);return t==='VP8X'?[b.readUIntLE(24,3)+1,b.readUIntLE(27,3)+1]:t==='VP8L'?[(b.readUInt32LE(21)&16383)+1,(b.readUInt32LE(21)>>14&16383)+1]:[b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383]};
const save=(f,s)=>{fs.mkdirSync(require('path').dirname(f),{recursive:true});fs.writeFileSync(f,s)};

// Structured data about me, shared by every page
const ME={'@type':'Person','@id':U+'/#me',name:'Ndifreke Ekanem',url:U+'/',image:U+'/assets/meet.jpg',description:ABOUT,jobTitle:['Data Scientist','Data Analyst','Instructor'],
  address:{'@type':'PostalAddress',addressLocality:'Abuja',addressCountry:'NG'},worksFor:{'@type':'Organization',name:JOBS[0][1]},alumniOf:{'@type':'CollegeOrUniversity',name:'Kaduna State University'},
  knowsAbout:SKILLS,award:AWARDS,hasCredential:CERTS.flatMap(([o,c])=>c.map(name=>({'@type':'EducationalOccupationalCredential',name,credentialCategory:'certificate',recognizedBy:{'@type':'Organization',name:o}}))),
  seeks:{'@type':'Demand',name:'Data analyst, analytics engineering or data engineering role',description:SEEK},sameAs:LINKS.map(l=>l[1])};
const SITE={'@type':'WebSite','@id':U+'/#site',url:U+'/',name:'Ndifreke Ekanem',inLanguage:'en',author:{'@id':U+'/#me'}};
const list={'@type':'ItemList',name:'Projects by Ndifreke Ekanem',numberOfItems:PROJECTS.length,itemListElement:PROJECTS.map((p,i)=>({'@type':'ListItem',position:i+1,url:page(p),name:p.n}))};

// Main page: fill the marked parts
let s=fs.readFileSync('index.html','utf8');
const fill=(k,v)=>{const a=`<!--${k}-->`,b=`<!--/${k}-->`,i=s.indexOf(a),j=s.indexOf(b);if(i<0||j<i)throw Error('index.html has no '+k+' marker');s=s.slice(0,i+a.length)+v+s.slice(j)};
fill('ld',ld({'@context':'https://schema.org','@graph':[{'@type':'ProfilePage','@id':U+'/',url:U+'/',name:'Ndifreke Ekanem, data scientist and data analyst',inLanguage:'en',dateCreated:'2026-12-29T00:00:00+01:00',dateModified:day+'T00:00:00+01:00',isPartOf:{'@id':U+'/#site'},mainEntity:{'@id':U+'/#me'}},ME,SITE,list,
  {'@type':'VideoObject',name:'Meet Ndifreke Ekanem in 50 seconds',description:'An animated introduction to Ndifreke Ekanem: past projects and the roles of interest.',thumbnailUrl:U+'/assets/meet.jpg',contentUrl:U+'/assets/meet.mp4',uploadDate:'2026-12-29T12:33:47+01:00',duration:'PT51S'}]}));
fill('wl',LEAD.map(k=>PROJECTS.find(p=>p.k===k)).map(p=>`<a href="projects/${p.k}/" data-open="${p.k}">${h(p.n)}</a>`).join(''));
fill('deck',GROUPS.map(c=>`<div class="gl">${c}</div>`).join('')+PROJECTS.map(p=>`<a class="c" href="projects/${p.k}/" data-open="${p.k}"><small>${h(p.t)}</small><b>${h(p.n)}</b><span>${h(first(p))}</span></a>`).join(''));
fill('jobs',JOBS.map(j=>`<div class="emp ${j[5]||''}"><p>${h(j[0])}<br>${h(j[3])}</p><div><h3>${h(j[1])}</h3><p>${h(j[2])}</p></div><ul>${j[4].map(x=>`<li>${h(x)}</li>`).join('')}</ul></div>`).join(''));
save('index.html',s);

// Project pages
const icon=s.match(/<link rel="icon"[^\n]*>/)[0];
const shell=(o,body)=>`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${h(o.title)}</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${h(o.desc)}"><meta name="author" content="Ndifreke Ekanem"><link rel="canonical" href="${o.url}">
<meta property="og:type" content="${o.type}"><meta property="og:site_name" content="Ndifreke Ekanem"><meta property="og:url" content="${o.url}"><meta property="og:title" content="${h(o.title)}"><meta property="og:description" content="${h(o.desc)}"><meta property="og:image" content="${o.img}"><meta name="twitter:card" content="summary_large_image">
${icon}
<link rel="stylesheet" href="/assets/page.css">
${ld({'@context':'https://schema.org','@graph':o.graph})}</head>
<body><header><a class="me" href="/">Ndifreke Ekanem</a><nav aria-label="Site"><a href="/projects/">All projects</a><a href="/#experience">Experience</a><a href="/#contact">Contact</a></nav></header>
<main>${body}</main>
<footer><h2>Need work like this?</h2><p>${SEEK}</p><p class="btns"><a class="btn hot" href="/#contact">Contact me</a>${LINKS.slice(0,2).map(l=>`<a class="btn" href="${l[1]}">${l[0]}</a>`).join('')}</p></footer></body></html>
`;
const crumbs=(...L)=>({'@type':'BreadcrumbList',itemListElement:L.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))});
const who={'@type':'Person','@id':U+'/#me',name:'Ndifreke Ekanem',url:U+'/'};
PROJECTS.forEach((p,i)=>{
  const [w,ht]=size(`assets/${p.i}.webp`),clip=fs.existsSync(`assets/clips/${p.k}.mp4`),nx=PROJECTS[(i+1)%PROJECTS.length],img=`${U}/assets/og/${p.k}.jpg`,code=p.l.map(l=>l[1]).find(x=>x.startsWith('https://github.com/'));
  if(!fs.existsSync(`assets/og/${p.k}.jpg`))console.warn('No sharing picture: assets/og/'+p.k+'.jpg');
  const alt=p.i.startsWith('art-')?`Illustration for ${p.n}`:`Screenshot of ${p.n}`,desc=cut(p.s+' '+p.r);
  const media=clip?`<video src="/assets/clips/${p.k}.mp4" poster="/assets/${p.i}.webp" width="${w}" height="${ht}" controls muted loop playsinline preload="none" aria-label="Short clip of ${h(p.n)}"></video>`:`<img src="/assets/${p.i}.webp" width="${w}" height="${ht}" alt="${h(alt)}">`;
  save(`projects/${p.k}/index.html`,shell({title:`${p.n}: ${p.t} project by Ndifreke Ekanem`,desc,url:page(p),type:'article',img,graph:[
    {'@type':'CreativeWork','@id':page(p),url:page(p),name:p.n,headline:p.n,description:p.s,abstract:p.r,genre:p.c,keywords:p.t.split(' and ').concat(p.c).join(', '),image:img,inLanguage:'en',creator:who,author:who,isPartOf:{'@id':U+'/#site'},...(code?{sameAs:code}:{})},
    crumbs(['Home',U+'/'],['Projects',U+'/projects/'],[p.n,page(p)])]},
  `<article><p class="tool">${h(p.t)}, ${h(p.c.toLowerCase())}</p><h1>${h(p.n)}</h1><p class="lead">${h(p.s)}</p>${media}<h2>Problem</h2><p>${h(p.p)}</p><h2>What I did</h2><p>${h(p.d)}</p><h2>Result</h2><p>${h(p.r)}</p><h2>Limit</h2><p>${h(p.x)}</p>${p.l.length?`<p class="btns">${p.l.map(l=>`<a class="btn" href="${h(l[1][0]==='#'?'/'+l[1]:l[1])}">${h(l[1]==='#try'?'Try it on my site':l[0])}</a>`).join('')}</p>`:''}</article><p class="next">Next project: <a href="/projects/${nx.k}/">${h(nx.n)}</a></p>`));
});
save('projects/index.html',shell({title:'Projects by Ndifreke Ekanem: dashboards, machine learning and SQL',desc:'Sixteen data projects by Ndifreke Ekanem in Excel, Power BI, Tableau, Python, R, SQL, Rust and TypeScript, each with its result and its limits.',url:U+'/projects/',type:'website',img:U+'/assets/meet.jpg',graph:[{'@type':'CollectionPage','@id':U+'/projects/',url:U+'/projects/',name:'Projects by Ndifreke Ekanem',author:who,isPartOf:{'@id':U+'/#site'},mainEntity:list},crumbs(['Home',U+'/'],['Projects',U+'/projects/'])]},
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

${JOBS.filter(j=>!j[5]).map(j=>`### ${j[2]}, ${j[1]}\n\n${j[0]}. ${j[3]}.\n\n${j[4].map(x=>'- '+x).join('\n')}`).join('\n\n')}

Merged pull requests in other people's projects: ${PRS}

## Education

${JOBS.filter(j=>j[5]).map(j=>`${j[2]}, ${j[1]}, ${j[0]}. ${j[4].join(' ')}`).join('\n\n')}

## Awards

${AWARDS.map(a=>'- '+a).join('\n')}

## Certificates

${CERTS.map(([o,c])=>`- ${o}: ${c.join(', ')}`).join('\n')}

## Projects

${PROJECTS.map(p=>`### ${p.n}\n\nTools: ${p.t}. Type: ${p.c}. Page: ${page(p)}\n\n${p.s}\n\n- Problem: ${p.p}\n- What I did: ${p.d}\n- Result: ${p.r}\n- Limit: ${p.x}${p.l.map(l=>`\n- ${l[0]}: ${abs(l[1])}`).join('')}`).join('\n\n')}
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
