// DT-01 · Daniel Taylor — server rack portfolio
const G = '#4ade80', A = '#f5b544', B = '#7cc4ff', OFF = '#2a3038';
const GH = 'https://github.com/daniel-784';
const LI = 'https://www.linkedin.com/in/daniel-taylor-208262317';

const disks = (n) => Array.from({ length: n }, (_, i) => ({ label: 'D' + i, led: i === 5 ? A : G, flick: i % 3 === 0 }));
const ports = (n, pattern) => Array.from({ length: n }, (_, i) => pattern[i % pattern.length]);

// ---- Edit your projects here ----
const UNITS = [
  {
    id: 'fyp', u: 'U2–3', tall: true, kind: 'bays', bays: disks(8), led: G,
    name: 'Final Year Project: IaC for SMEs', model: 'FYP · TERRAFORM + ANSIBLE ON PROXMOX',
    desc: 'Automating the build of secure small-business infrastructure on Proxmox with Infrastructure as Code, so a whole SME environment can be rebuilt from version-controlled config instead of by hand.',
    bullets: [
      'Planned: define VMs, networks and storage on Proxmox as code with Terraform',
      'Planned: configure and harden every server automatically with Ansible playbooks',
      'Builds directly on my hands-on Proxmox cluster work from the Munster Sports project',
      'Proposal document and presentation submitted December 2026'
    ],
    tags: ['Proxmox', 'Terraform', 'Ansible', 'Infrastructure as Code', 'Hardening', 'Git'],
    link: 'More on GitHub', href: GH, screen: { svg: 'fyp', caption: 'Planned pipeline' }
  },
  {
    id: 'munster', u: 'U4–5', tall: true, kind: 'bays', led: G,
    bays: [{ label: 'PVE-01', led: G, flick: true }, { label: 'PVE-02', led: G }, { label: 'PVE-03', led: G, flick: true }],
    name: 'Proxmox Data Centre Design', model: 'MUNSTER SPORTS · 3× DELL POWEREDGE · 2025–26',
    desc: 'Group project (team of four) building the complete IT infrastructure for Munster Sports, a fictional sports merchandise company. My role: virtualisation, the server platform, the domain, backups and monitoring.',
    bullets: [
      'Deployed Proxmox VE on three Dell PowerEdge servers and joined them into a cluster for redundancy',
      'Built Windows Server VMs with networking, drive mapping and file sharing across the cluster',
      'Configured iDRAC on every server for out-of-band admin access',
      'Implemented VM migration, snapshots, backups and recovery as part of a disaster recovery plan',
      'Ongoing admin: patching, monitoring, user lifecycle, hardening and documentation'
    ],
    tags: ['Proxmox VE', 'Clustering', 'Windows Server', 'Active Directory', 'iDRAC', 'Disaster recovery'],
    link: 'More on GitHub', href: GH, screen: { svg: 'cluster', caption: 'Cluster layout' }
  },
  {
    id: 'shop', u: 'U6', kind: 'ports', cols: 4, ports: ports(8, [G, B, G, OFF, G, G, OFF, B]), led: G,
    name: 'Full-Stack E-Commerce App', model: 'CRUD WEB APP · PHP + MYSQL · 2025',
    desc: 'A working online shop with separate buyer and seller modes, running on top of a database.',
    bullets: [
      'User authentication with buyer and seller accounts',
      'Seller tools to add and manage products',
      'Shopping cart and order processing for buyers',
      'Every new product and order is written to the database and shows up for both sides straight away'
    ],
    tags: ['PHP', 'MySQL', 'SQL', 'HTML', 'phpMyAdmin', 'CRUD'],
    link: 'More on GitHub', href: GH, screen: { svg: 'shop', caption: 'App architecture' }
  },
  {
    id: 'aws', u: 'U7', kind: 'vent', led: B,
    name: 'Cloud Projects: AWS Academy', model: 'AWS · VPC · EC2 · 2025',
    desc: 'Hands-on cloud labs through AWS Academy, from building networks in AWS to costing cloud options for a real-world-style business.',
    bullets: [
      'Built a network inside AWS with a Virtual Private Cloud',
      'Launched EC2 instances from an Amazon Machine Image, set firewall rules and hosted a test website on IIS',
      'Compared AWS, Microsoft Azure and Google Cloud to recommend the best-value provider for a small business on a tight budget'
    ],
    tags: ['AWS', 'VPC', 'EC2', 'IIS', 'Azure', 'Google Cloud', 'Cost analysis'],
    link: 'See my profile', href: LI, screen: { svg: 'aws', caption: 'VPC layout' }
  },
  {
    id: 'banner', u: 'U8', kind: 'ports', cols: 2, ports: ports(4, [G, G, OFF, G]), led: G,
    name: 'Banner Digital Website', model: 'CLIENT SITE · LIVE SINCE DEC 2026',
    desc: 'A professional website for Banner Digital, a family-run aerial, satellite and broadband business in Kilkee.',
    bullets: [
      'Registered and set up the bannerdigital.ie domain',
      'Source code version-controlled in a GitHub repository',
      'Hosted on Cloudflare Pages, connected to the repo so every update deploys automatically',
      'Live since December 2026'
    ],
    tags: ['HTML', 'CSS', 'GitHub', 'Cloudflare Pages', 'DNS'],
    link: 'Visit bannerdigital.ie', href: 'https://bannerdigital.ie', screen: { img: 'images/banner-digital.png', alt: 'Banner Digital homepage', caption: 'bannerdigital.ie' }
  },
  {
    id: 'game', u: 'U9', kind: 'vent', led: B,
    name: 'Rift Fishing', model: 'GAME · IN DEVELOPMENT',
    desc: 'A fishing game I’m building in my own time, from gameplay to design.',
    bullets: ['Personal project, in active development', 'Working title: the name may change before release'],
    tags: ['Game dev', 'Side project'],
    link: 'More on GitHub', href: GH, screen: { img: 'images/rift-fishing.png', alt: 'Rift Fishing gameplay', caption: 'In-game' }
  },
  {
    id: 'netacad', u: 'U10', kind: 'ports', cols: 12, ports: ports(24, [G, G, A, G, OFF, G, G, OFF]), led: G,
    name: 'Cisco NetAcad Networking Labs', model: 'CISCO 4221 · CATALYST 2960 · 2024–NOW',
    desc: 'Weekly hands-on labs on real Cisco hardware: building topologies from a spec and proving traffic flows as designed. Currently taking the Network Security course.',
    bullets: [
      'Configured Cisco 4221 routers and Catalyst 2960 switches to match each week’s lab topology',
      'Applied VLANs, trunking, and static and OSPF routing across multi-device networks',
      'Developed a systematic troubleshooting method: cabling and interface status, then IP and subnet settings, then routing tables',
      'Secured devices with passwords, SSH access and switch port security'
    ],
    tags: ['Cisco IOS', 'VLANs', 'Trunking', 'OSPF', 'SSH', 'Port security', 'Packet Tracer'],
    link: 'See my profile', href: LI, screen: { svg: 'netacad', caption: 'Typical lab topology' }
  },
  {
    id: 'work', u: 'U11', kind: 'vent', led: A,
    name: 'Crew Member: Vegalicious', model: 'WORK EXPERIENCE · JUL 2025 – AUG 2026',
    desc: 'Weekend crew on a busy event food truck.',
    bullets: [
      'Kept orders moving quickly during high-pressure rushes',
      'Took card payments, handled stock orders, and opened and closed the truck',
      'Worked 10–12 hour days on weekends'
    ],
    tags: ['Customer service', 'Teamwork', 'Working under pressure']
  }
];

