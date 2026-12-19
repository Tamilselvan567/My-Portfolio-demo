/* You don't need to change anything in this file. Edit js/data.js instead. */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

document.title = DATA.pageTitle;
$('navName').textContent = DATA.name;
$('heroTitle').textContent = DATA.hero.title;
$('heroText').textContent = DATA.hero.text;
$('aboutText').textContent = DATA.about;
$('contactText').textContent = DATA.contact.text;
$('footerText').textContent = `© ${new Date().getFullYear()} ${DATA.name}`;

/* skills */
$('skillGroups').innerHTML = DATA.skills.map(g => `
  <div class="group">
    <h3>${esc(g.group)}</h3>
    ${g.items.map(s => `
      <div class="skill">
        <div><span>${esc(s.name)}</span><span>${s.level}%</span></div>
        <div class="bar"><i data-w="${s.level}"></i></div>
      </div>`).join('')}
  </div>`).join('');

const fill = () => document.querySelectorAll('.bar i').forEach(b => b.style.width = b.dataset.w + '%');
if ('IntersectionObserver' in window) {
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { fill(); o.disconnect(); } }, {threshold:.2})
    .observe($('skillGroups'));
} else fill();

/* projects + filters */
const tags = ['All', ...new Set(DATA.projects.flatMap(p => p.tags))];
let active = 'All';

function renderFilters() {
  $('filters').innerHTML = tags.map(t =>
    `<button aria-pressed="${t === active}" data-tag="${esc(t)}">${esc(t)}</button>`).join('');
}
function renderProjects() {
  const list = DATA.projects.filter(p => active === 'All' || p.tags.includes(active));
  $('projectList').innerHTML = list.map(p => `
    <article class="project">
      <div class="thumb">${p.image
        ? `<img src="${esc(p.image)}" alt="${esc(p.title)} screenshot">`
        : esc(p.title.charAt(0))}</div>
      <div class="body">
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.description)}</p>
        <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
        <div class="links">
          ${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener">Live demo</a>` : ''}
          ${p.code ? `<a href="${esc(p.code)}" target="_blank" rel="noopener">Source code</a>` : ''}
        </div>
      </div>
    </article>`).join('');
}
$('filters').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  active = b.dataset.tag; renderFilters(); renderProjects();
});
renderFilters(); renderProjects();

/* contact */
$('contactLinks').innerHTML =
  `<a class="btn fill" href="mailto:${esc(DATA.contact.email)}">Email me</a>` +
  DATA.contact.links.map(l => `<a class="btn line" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('');
