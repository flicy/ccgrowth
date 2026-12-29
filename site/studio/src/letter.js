import {projects} from './catalog.js';
import {notes} from './notes.js';
const query=new URLSearchParams(location.search),en=query.get('lang')==='en',lang=en?'en':'zh';
const l=(a,b)=>en?b:a,t=a=>typeof a==='string'?a:a?.[lang]||'',p=id=>projects.find(x=>x.id===id);
const url=(q='')=>'./'+(q||en?'?'+[q,en?'lang=en':''].filter(Boolean).join('&'):'');
const work=(id,label)=>`<a class="inline" href="${url('work='+id)}">${label||t(p(id).title)}</a>`;
const route=location.pathname.match(/\/projects(?:\/([^/]+))?\/?$/);
const project=query.get('work')||route?.[1],article=query.get('read'),page=query.get('page')||(route&&!project?'works':null);
const alt=new URL(location.href);en?alt.searchParams.delete('lang'):alt.searchParams.set('lang','en');
document.documentElement.lang=lang;
const nav=`<header><a href="${url()}" class="logo"><b>✳</b> Chris Cui</a><nav><a href="${url('page=writing')}">${l('文章','Notes')}</a><a href="${url('page=works')}">${l('作品','Work')}</a><a href="${url()}#about">${l('关于','About')}</a></nav><a class="lang" href="${alt}">${l('EN','中')}</a><a class="touch" href="${escapeAttr(location.pathname+location.search)}#contact">${l('联系我','Hello')} ↗</a></header>`;
const socials=[['red','小红书','Xiaohongshu','https://xhslink.com/m/88kj9f5KjYt'],['jike','即刻','Jike','https://okjk.co/83n25s'],['x','X','X','https://x.com/chriscccgrowth?s=21'],['bonjour','Bonjour','Bonjour','https://bonjour.bio/ccgrowth'],['git','GitHub','GitHub','https://github.com/flicy']];
const footer=`<footer id="contact"><div class="wrap"><div class="label">CONTACT　/　CCGROWTH</div><h2>${l('最近在折腾什么？','What are you working on?')}</h2><a class="mail" href="mailto:chriscuiying@gmail.com">chriscuiying@gmail.com ↗</a> <button id="copy">${l('复制邮箱','Copy email')}</button><div class="social"><button id="wx">${l('公众号','WeChat')} ↗</button>${socials.map(([id,a,b,u])=>`<a class="${id}" href="${u}" target="_blank" rel="noopener">${l(a,b)} ↗</a>`).join('')}</div><div class="end"><a href="./local-ai-lab/">Local AI Lab ↗</a><a href="https://flicy.github.io/ccgrowth/join/">${l('加入产品体验群','Join a beta group')} ↗</a><a href="${escapeAttr(location.pathname+location.search)}#top">↑ TOP</a></div></div></footer>
<dialog><button id="close" aria-label="Close">×</button><h3>CCGrowth在出海增长</h3><img width="265" src="assets/wechat-official.jpg" alt="公众号二维码"></dialog>`;
const noteList=(list=notes)=>list.map(n=>`<a class="note" href="${url('read='+n[0])}"><small>${n[1]}　 /　${l(n[4],n[5])}</small><div><h3>${l(n[2],n[3])}</h3><p>${l(n[7],n[8])}</p></div><b>↗</b></a>`).join('');
import {plan} from './plan.js';
const picks=plan.filter(row=>row.place==='首页').map(row=>row.id);
const tiles=()=>picks.map(id=>{const a=p(id);return `<a class="tile ${id}" href="${url('work='+id)}"><div class="art">${id==='daytap'?dayCover(a):a.screenshots.length?`<img alt="" src="${a.screenshots[0].src}" loading="lazy">`:`<h3>${t(a.title).split(' · ')[0]}</h3>`}</div><h3>${t(a.title).split(' · ')[0]} ↗</h3><p>${t(a.description)}</p><small>${t(a.role)}　/　${t(a.status)}</small></a>`}).join('');
const intro=()=>`<main><section class="letter wrap" id="about">
<aside><button id="flip" aria-pressed="false" aria-label="${l('切换照片与 3D 形象','Switch photo and 3D portrait')}"><span class="round"><img src="./assets/chris-smile.png" alt="Chris Cui" width="351" height="343"><span id="portrait"></span></span><span class="hint">↻ <span>3D</span></span></button></aside>
<article>
<h1>${l('你好，我是崔莹。','Hello, I’m Chris.')}</h1>
<p>${l('朋友们叫我 Chris。我住在北京，在马上消费金融做数据产品。以前在品友互动和火山引擎做过广告和营销数据平台，中间还去了一趟滴滴，琢磨怎么把一条路线讲清楚。','My friends call me Chris. I live in Beijing and work on data products at Mashang Consumer Finance. I worked on marketing platforms at iPinYou and Volcengine, with a detour to DiDi to figure out how to explain a route.')}</p>
<p data-point="focus-1" data-shot="1">${l('我有个习惯，碰到舍不得忘的事，就想做个东西把它留下来。路上冒出的念头，抬腕说给','I keep making things to hold on to memories. On a walk I can tell ')}${work('daytap','DayTap')}${l(' 听。手机里舍不得删的照片，用',' a thought from my wrist. My favorite photos go into ')}${work('yujee',l('遇己','Yujee'))}${l(' 做成书。去探月黑客松，我和队友还做了一只会记得孩子昨天讲过什么的',' as a book. At a hackathon, my teammates and I even made a ')}${work('ling',l('羊毛毡小猫','felt kitten'))}${l('。',' that remembers a child’s stories.')}</p>
<p data-point="focus-2" data-shot="2">${l('我也喜欢把做产品的人凑到一起。在','I also bring builders together. At ')}${work('growthcore','GrowthCore')}${l('，大家带着原型来，互相试用。在我和朋友共建的',' we try each other’s prototypes. At ')}${work('growthify','Growthify')}${l('，我们聊 AI 产品和 SaaS 出海，常常从「你的第一个海外用户是怎么来的？」聊起。',' we talk about AI and SaaS abroad. We often start with “How did you find your first customer overseas?”')}</p>
<p data-point="focus-3" data-shot="3">${l('聊得尽兴的时候，我会约对方来录一期','Sometimes a good conversation turns into an episode of ')}${work('inloop',l('好奇回路','INLOOP'))}${l('。没想明白的事，我就写下来。比如做','. Other questions turn into essays. While building ')}${work('fitcrew','FitCrew')}${l(' 时我总在想，',' I kept wondering, ')}<a class="inline" href="${url('read=next')}">${l('数据都收够了，然后呢？','what comes after collecting the data?')}</a></p>
<p>${l('如果你也在做点什么，','Working on something too? ')}<a class="inline" href="${escapeAttr(location.pathname+location.search)}#contact">${l('来聊聊吧。','Say hello.')}</a></p>
<div class="sign">Cheers, Chris <i>✳</i></div>
</article></section>
<section class="wrap block wk-gallery" id="writing"><div class="sectionhead"><h2>${l('最近写的','Recent writing')}</h2><a href="${url('page=writing')}">${l('文章归档','Archive')} ↗</a></div>${noteList()}</section>
<section class="wrap block" id="work"><div class="sectionhead"><h2>${l('做过的东西','Selected work')}</h2><a href="${url('page=works')}">${l('全部作品','All work')} (${projects.length}) ↗</a></div><div class="tiles">${tiles()}</div></section></main>`;
const groups=[['all','全部','All'],['products','产品','Products'],['tools','工具与工作流','Tools'],['prototypes','实验','Experiments'],['community','社群与播客','Community']];
function archive(){
 return `<main class="wrap block"><div class="label">CCGROWTH / PROJECTS</div><h2>${l('作品档案','Work archive')} <sup>${projects.length}</sup></h2><div class="filters">${groups.map(([id,z,e])=>`<button data-g="${id}" aria-pressed="${id==='all'}">${l(z,e)} ${projects.filter(x=>id==='all'||x.group===id).length}</button>`).join('')}<input type="search" placeholder="${l('搜索作品…','Search…')}" aria-label="Search"></div><div id="list"></div></main>`
}
const read=n=>`<main class="reader wrap"><a href="${url('page=writing')}">← ${l('手记','Notes')}</a><div class="label">${n[1]}　·　${l(n[4],n[5])}　·　${l('原稿选编','Adapted from my Chinese draft')}</div><h2>${l(n[2],n[3])}</h2><div lang="zh-CN">${n[9].map(txt=>`<p>${txt}</p>`).join('')}</div><hr>${l('关联作品','Related work')}　${work(n[6])}<p><a href="${url('read='+notes[(notes.indexOf(n)+1)%notes.length][0])}">${l('下一篇','Next essay')} →</a></p></main>`;
function dayCover(a){
 return `<div class="dt-cover" style="--meadow:url(./assets/portfolio/daytap/star-meadow.png)"><div><strong>DayTap</strong><b>${l('说过的事<br>今天能做<br><u>之后能找</u>','Say it.<br>Do it today.<br><u>Find it later.</u>')}</b></div><img class="dt-plan" src="${a.screenshots[1].src}" alt=""><img class="dt-mic" src="${a.screenshots[0].src}" alt=""></div>`
}
function dayDetail(a){
 const steps=[
 [l('抬腕，记下一句话','Capture it on your wrist'),l('走在路上突然想到一个点子，我想抬起手就能记下来。点一下手表上的黄色麦克风，说完再点一下，录音会传到手机。','When an idea comes to me on a walk, I tap the yellow microphone on my watch. A second tap ends the recording and sends it to my phone.')],
 [l('把录音变成今天的待办','Turn a recording into a task'),l('比如评审时听到「界面再改一版，今天六点前完成」。手机把这句话转成文字，提取出要做的事和截止时间，放进「计划」。','“Revise the design by six tonight.” The phone transcribes the feedback, picks out the task and deadline, and adds them to the plan.')],
 [l('回到电脑，接着上次的思路','Pick up where you left off'),l('手机和电脑连上同一个 Wi-Fi，就能在浏览器里翻看记录。搜到那次评审，点开时间戳，回听当时怎么说的。','With both devices on the same Wi-Fi network, I can search my notes in a browser and jump to the exact moment in a review.')]
 ]
 return `<main class="wrap dt-page"><a href="${url('page=works')}">← ${l('全部作品','All work')}</a>
 <div class="dt-head"><h2>DayTap</h2><span>${t(a.role)}</span></div>
 <section class="dt-show"><div class="dt-text"><small>APPLE WATCH　/　iPHONE　/　PC</small><h1>${l('说过的事，<br>今天能做，<br><u>之后能找。</u>','Say it.<br>Do it today.<br><u>Find it later.</u>')}</h1>
 ${steps.map(([title,body],i)=>`<button aria-pressed="${!i}" data-step="${i}"><strong>0${i+1}　${title}</strong><span>${body}</span></button>`).join('')}</div>
 <div class="dt-demo">${a.screenshots.map((s,i)=>`<a href="${s.src}" target="_blank" rel="noopener" ${i?'hidden':''}><img alt="${t(s.caption)}" src="${s.src}"><span>${t(s.caption)}　↗</span></a>`).join('')}</div></section>
 <div class="dt-head"><span>${t(a.status)}</span><a href="${escapeAttr(location.pathname+location.search)}#contact">${l('申请内测','Request beta access')} ↗</a></div></main>`
}

