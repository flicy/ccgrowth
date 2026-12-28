export const areas = [
  ['products','AI 产品','AI products','#4653bf'],
  ['tools','开源与工作流','Tools & workflows','#31b9a0'],
  ['prototypes','原型与实验','Prototypes','#a484dc'],
  ['community','社区与播客','Community & podcast','#699ef6']
];

export function orbit(projects, lang, href, t, esc) {
  const n = projects.length;
  const step = 360 / n;
  const rings = [82,122,162,202,225].map(r =>
    `<circle r="${r}" fill="none" stroke="#c6cfe9" stroke-dasharray="${r===225?'none':'2 4'}"/>`).join('');
  const ticks = Array.from({length:n*5},(_,i)=>
    `<path transform="rotate(${i*step/5})" d="M0 -225v${i%5?4:10}" stroke="#9ba9cd"/>`).join('');
  let i=0;
  const petals = areas.map(([key,zh,en,color])=>{
    const list=projects.filter(p=>p.group===key);
    return list.map((p,j)=>{
      const angle=i++*step+step/2;
      const a=(step/2-0.68)*Math.PI/180;
      const r=132+list.length*7;
      const x=Math.sin(a),y=Math.cos(a);
      const band=(lo,hi)=>`M${-lo*x} ${-lo*y} L${-hi*x} ${-hi*y} A${hi} ${hi} 0 0 1 ${hi*x} ${-hi*y} L${lo*x} ${-lo*y} A${lo} ${lo} 0 0 0 ${-lo*x} ${-lo*y}Z`;
      const name=esc(t(p.title));
      return `<a href="${href(p.id)}" data-area="${key}" aria-label="${name}" transform="rotate(${angle})">
        <title>${name}</title><path d="${band(81,220)}" fill="transparent"/>
        <g fill="${color}"><path d="${band(82,r)}" opacity="${1-.42*j/list.length}"/>
        <path d="${band(65,79)}" opacity=".34"/><path d="${band(r+3,r+7)}"/></g>
        <text y="-235" text-anchor="middle" transform="rotate(${angle>90&&angle<270?180:0} 0 -239)">${String(i).padStart(2,'0')}</text></a>`;
    }).join('');
  }).join('');
  return `<figure class="orbit"><svg viewBox="-255 -255 510 510" aria-label="${lang==='zh'?'作品分布，点击扇区查看作品':'Projects by category. Select a segment to open a project.'}">
    <defs><radialGradient id="glass" cx=".67" cy=".26" r=".78">
    <stop stop-color="#ffffff"/><stop offset=".26" stop-color="#d5e7ff"/><stop offset=".6" stop-color="#b5c9ff"/><stop offset=".82" stop-color="#9dace3"/><stop offset=".95" stop-color="#e3dfff"/><stop offset="1" stop-color="#f6fbff"/></radialGradient>
    <filter id="shine"><feGaussianBlur stdDeviation="3"/></filter></defs>
    ${rings}${ticks}${petals}<circle r="63" fill="url(#glass)"/>
    <path d="M-57 12Q-38 -42 48 -35" stroke="white" fill="none" stroke-width="7" filter="url(#shine)"/>
    <path d="M-57 12Q-38 -42 48 -35" stroke="white" fill="none" stroke-width="1.4"/><text class="total" y="10" text-anchor="middle">${n}</text>
    <text text-anchor="middle" y="30" letter-spacing="1.5">PROJECTS</text></svg>
    <figcaption aria-live="polite"></figcaption></figure>`;
}

export function gauge(count,total){
  const ratio=count/total;
  return `<svg class="gauge" viewBox="0 0 90 52" aria-hidden="true">
    <path d="M6 45A39 39 0 0 1 84 45" stroke="#edf0f9" fill="none" stroke-width="10"/>
    <path d="M6 45A39 39 0 0 1 84 45" stroke="var(--tone)" fill="none" stroke-width="10" pathLength="100" stroke-dasharray="${ratio*100} 100"/>
    <path transform="rotate(${ratio*180} 45 45)" d="M4 45L45 42V48Z" fill="#262560"/>
    <circle cx="45" cy="45" r="3" fill="white" stroke="#262560" stroke-width="2"/></svg>`;
}
