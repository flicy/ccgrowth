import {projects, profile} from './content.js';
import {filterProducts, findProduct} from './portfolio-data.js';

const escape = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const groups = {
  all: ['全部作品', 'All Work'],
  products: ['AI 产品', 'Products'],
  tools: ['开源与工作流', 'Skills & Tools'],
  prototypes: ['原型与实验', 'Prototypes'],
  community: ['社区与播客', 'Community'],
};

export function mountPortfolio({id = null, base = '/'}) {
  let lang = new URL(location.href).searchParams.get('lang') === 'en' ? 'en' : 'zh';
  let group = 'all';
  let query = '';

  const t = x => (typeof x === 'string' ? x : x?.[lang] || '');
  const l = (a, b) => (lang === 'zh' ? a : b);
  const href = pid => `${base}projects/${encodeURIComponent(pid)}/${lang === 'en' ? '?lang=en' : ''}`;
  const asset = path => base + path.replace(/^\//, '');
  const root = document.querySelector('#app');
  document.body.classList.add('portfolio-page');
  const pageProduct = id ? findProduct(projects, id) : null;

  const image = (p, hero = false) => {
    if (p.screenshots?.length) {
      return `<img class="${hero ? 'product-hero-image' : 'product-card-image'}" src="${escape(asset(p.screenshots[0].src))}" alt="${escape(t(p.screenshots[0].caption))}" ${hero ? '' : 'loading="lazy"'} width="1440" height="960"/>`;
    }
    const flow = (p.features?.[lang] || []).slice(0, 3).map(f => f.title);
    return `
      <div class="editorial-plate ${hero ? 'plate-hero' : ''}" aria-label="${escape(l('作品信息图版', 'Project specification plate'))}">
        <div class="plate-top">
          <span>${escape(t(p.category))}</span>
          <span>${escape(t(p.status))}</span>
        </div>
        <div class="plate-center">
          <strong>${escape(p.mark || 'AI')}</strong>
          <small>${escape(t(p.title))}</small>
        </div>
        ${flow.length ? `<div class="plate-flow">${flow.map(s => `<span>${escape(s)}</span>`).join('<i>→</i>')}</div>` : ''}
      </div>`;
  };

  function card(p, index) {
    return `
      <article class="portfolio-card">
        <a class="product-preview" href="${href(p.id)}" tabindex="-1" aria-hidden="true">${image(p)}</a>
        <div class="portfolio-card-body">
          <div class="product-overline">
            <span>${escape(t(p.category))}</span>
            <span>${String(index + 1).padStart(2, '0')}</span>
          </div>
          <h2><a href="${href(p.id)}">${escape(t(p.title))}</a></h2>
          <p>${escape(t(p.description))}</p>
          <div class="card-foot">
            <span class="card-stage">${escape(t(p.status))}</span>
            <a class="card-details" href="${href(p.id)}">${l('查看档案', 'Read dossier')} <span>→</span></a>
          </div>
        </div>
      </article>`;
  }

  function catalog() {
    const items = filterProducts(projects, {query, group});
    return `
      <main id="portfolio-content" class="portfolio-content">
        <section class="portfolio-heading">
          <p class="eyebrow">CHRIS CUI · WORK ARCHIVE</p>
          <h1>${l('亲手做过的产品与工具，\n逐件摊开。', 'Products, Skills and experiments,\ndocumented one by one.')}</h1>
          <p class="portfolio-lede">${l('每件作品都来自真实的业务或生活问题。这里完整记录它服务谁、怎么运转、当前走到哪一步。', 'Every piece started with a concrete business or everyday problem—documenting who it serves, how it works and its current stage.')}</p>
          <div class="portfolio-count">
            <strong>${projects.length}</strong>
            <span>${l('件 AI 产品、开源 Skill 与社区实践', 'AI products, open-source Skills and community projects')}</span>
          </div>
        </section>

        <div class="catalog-controls">
          <nav class="portfolio-filters" aria-label="${l('作品分类', 'Work categories')}">
            ${Object.entries(groups).map(([k, v]) => `
              <button type="button" data-group="${k}" aria-pressed="${group === k}">
                ${v[lang === 'zh' ? 0 : 1]}
                <small>${k === 'all' ? projects.length : projects.filter(p => p.group === k).length}</small>
              </button>`).join('')}
          </nav>
          <label class="catalog-search">
            <span class="sr-only">${l('搜索作品', 'Search work')}</span>
            <input id="product-search" type="search" placeholder="${l('搜索产品、场景、关键词…', 'Search products, workflows…')}" value="${escape(query)}"/>
          </label>
        </div>

        <p class="catalog-result" role="status">${l('当前展示', 'Showing')} ${items.length} ${l('件作品', 'works')}</p>
        <div class="portfolio-grid">
          ${items.length ? items.map(card).join('') : `<p class="portfolio-empty">${l('没有找到匹配的作品，换个关键词试试。', 'No matching work found. Try another keyword.')}</p>`}
        </div>
        <aside class="portfolio-note">
          ${l('说明：公开上线的产品与开源仓库可直接跳转访问；闭源内测或内部自用工具保留完整功能拆解与界面归档，如需演示可通过首页联系方式沟通。', 'Note: Live products and public repositories link directly; closed-beta or internal tools preserve full workflow documentation and interface captures here.')}
        </aside>
      </main>`;
  }

  function dossier(p) {
    return `
      <main id="portfolio-content" class="product-content">
        <a class="back-to-index" href="${base}projects/${lang === 'en' ? '?lang=en' : ''}">← ${l('返回全部作品', 'Back to all work')}</a>
        <section class="dossier-heading">
          <div>
            <p class="eyebrow">${escape(t(p.category))} · ${escape(t(p.status))}</p>
            <h1>${escape(t(p.title))}</h1>
            <p class="dossier-summary">${escape(t(p.description))}</p>
            <div class="dossier-actions">
              ${p.url
                ? `<a class="portfolio-primary" href="${escape(p.url)}" target="_blank" rel="noopener noreferrer">${escape(t(p.linkLabel))} ↗</a>`
                : `<a class="portfolio-secondary" href="${base}#contact">${l('联系预约演示或内测', 'Reach out for demo / beta')} →</a>`}
              ${(p.links || []).map(a => `<a class="portfolio-secondary" href="${escape(a.url)}" target="_blank" rel="noopener noreferrer">${escape(t(a.label))} ↗</a>`).join('')}
            </div>
          </div>
          <dl class="product-facts">
            <div><dt>${l('适用对象', 'Audience')}</dt><dd>${escape(t(p.audience))}</dd></div>
            <div><dt>${l('承担角色', 'My Role')}</dt><dd>${escape(t(p.role))}</dd></div>
            <div><dt>${l('当前状态', 'Stage')}</dt><dd>${escape(t(p.status))}</dd></div>
          </dl>
        </section>

        ${p.screenshots?.length
          ? `<figure class="dossier-image">${image(p, true)}<figcaption><span>01 / ${l('界面实录', 'INTERFACE CAPTURE')}</span>${escape(t(p.screenshots[0].caption))}</figcaption></figure>`
          : `<div class="dossier-no-image">${image(p, true)}</div>`}

        <section class="dossier-section">
          <div class="section-index">01 / ${l('问题起点', 'THE PROBLEM')}</div>
          <div>
            <h2>${l('为什么要做这件事', 'What problem does it solve?')}</h2>
            <p>${escape(t(p.problem))}</p>
          </div>
        </section>

        <section class="dossier-section">
          <div class="section-index">02 / ${l('运转链路', 'THE WORKFLOW')}</div>
          <div>
            <h2>${l('从输入到交付', 'From input to outcome')}</h2>
            <p class="workflow-line">${escape(t(p.workflow))}</p>
            <div class="feature-list">
              ${p.features[lang].map((f, i) => `
                <article>
                  <span>${String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>${escape(f.title)}</h3>
                    <p>${escape(f.detail)}</p>
                  </div>
                </article>`).join('')}
            </div>
          </div>
        </section>

        ${(p.screenshots || []).slice(1).map((shot, i) => `
          <figure class="dossier-image">
            <img src="${escape(asset(shot.src))}" alt="${escape(t(shot.caption))}" loading="lazy" width="1440" height="960"/>
            <figcaption><span>${String(i + 2).padStart(2, '0')} / ${l('界面实录', 'INTERFACE CAPTURE')}</span>${escape(t(shot.caption))}</figcaption>
          </figure>`).join('')}

        <section class="dossier-section">
          <div class="section-index">03 / ${l('边界与现状', 'AVAILABILITY')}</div>
          <div>
            <h2>${l('当前可体验范围', 'Current availability & scope')}</h2>
            <p>${escape(t(p.availability))}</p>
            <p class="dossier-updated">${l('最近核对', 'Last verified')} · ${p.updated}</p>
          </div>
        </section>

        <div class="dossier-bottom">
          <a href="${base}projects/${lang === 'en' ? '?lang=en' : ''}">← ${l('继续浏览其他作品', 'Explore more work')}</a>
          <a href="${base}#contact">${l('就这个项目交流', 'Discuss this work')} →</a>
        </div>
      </main>`;
  }

  function render() {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = pageProduct ? `${t(pageProduct.title)} · 崔莹 Chris` : `${l('作品集', 'Portfolio')} · 崔莹 Chris`;
    const description = document.querySelector('meta[name=description]');
    if (description) {
      description.content = pageProduct
        ? t(pageProduct.description)
        : l('崔莹（Chris Cui）的 AI 产品、开源 Skill 与社区作品档案。', 'AI products, open-source Skills and community work by Chris Cui.');
    }
    root.innerHTML = `
      <header class="portfolio-header">
        <a class="brand" href="${base}${lang === 'en' ? '?lang=en' : ''}">
          <img src="${asset('assets/mark.svg')}" alt="" width="28" height="28"/>
          <span class="brand-name">崔莹 <em>Chris</em></span>
        </a>
        <nav>
          <a href="${base}${lang === 'en' ? '?lang=en' : ''}">${l('个人主页', 'Home')}</a>
          <a href="${base}projects/${lang === 'en' ? '?lang=en' : ''}" ${!pageProduct ? 'aria-current="page"' : ''}>${l('全部作品', 'Archive')}</a>
          <a href="${escape(profile.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <button id="portfolio-language" type="button">${l('EN', '中文')}</button>
        </nav>
      </header>
      ${id && !pageProduct
        ? `<main class="product-content"><h1>${l('未找到该作品档案', 'Work not found')}</h1><p><a class="more-link" href="${base}projects/">${l('返回全部作品', 'Back to archive')} →</a></p></main>`
        : pageProduct ? dossier(pageProduct) : catalog()}
      <footer class="portfolio-footer">
        <span>CHRIS CUI · WORK ARCHIVE</span>
        <a href="${base}${lang === 'en' ? '?lang=en' : ''}">← ${l('回到个人主页', 'Back to homepage')}</a>
      </footer>`;

    document.querySelector('.skip-link')?.setAttribute('href', '#portfolio-content');
    document.querySelector('#portfolio-language').onclick = () => {
      lang = lang === 'zh' ? 'en' : 'zh';
      const url = new URL(location.href);
      if (lang === 'en') url.searchParams.set('lang', 'en');
      else url.searchParams.delete('lang');
      history.replaceState(null, '', url);
      render();
    };
    root.querySelectorAll('[data-group]').forEach(button => {
      button.onclick = () => {
        group = button.dataset.group;
        render();
      };
    });
    const search = root.querySelector('#product-search');
    if (search) {
      search.addEventListener('input', () => {
        const pos = search.selectionStart;
        query = search.value;
        render();
        const next = root.querySelector('#product-search');
        next.focus();
        try { next.setSelectionRange(pos, pos); } catch {}
      });
    }
  }

  render();
}