const TOOLKIT = ['Cisco IOS', 'OSPF', 'VLANs', 'Site-to-site VPN', 'Firewall rules', 'Active Directory', 'Windows Server', 'Proxmox VE', 'iDRAC', 'AWS VPC / EC2', 'Kali Linux', 'Wireshark', 'Bash', 'PowerShell', 'C++', 'PHP', 'SQL / MySQL', 'Packet Tracer'];
const CABLES = ['#3b82f6', '#3b82f6', '#3b82f6', '#3b82f6', '#eab308', '#eab308', '#ef4444', '#22c55e', '#22c55e', '#3b82f6', '#3b82f6', '#a855f7', '#1a1d22', '#1a1d22', '#3b82f6', '#eab308', '#22c55e', '#22c55e', '#1a1d22', '#ef4444', '#3b82f6', '#3b82f6', '#1a1d22', '#a855f7'];


// Which patch-panel ports each unit is cabled to (index into CABLES)
const CABLE_MAP = { fyp: [0, 1, 2, 3], munster: [4, 5, 6], shop: [7, 8], aws: [9, 10], game: [11], banner: [14, 15], netacad: [16, 17, 19, 20, 21], work: [23] };

// ---- monitor diagrams (plain SVG, no inline styles so a strict CSP works) ----
const F = 'font-family="JetBrains Mono, monospace"';
const box = (x, y, w, h, label, c = '#7cc4ff', sub = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#0f1a24" stroke="${c}" stroke-width="1.2"/>` +
  `<text x="${x + w / 2}" y="${y + h / 2 + (sub ? -2 : 3)}" ${F} font-size="9" fill="#e6e9ee" text-anchor="middle">${label}</text>` +
  (sub ? `<text x="${x + w / 2}" y="${y + h / 2 + 9}" ${F} font-size="7" fill="#8a94a3" text-anchor="middle">${sub}</text>` : '');
const ln = (x1, y1, x2, y2, c = '#4a6a85', dash = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="1.2"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const tx = (x, y, t, c = '#8a94a3', size = 7, anchor = 'middle') =>
  `<text x="${x}" y="${y}" ${F} font-size="${size}" fill="${c}" text-anchor="${anchor}">${t}</text>`;
const arrow = (x1, y, x2) => ln(x1, y, x2, y, '#7cc4ff') + `<path d="M${x2 - 5} ${y - 3}L${x2} ${y}L${x2 - 5} ${y + 3}" fill="none" stroke="#7cc4ff" stroke-width="1.2"/>`;

const DIAGRAMS = {
  fyp: box(8, 22, 58, 34, 'Git repo', '#a78bfa', 'config') + arrow(66, 39, 84) +
       box(86, 22, 74, 34, 'Terraform', '#7cc4ff', 'provision') + arrow(160, 39, 178) +
       box(180, 22, 92, 34, 'Proxmox VE', '#4ade80', 'VMs + networks') +
       ln(226, 56, 226, 80, '#4a6a85') +
       box(166, 80, 106, 34, 'Ansible', '#f5b544', 'configure + harden') + '' +
       box(8, 80, 130, 34, 'Hardened SME', '#4ade80', 'rebuildable from code') +
       ln(140, 97, 164, 97, '#7cc4ff') + `<path d="M145 94L140 97L145 100" fill="none" stroke="#7cc4ff" stroke-width="1.2"/>` + tx(140, 140, 'infrastructure as code · repeatable · secure', '#6b7380'),
  cluster: box(100, 10, 80, 26, 'Switch', '#7cc4ff') +
       ln(140, 36, 50, 62) + ln(140, 36, 140, 62) + ln(140, 36, 230, 62) +
       box(12, 62, 76, 40, 'PVE-01', '#4ade80', 'PowerEdge') + box(102, 62, 76, 40, 'PVE-02', '#4ade80', 'PowerEdge') + box(192, 62, 76, 40, 'PVE-03', '#4ade80', 'PowerEdge') +
       `<rect x="6" y="56" width="268" height="52" rx="6" fill="none" stroke="#4ade80" stroke-dasharray="3 3" stroke-width="1"/>` +
       tx(140, 120, 'Proxmox cluster · VM migration · backups', '#8fd19e') +
       ln(50, 102, 50, 132, '#f5b544', '2 2') + ln(140, 102, 140, 132, '#f5b544', '2 2') + ln(230, 102, 230, 132, '#f5b544', '2 2') +
       tx(140, 146, 'iDRAC out-of-band management', '#f5b544'),
  shop: box(10, 18, 70, 30, 'Buyer', '#7cc4ff', 'cart · orders') + box(10, 70, 70, 30, 'Seller', '#a78bfa', 'products') +
       ln(80, 33, 112, 59) + ln(80, 85, 112, 59) +
       box(112, 40, 72, 38, 'Web app', '#4ade80', 'PHP · login') + arrow(184, 59, 204) +
       `<ellipse cx="238" cy="44" rx="30" ry="7" fill="#0f1a24" stroke="#f5b544"/><path d="M208 44v30a30 7 0 0 0 60 0V44" fill="#0f1a24" stroke="#f5b544"/>` +
       tx(238, 64, 'MySQL', '#e6e9ee', 9) + tx(140, 130, 'every change is saved to the database', '#6b7380'),
  aws: tx(140, 14, 'Internet', '#8a94a3', 8) + ln(140, 18, 140, 34) +
       box(112, 34, 56, 18, 'Gateway', '#7cc4ff') +
       `<rect x="10" y="62" width="260" height="88" rx="6" fill="none" stroke="#f5b544" stroke-width="1.2"/>` + tx(18, 74, 'VPC', '#f5b544', 8, 'start') +
       `<rect x="24" y="80" width="232" height="62" rx="5" fill="none" stroke="#4a6a85" stroke-dasharray="3 3"/>` + tx(32, 92, 'subnet', '#8a94a3', 7, 'start') +
       ln(140, 52, 140, 98) +
       `<rect x="88" y="98" width="104" height="36" rx="5" fill="none" stroke="#ef4444" stroke-dasharray="2 2"/>` +
       box(96, 102, 88, 28, 'EC2 · IIS', '#4ade80', 'test website') + tx(200, 128, 'firewall rules', '#ef4444', 7, 'start'),
  netacad: box(20, 14, 70, 30, 'R1', '#7cc4ff', 'Cisco 4221') + ln(90, 29, 190, 29, '#a78bfa') + tx(140, 24, 'OSPF', '#a78bfa') +
       box(190, 14, 70, 30, 'R2', '#7cc4ff', 'Cisco 4221') +
       ln(55, 44, 55, 70, '#f5b544') + tx(60, 60, 'trunk', '#f5b544', 7, 'start') +
       box(16, 70, 78, 30, 'SW1', '#4ade80', 'Catalyst 2960') +
       ln(35, 100, 35, 122, '#7cc4ff') + ln(75, 100, 125, 122, '#4ade80') +
       box(8, 122, 54, 26, 'PC-A', '#7cc4ff', 'VLAN 10') + box(98, 122, 54, 26, 'PC-B', '#4ade80', 'VLAN 20') +
       tx(220, 92, 'SSH only', '#8a94a3', 7) + tx(220, 104, 'port security', '#8a94a3', 7) + tx(220, 116, 'passwords set', '#8a94a3', 7)
};

// ---- helpers ----
const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const led = (color, cls = 'blink') => `<span class="led ${cls}" data-c="${color}"></span>`;

// Colours are applied with JS (allowed by a strict CSP) instead of inline style attributes.
function paint(root) {
  root.querySelectorAll('[data-c]').forEach((el) => { el.style.background = el.dataset.c; el.style.boxShadow = `0 0 6px ${el.dataset.c}`; });
  root.querySelectorAll('[data-bg]').forEach((el) => { el.style.background = el.dataset.bg; el.style.color = el.dataset.bg; });
  root.querySelectorAll('[data-cable]').forEach((el) => { el.style.setProperty('--cable', el.dataset.cable); });
  root.querySelectorAll('[data-top]').forEach((el) => { el.style.borderTopColor = el.dataset.top; });
  root.querySelectorAll('[data-cols]').forEach((el) => { el.style.gridTemplateColumns = `repeat(${el.dataset.cols}, 14px)`; });
  root.querySelectorAll('img[data-screen]').forEach((img) => {
    img.addEventListener('error', () => { img.closest('.monitor').hidden = true; }, { once: true });
  });
}

function faceDetail(u) {
  if (u.kind === 'bays') {
    return u.bays.map((b) => `<div class="drive">${led(b.led, b.flick ? 'flick' : '')}<span class="drive-label">${esc(b.label)}</span><span class="drive-pull"></span></div>`).join('');
  }
  if (u.kind === 'ports') {
    return `<div class="ports" data-cols="${u.cols}">${u.ports.map((c) => `<span class="port" data-top="${c}"></span>`).join('')}</div><div class="vent"></div>`;
  }
  return `<div class="vent"></div><span class="power"></span>`;
}

function monitor(s) {
  if (!s) return '';
  const inner = s.svg
    ? `<svg viewBox="0 0 280 160" role="img" aria-label="${esc(s.caption)}">${DIAGRAMS[s.svg]}</svg>`
    : `<img data-screen src="${esc(s.img)}" alt="${esc(s.alt)}" loading="lazy">`;
  return `<figure class="monitor"><div class="bezel"><div class="glass">${inner}</div><span class="power-dot" aria-hidden="true"></span></div><figcaption class="mono">${esc(s.caption)}</figcaption></figure>`;
}

function renderUnits(openId) {
  $('#units').innerHTML = UNITS.map((u) => {
    const open = u.id === openId;
    const ears = `<div class="ear"><span class="screw"></span>${u.tall ? '<span class="screw"></span>' : ''}</div>`;
    const drawer = open ? `
      <div class="drawer" id="drawer-${u.id}">
        <div class="slide-rail" aria-hidden="true"></div>
        <div class="drawer-body">
          <div class="drawer-text">
            <span class="mono tiny dim chassis">CHASSIS OPEN · ${esc(u.u)}</span>
            <p>${esc(u.desc)}</p>
            <ul>${u.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
            <div class="tags">${u.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
            ${u.href ? `<a class="drawer-link" href="${esc(u.href)}" target="_blank" rel="noopener">${esc(u.link)} →</a>` : ''}
          </div>
          ${monitor(u.screen)}
        </div>
        <div class="slide-rail" aria-hidden="true"></div>
      </div>` : '';
    return `
      <div class="unit${u.tall ? ' tall' : ''}">
        <button class="unit-btn" type="button" data-id="${u.id}" aria-expanded="${open}" aria-controls="drawer-${u.id}">
          <div class="face">
            ${ears}
            <div class="face-main">
              <div class="face-leds" aria-hidden="true">${led(u.led)}${led(A, 'flick')}</div>
              <div class="face-label">
                <span class="face-name">${esc(u.name)}</span>
                <span class="face-model">${esc(u.u)} · ${esc(u.model)}</span>
              </div>
              <div class="face-detail" aria-hidden="true">${faceDetail(u)}</div>
              <span class="face-action">${open ? 'PUSH IN' : 'PULL OUT'}</span>
            </div>
            ${ears}
          </div>
        </button>
        ${drawer}
      </div>`;
  }).join('');
  paint($('#units'));
}

// ---- static bits ----
$('#chips').innerHTML = TOOLKIT.map((t) => `<span class="chip">${esc(t)}</span>`).join('');
$('#patch').innerHTML = CABLES.map((c) => `<div class="patch-port"><span class="cable" data-bg="${c}"></span><span class="jack"></span></div>`).join('');
$('#interior').innerHTML = [G, G, B, G, A, G, B, G, G, G].map((c) => `<div class="interior-row">${led(c)}${led(A, 'flick')}<span class="vent"></span></div>`).join('');
paint(document);
$('#unitCountLocked').textContent = UNITS.length;
$('#upCount').textContent = `${UNITS.length}/${UNITS.length} UP`;

let openId = 'fyp';
renderUnits(openId);
$('#units').addEventListener('click', (e) => {
  const btn = e.target.closest('.unit-btn');
  if (!btn) return;
  openId = openId === btn.dataset.id ? null : btn.dataset.id;
  sfx.slide(!!openId);
  renderUnits(openId);
  traceCables(btn.dataset.id);
  document.querySelector(`[data-id="${btn.dataset.id}"]`).focus();
});

// ---- boot sequence: units power on top to bottom ----
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let bootTimers = [];
function boot() {
  bootTimers.forEach(clearTimeout); bootTimers = [];
  const rack = $('.rack');
  const parts = rack.querySelectorAll('.bay > .unit-static, #units > .unit, .bay > .ups');
  const lcd = $('#upCount');
  if (reducedMotion) { lcd.textContent = `${UNITS.length}/${UNITS.length} UP`; return; }
  const step = 110;
  parts.forEach((el, i) => el.style.setProperty('--d', `${i * step}ms`));
  rack.classList.remove('booting'); void rack.offsetWidth; rack.classList.add('booting');
  lcd.textContent = 'POST…';
  bootTimers.push(setTimeout(() => sfx.beep(), 250));
  UNITS.forEach((_, i) => bootTimers.push(setTimeout(() => { lcd.textContent = `${i + 1}/${UNITS.length} UP`; }, 300 + (i + 2) * step)));
  bootTimers.push(setTimeout(() => rack.classList.remove('booting'), parts.length * step + 900));
}

// ---- entrance flow: welcome → locked rack → portfolio ----
const screens = { welcome: $('#welcome'), door: $('#door'), open: $('#portfolio') };
let timer;
function show(stage, withBoot = false) {
  clearTimeout(timer);
  Object.entries(screens).forEach(([k, el]) => { el.hidden = k !== stage; });
  if (stage === 'door') {
    $('#doorPanel').classList.remove('swing');
    $('#doorHint').textContent = 'CLICK THE HANDLE TO OPEN THE RACK';
    $('#handleBtn').disabled = false;
    screens.door.classList.remove('reveal'); void screens.door.offsetWidth; screens.door.classList.add('reveal');
  }
  if (stage === 'open') {
    remember();
    if (withBoot) boot();
  }
  window.scrollTo(0, 0);
}
function remember() { try { sessionStorage.setItem('dt01-open', '1'); } catch (_) {} }
function seenThisSession() { try { return sessionStorage.getItem('dt01-open') === '1'; } catch (_) { return false; } }

$('#enterBtn').addEventListener('click', () => show('door'));
document.querySelectorAll('[data-skip]').forEach((b) => b.addEventListener('click', () => show('open')));
$('#closeRack').addEventListener('click', () => show('door'));
$('#handleBtn').addEventListener('click', () => {
  $('#handleBtn').disabled = true;
  $('#doorHint').textContent = 'UNLOCKING…';
  $('#doorPanel').classList.add('swing');
  sfx.door();
  timer = setTimeout(() => show('open', true), 1050);
});

// Returning in the same tab (or following a #link) skips the intro
if (seenThisSession() || location.hash) show('open');


// ---- cable tracing: hover or focus a unit and its patch cables light up ----
const patchEl = $('#patch');
const patchLabel = document.createElement('span');
patchLabel.className = 'patch-label';
patchEl.after(patchLabel);
function traceCables(id) {
  const ports = patchEl.querySelectorAll('.patch-port');
  ports.forEach((p) => p.classList.remove('lit'));
  const map = id && CABLE_MAP[id];
  if (!map) { patchEl.classList.remove('tracing'); patchLabel.textContent = ''; return; }
  patchEl.classList.add('tracing');
  map.forEach((i) => ports[i] && ports[i].classList.add('lit'));
  const u = UNITS.find((x) => x.id === id);
  patchLabel.textContent = `→ ${u.u} · P${map.map((i) => i + 1).join(',')}`;
}
const unitsEl = $('#units');
unitsEl.addEventListener('mouseover', (e) => { const b = e.target.closest('.unit-btn'); if (b) traceCables(b.dataset.id); });
unitsEl.addEventListener('mouseleave', () => traceCables(null));
unitsEl.addEventListener('focusin', (e) => { const b = e.target.closest('.unit-btn'); if (b) traceCables(b.dataset.id); });
unitsEl.addEventListener('focusout', () => traceCables(null));

// ---- rear view ----
$('#rearUnits').innerHTML = UNITS.map((u) => {
  const nics = (CABLE_MAP[u.id] || []).map((i) => `<span class="nic" data-cable="${CABLES[i]}"></span>`).join('');
  return `<div class="rear-unit${u.tall ? ' tall' : ''}">
    <span class="rear-label">${esc(u.u)} · ${esc(u.name)}</span>
    <span class="rear-nics">${nics}</span>
    <span class="vent"></span>
    <span class="rear-psu"></span>${u.tall ? '<span class="rear-psu"></span>' : ''}
  </div>`;
}).join('');
paint($('#rearUnits'));
const flipper = $('#rackFlipper');
document.querySelectorAll('[data-flip]').forEach((btn) => btn.addEventListener('click', () => {
  const flipped = flipper.classList.toggle('flipped');
  sfx.flip();
  const target = flipper.querySelector(flipped ? '.side-back [data-flip]' : '.side-front [data-flip]');
  setTimeout(() => target && target.focus(), 500);
}));

// ---- sound: generated live with the Web Audio API (no audio files), off by default ----
const sfx = (() => {
  let ctx = null, master = null, hum = null, on = false;
  const ready = () => {
    if (ctx) return;
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
  };
  const noiseBuffer = (seconds, brown = false) => {
    const len = Math.floor(ctx.sampleRate * seconds), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; if (brown) { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w; }
    return buf;
  };
  // fan loop: a real recording (audio/fan.mp3, seamless loop). Falls back to the generated fan if it can't load.
  let fanBuf = null, fanLoading = false;
  const startHum = () => {
    if (hum) return;
    if (!fanBuf) {
      if (!fanLoading) {
        fanLoading = true;
        fetch('audio/fan.mp3').then(r => r.arrayBuffer()).then(b => ctx.decodeAudioData(b))
          .then(buf => { fanBuf = buf; if (on && !hum) startHum(); })
          .catch(() => { fanBuf = false; if (on && !hum) startHum(); });
      }
      if (fanBuf !== false) return;
    }
    if (fanBuf) {
      const src = ctx.createBufferSource(); src.buffer = fanBuf; src.loop = true;
      const g = ctx.createGain(); g.gain.value = 0.7;
      src.connect(g); g.connect(master); src.start();
      hum = [src];
      return;
    }
    // fallback: soft synthesised desk-fan whir
    const src = ctx.createBufferSource(); src.buffer = noiseBuffer(4, true); src.loop = true;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 380; lp.Q.value = 0.4;
    const g = ctx.createGain(); g.gain.value = 0.16;
    const flutter = ctx.createOscillator(), fg = ctx.createGain(); flutter.frequency.value = 7.5; fg.gain.value = 0.05;
    flutter.connect(fg); fg.connect(g.gain);
    const drift = ctx.createOscillator(), dg = ctx.createGain(); drift.frequency.value = 0.2; dg.gain.value = 0.4;
    drift.connect(dg); dg.connect(flutter.frequency);
    const motor = ctx.createOscillator(), mg = ctx.createGain(); motor.type = 'sine'; motor.frequency.value = 100; mg.gain.value = 0.012;
    motor.connect(mg);
    src.connect(lp); lp.connect(g); g.connect(master); mg.connect(master);
    src.start(); flutter.start(); drift.start(); motor.start();
    hum = [src, flutter, drift, motor];
  };
  const burst = (dur, type, freq, gain, sweepTo) => {
    if (!on) return;
    const t = ctx.currentTime, src = ctx.createBufferSource(); src.buffer = noiseBuffer(dur);
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t);
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(f); f.connect(g); g.connect(master); src.start(t);
  };
  const tone = (freq, dur, type = 'square', gain = 0.08, glideTo, delay = 0) => {
    if (!on) return;
    const t = ctx.currentTime + delay, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
  };
  return {
    toggle() {
      ready();
      on = !on;
      if (on && !hum) startHum();
      ctx.resume();
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(on ? 0.3 : 0, ctx.currentTime, 0.25);
      return on;
    },
    door() { burst(0.06, 'highpass', 2500, 0.9); tone(180, 0.7, 'sawtooth', 0.03, 95, 0.12); burst(0.5, 'bandpass', 700, 0.25, 300); },
    beep() { tone(1000, 0.14, 'square', 0.06); },
    slide(open) { burst(0.28, 'bandpass', open ? 900 : 1600, 0.35, open ? 1800 : 700); burst(0.04, 'highpass', 3000, 0.5); },
    flip() { burst(0.7, 'bandpass', 400, 0.3, 1400); }
  };
})();

const soundBtn = $('#soundBtn');
soundBtn.addEventListener('click', () => {
  const on = sfx.toggle();
  soundBtn.setAttribute('aria-pressed', String(on));
  $('#soundLabel').textContent = on ? 'SOUND ON' : 'SOUND OFF';
});