function detail(a){
 if(a.id==='daytap')return dayDetail(a)
 const refs=new Map((a.links||[]).map(x=>[x.url,t(x.label)]));
 const extra={fitcrew:'https://flicy.github.io/cola-pages/fitcrew/','growth-workbench':'https://flicy.github.io/growthos-workbench/','cola-tutorial':'https://flicy.github.io/cola-tutorial/',growthcore:'http://start.growthos.cn'};
 if(a.url||extra[a.id])refs.set(a.url||extra[a.id],l('查看产品','Visit'));
 if(a.repository)refs.set(a.repository,'GitHub');
 const match=notes.find(n=>n[6]===a.id);
 return `<main class="reader wrap"><a href="${url('page=works')}">← ${l('全部作品','All work')}</a><div class="label">${t(a.status)}　·　${t(a.role)}</div><h2>${t(a.title)}</h2><p>${t(a.description)}</p>
 <div class="actions">${[...refs].map(([link,name])=>`<a class="cta" href="${link}" target="_blank" rel="noopener">${name} ↗</a>`).join('')}</div>
 ${a.screenshots.map(s=>`<img src="${s.src}" alt="${t(s.caption)}">`).join('')}
 ${[['problem','起因','Problem'],['workflow','怎么用','How it works'],['availability','体验方式','Access']].map(([key,z,e])=>`<h3>${l(z,e)}</h3><p>${t(a[key])}</p>`).join('')}
 ${match?`<hr><a class="inline" href="${url('read='+match[0])}">${l(match[2],match[3])} ↗</a>`:''}</main>`
}
const n=notes.find(n=>n[0]===article);
const home=!p(project)&&!n&&!page;
const content=p(project)?detail(p(project)):n?read(n):page==='works'?archive():page==='writing'?`<main class="wrap block"><div class="label">CCGROWTH　/　ARCHIVE</div><h2>${l('手记','Writing')}</h2><p>${l('做产品、办活动、学增长时留下的笔记。选自「CCGrowth在出海增长」原稿。','Excerpts from my Chinese writing on building products, community and growth.')}</p>${[...new Set(notes.map(n=>n[1].slice(0,7)))].sort().reverse().map(month=>`<h3 class="month">${month}</h3>${noteList(notes.filter(n=>n[1].startsWith(month))) }`).join('')}</main>`:intro();
function escapeAttr(value){return value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')}
document.body.id='top';document.querySelector('#app').innerHTML=nav+content+footer;
if(!home)document.title=document.querySelector('main h2').textContent+' · Chris Cui';
const qs=s=>document.querySelector(s),dialog=qs('dialog');
qs('#wx').onclick=()=>dialog.showModal();qs('#close').onclick=()=>dialog.close();
qs('#copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('chriscuiying@gmail.com');b.textContent=l('已复制','Copied')}catch{b.textContent='chriscuiying@gmail.com'}};
if(page==='works'){
 let group='all';
 function refresh(){
 const items=projects.filter(a=>(group==='all'||group===a.group)&&JSON.stringify([a.title,a.description,a.role]).toLowerCase().includes(qs('input').value.trim().toLowerCase()));
 qs('#list').innerHTML=items.map(a=>`<a class="note" href="${url('work='+a.id)}"><small>${t(a.category)}</small><div><h3>${t(a.title)}</h3><p>${t(a.description)}</p></div><b>↗</b></a>`).join('')||l('没有匹配的作品，换个词试试。','No matches. Try another search.');
 }
 document.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{group=b.dataset.g;document.querySelectorAll('[data-g]').forEach(k=>k.setAttribute('aria-pressed',String(k===b)));refresh()});qs('input').oninput=refresh;refresh();
}
const steps=[...document.querySelectorAll('[data-step]')]
steps.forEach((b,i)=>b.onclick=()=>{
 steps.forEach(btn=>btn.setAttribute('aria-pressed',String(btn===b)))
 document.querySelectorAll('.dt-demo a').forEach((link,j)=>link.hidden=i!==j)
})
