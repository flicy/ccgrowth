import {areas,orbit,gauge} from './orbit.js';
import {profile,projects} from './content.js';
import {socialLinks} from './social.js';
import {home} from './home-content.js';
const copy={
 zh:{title:'Chris 崔莹 — 数据产品与 AI 增长',nav:['作品','关于','一起做点事'],eyebrow:'CHRIS CUI / 产品 · AI · 增长',headline:['保持好奇，','动手','创造。'],intro:'我是 Chris 崔莹。做数据产品，也用 AI 把生活和工作里的问题，变成一件件能用的作品。',explore:'看看我的作品',contact:'来聊聊',note:'一边做产品，一边探索世界。',selected:'精选作品',selectedNote:'一些亲手做出来的答案。',archive:'浏览全部作品',project:'查看作品',about:'从广告投放到\n智能联络中心',bio:'在品友互动，我做广告投放和数据平台。后来在滴滴研究怎么把路线讲清楚，在火山引擎做营销数据平台和 CDP。现在是马上消费金融的数据产品专家，负责数据资产平台和智能联络中心。',bio2:'工作之外，我是鸭觅美食推荐官，做餐饮视觉设计，也在音乐、运动和旅行里收集灵感。',roles:['数据产品与增长','AI 产品构建','分享与社区'],careerLabel:'曾经与正在',teaching:'讲师与分享',community:'两个社区，一档播客',communityNote:'我主理 GrowthCore、共建 Growthify，也在 INLOOP 采访创业者和产品人。',services:'一起做点什么？',servicesNote:'如果你正在做 AI 产品、探索海外增长，或希望让团队把 AI 真正用起来，我们可以一起做点事。',serviceNames:['海外增长','人才与团队','Agent 与实战'],serviceText:['从用户问题、产品体验到海外冷启动，把想法放进真实场景验证。','围绕真实岗位需求，帮助团队找到合适的 AI 与增长人才。','从实际案例出发，用工作坊、分享和社区协作一起动手。'],serviceCta:'查看相关实践',hello:['有个想法？','来聊聊。'],helloText:'产品合作、实战分享，或一个刚冒出来的想法。',email:'发邮件',copy:'复制邮箱',copied:'已复制',copyFail:'请手动复制',wechat:'微信与公众号',close:'关闭',footer:'持续探索，持续创造。',all:'全部',join:'加入产品体验群',qr:'CCGrowth在出海增长',skip:'跳到正文'},
 en:{title:'Chris Cui — Data products & AI growth',nav:['Work','About','Let’s collaborate'],eyebrow:'CHRIS CUI / PRODUCT · AI · GROWTH',headline:['Stay curious.','Make',' things.'],intro:'I’m Chris Cui. I build data products and turn everyday questions into useful things with AI.',explore:'Explore my work',contact:'Say hello',note:'Building products. Exploring the world.',selected:'Selected work',selectedNote:'A few questions I answered by making.',archive:'Explore all work',project:'View project',about:'From ad platforms\nto contact centers',bio:'My experience at iPinYou, DiDi, ByteDance Volcengine and Mashang Consumer Finance spans marketing, data platforms and intelligent products. I also build AI products, workflows and communities—starting with a concrete problem, making a first version, and learning from real feedback.',bio2:'Outside work, I explore food, design menus and posters for restaurants, and find inspiration in music, sport and travel.',roles:['Data & growth','Building with AI','Sharing & community'],careerLabel:'Along the way',teaching:'Teaching & sharing',community:'Two communities and a podcast',communityNote:'Connecting through projects, conversations and new ideas.',services:'Start with a real question.',servicesNote:'Building an AI product, exploring international growth, or helping a team put AI to use? Let’s make something together.',serviceNames:['International growth','Talent & teams','Agents & practice'],serviceText:['From user needs and product experience to international launches—test ideas in the real world.','Help teams find AI and growth talent around concrete hiring needs.','Hands-on workshops, talks and community projects, grounded in practical examples.'],serviceCta:'Explore the practice',hello:['The next interesting thing.','Let’s make it.'],helloText:'A collaboration, a workshop, or the beginning of an idea.',email:'Send an email',copy:'Copy email',copied:'Copied',copyFail:'Please copy manually',wechat:'WeChat',close:'Close',footer:'Always curious. Always making.',all:'All',join:'Join a product beta group',qr:'CCGrowth在出海增长',skip:'Skip to content'}
};
export function mountHome(base){
 let lang=new URL(location.href).searchParams.get('lang')==='en'?'en':'zh';

 const root=document.querySelector('#app');
 document.body.classList.add('home-page');
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const t=s=>typeof s==='string'?s:s?.[lang]||'';
 const asset=p=>base+p.replace(/^\//,'');
 const href=id=>`${base}projects/${id}/`+(lang==='en'?'?lang=en':'');
 const find=id=>projects.find(p=>p.id===id);
 let selected='all';
 const l=(zh,en)=>lang==='zh'?zh:en;
 function render(){
 const c=copy[lang];const existing=home[lang];
 document.documentElement.lang=lang==='zh'?'zh-CN':'en';document.title=c.title;
 document.querySelector('.skip-link').textContent=c.skip;
 root.innerHTML=`
 <header class="studio-header" id="top"><a class="studio-brand" href="#top"><img width="35" height="35" src="${asset('assets/mark.svg')}" alt="">CCGrowth</a>
 <nav><a href="#work">${c.nav[0]}</a><a href="#about">${c.nav[1]}</a><a href="#services">${l('合作','Services')}</a><a href="#community">${l('社区','Community')}</a></nav>
 <button id="language">${l('EN','中文')}</button><a class="connect" href="#contact">${l('联系我','Contact')} ↗</a></header>
 <main id="content"><section class="studio-hero">
 <div class="hero-copy"><div class="kicker"><i></i> PRODUCT & GROWTH INDEX</div>
 <h1>Chris Cui<span>.</span></h1>
 <h2>${l('崔莹 · 数据产品与 AI 增长','Data products & AI growth')}</h2>
 <p>${l('我在马上消费金融做数据产品，也在业余时间开发 AI 应用。我做了把照片编成书的遇己，也主理 GrowthCore、共建 Growthify，和创业者一起探索海外增长。','I build data products at Mashang Consumer Finance and make AI apps after hours. I created Yujee for photo books, run GrowthCore and co-build Growthify to explore international growth with founders.')}</p>
 <div class="studio-actions"><a class="studio-button" href="#work">${l('探索作品','Explore work')} ↓</a><a href="#about">${l('关于我','About me')} ↗</a><a href="${base}local-ai-lab/">Local AI Lab ↗</a></div></div>
 ${orbit(projects,lang,href,t,esc)}
 </section>
 <div class="legend">${areas.map(([key,zh,en,color])=>{
   const count=projects.filter(p=>p.group===key).length;
   return `<button data-filter="${key}" style="--tone:${color}">
    ${gauge(count,projects.length)}<span>${l(zh,en)}<strong>${count} <small>/ ${projects.length}</small></strong></span>
    <span aria-hidden="true">↘</span></button>`;
 }).join('')}</div>
 <section id="work" class="studio-section"><div class="studio-section-head"><div><div class="kicker">01 / WORK INDEX</div><h2>${l('作品索引','Work index')}</h2></div>
 <a class="archive-link" href="${base}projects/${lang==='en'?'?lang=en':''}">${l('搜索全部作品','Search all projects')} ↗</a></div>
 <div class="tabs">${[['all','精选','Featured'],...areas].map(([key,zh,en])=>`<button data-filter="${key}">${l(zh,en)}</button>`).join('')}</div>
 <div class="project-rows"></div></section>
 <section class="about-studio studio-section" id="about"><div class="about-title"><p class="studio-eyebrow">02 / PROFILE</p><h2>${c.about.replace('\n','<br>')}</h2><div class="about-monogram" aria-hidden="true">C<span>↗</span></div><span class="about-location">CHRIS CUI · 崔莹<br>BEIJING / EVERYWHERE</span></div><div class="about-copy"><p class="bio-lead">${c.bio}</p><p>${c.bio2}</p><div class="about-tags">${c.roles.map(x=>`<span>${x}</span>`).join('')}</div><div class="teaching-line"><p class="studio-eyebrow">${c.teaching}</p><p>Datawhale AI · 豆包工作 · GrokBot / SpaceXAI</p></div></div></section>
 <section class="studio-section practice-section" id="services"><div class="studio-section-head"><div><p class="studio-eyebrow">03 / SERVICES</p><h2>${c.services}</h2></div><p class="section-aside">${c.servicesNote}</p></div><div class="practice-list">${c.serviceNames.map((n,i)=>`<details class="practice"><summary><span class="practice-number">0${i+1}</span><h3>${n}</h3><p>${c.serviceText[i]}</p><span class="practice-toggle">+</span></summary><div class="practice-detail">${existing.services.stages[i].items.map(([name,desc,status,url])=>`<a href="${esc(url)}" ${url.startsWith('https')?'target="_blank" rel="noopener noreferrer"':''}><div><strong>${esc(name)}</strong><p>${esc(desc)}</p></div><span>↗</span></a>`).join('')}</div></details>`).join('')}</div></section>
 <section class="studio-section community-section" id="community"><div class="studio-section-head"><div><p class="studio-eyebrow">04 / COMMUNITY</p><h2>${c.community}</h2><p>${c.communityNote}</p></div></div><div class="community-grid">${['growthcore','growthify','inloop'].map((id,i)=>{const p=find(id);return `<a class="community-item" href="${href(id)}"><span class="community-number">0${i+1} / ${esc(t(p.category))}</span><h3>${id==='growthcore'?'GrowthCore':id==='growthify'?'Growthify':'INLOOP'} <span>↗</span></h3><p>${esc(t(p.description))}</p></a>`}).join('')}</div></section>
 <section class="studio-contact" id="contact"><div class="contact-top"><p class="studio-eyebrow">05 / CONTACT</p><span class="live-dot"></span></div><h2>${c.hello[0]}<br><em>${c.hello[1]}</em></h2><p>${c.helloText}</p><div class="studio-actions"><a class="studio-button" href="mailto:${esc(profile.email)}">${c.email} <span>↗</span></a><button class="quiet-link" id="copy-email">${c.copy} <span>＋</span></button><button class="quiet-link" data-qr>${c.wechat} ↗</button></div><div class="contact-bottom"><a class="email-address" href="mailto:${esc(profile.email)}">${esc(profile.email)}</a><div class="studio-socials">${socialLinks.map(s=>s.action==='wechat'?`<button data-qr aria-label="${c.wechat}"><img src="${asset(s.image)}" alt="">${c.wechat}</button>`:`<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer"><img src="${asset(s.image)}" alt="">${esc(t(s.label))}<span>↗</span></a>`).join('')}<a href="${esc(profile.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div></div><a class="join-link" href="${asset('join/')}">${c.join} ↗</a></section></main>
 <footer class="studio-footer"><div><span>© ${new Date().getFullYear()} CHRIS CUI</span><span>${c.footer}</span><a href="#top">BACK TO TOP ↑</a></div><p aria-hidden="true">CCGROWTH<span>↗</span></p></footer>
 <dialog id="qr" aria-labelledby="qr-title"><button id="qr-close" aria-label="${c.close}">×</button><h2 id="qr-title">${c.qr}</h2><img src="${asset('assets/wechat-official.jpg')}" width="280" height="280" alt="${c.wechat}"><p>${lang==='zh'?'用微信扫一扫，保持联系。':'Scan with WeChat. Let’s stay in touch.'}</p></dialog><div class="toast" id="toast" role="status" aria-live="polite"></div>`;
 bind();
 }
 function bind(){
  const c=copy[lang];const qr=document.querySelector('#qr');
  const caption=root.querySelector('figcaption');
  const hint=l('每格一件作品 · 点击查看详情','One segment per project · Select to explore');
  caption.textContent=hint;
  const sectors=root.querySelectorAll('.orbit a');
  sectors.forEach(el=>{
    el.onfocus=el.onmouseenter=()=>caption.textContent=el.getAttribute('aria-label');
    el.onblur=el.onmouseleave=()=>caption.textContent=hint;
  });
  function filter(key){
    selected=key;
    root.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===key)));
    sectors.forEach(a=>a.classList.toggle('dim',key!=='all'&&a.dataset.area!==key));
    const items=key==='all'?['yujee','fitcrew','daytap','growth-workbench','ling','growthcore'].map(find):projects.filter(p=>p.group===key);
    root.querySelector('.project-rows').innerHTML=items.map((p,i)=>{
      const [,zh,en,color]=areas.find(a=>a[0]===p.group);
      return `<a class="entry" href="${href(p.id)}" style="--tone:${color}">
        <small><i></i>${l(zh,en)}</small><div><h3>${esc(t(p.title))}</h3><p>${esc(t(p.description))}</p></div>
        <span>${esc(t(p.status))}</span><b>↗</b></a>`;
    }).join('');
  }
  root.querySelectorAll('[data-filter]').forEach(b=>{
    b.onclick=()=>{filter(b.dataset.filter);if(b.closest('.legend'))root.querySelector('#work').scrollIntoView()};
  });
  filter(selected);
  root.querySelectorAll('[data-qr]').forEach(b=>b.onclick=()=>qr.showModal());
  document.querySelector('#qr-close').onclick=()=>qr.close();
  qr.onclick=e=>{if(e.target===qr){const r=qr.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)qr.close();}};
  document.querySelector('#language').onclick=()=>{const y=scrollY;lang=lang==='zh'?'en':'zh';const u=new URL(location.href);lang==='en'?u.searchParams.set('lang','en'):u.searchParams.delete('lang');history.replaceState(null,'',u);render();scrollTo({top:y,behavior:'instant'});};
  document.querySelector('#copy-email').onclick=async()=>{const toast=document.querySelector('#toast');try{await navigator.clipboard.writeText(profile.email);toast.textContent=c.copied+' · '+profile.email;}catch{toast.textContent=c.copyFail+' · '+profile.email;}toast.classList.add('visible');setTimeout(()=>toast.classList.remove('visible'),3500);};
  // Motion is handled in CSS.
 }
 render();
 const aliases={hello:'top',build:'work',data:'services',workflow:'services',life:'community',products:'work',speaking:'about',skills:'work'};
 const id=location.hash.slice(1);if(id)requestAnimationFrame(()=>document.getElementById(aliases[id]||id)?.scrollIntoView());
}