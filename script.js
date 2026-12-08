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
    link: 'More on GitHub', href: GH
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
    link: 'More on GitHub', href: GH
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
    link: 'More on GitHub', href: GH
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
    link: 'See my profile', href: LI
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
    link: 'Visit bannerdigital.ie', href: 'https://bannerdigital.ie'
  },
  {
    id: 'game', u: 'U9', kind: 'vent', led: B,
    name: 'Rift Fishing', model: 'GAME · IN DEVELOPMENT',
    desc: 'A fishing game I’m building in my own time. [ADD A ONE-LINE PITCH AND A SCREENSHOT]',
    bullets: ['Personal project, in active development', 'Working title: the name may change before release'],
    tags: ['Game dev', 'Side project'],
    link: 'More on GitHub', href: GH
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
    link: 'See my profile', href: LI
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

// ---- helpers ----
const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const led = (color, cls = 'blink', size = '') => `<span class="led ${cls}" style="background:${color};box-shadow:0 0 6px ${color};${size}"></span>`;

function faceDetail(u) {
  if (u.kind === 'bays') {
    return u.bays.map((b) => `<div class="drive">${led(b.led, b.flick ? 'flick' : '')}<span class="drive-label">${esc(b.label)}</span><span class="drive-pull"></span></div>`).join('');
  }
  if (u.kind === 'ports') {
    const p = u.ports.map((c) => `<span class="port" style="border-top-color:${c}"></span>`).join('');
    return `<div class="ports" style="grid-template-columns:repeat(${u.cols},14px)">${p}</div><div class="vent"></div>`;
  }
  return `<div class="vent"></div><span class="power"></span>`;
}

function renderUnits(openId) {
  $('#units').innerHTML = UNITS.map((u) => {
    const open = u.id === openId;
    const ears = `<div class="ear"><span class="screw"></span>${u.tall ? '<span class="screw"></span>' : ''}</div>`;
    const drawer = open ? `
      <div class="drawer" id="drawer-${u.id}">
        <div class="slide-rail" aria-hidden="true"></div>
        <div class="drawer-body">
          <span class="mono tiny dim" style="letter-spacing:.08em">CHASSIS OPEN · ${esc(u.u)}</span>
          <p>${esc(u.desc)}</p>
          <ul>${u.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
          <div class="tags">${u.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
          ${u.href ? `<a class="drawer-link" href="${esc(u.href)}" target="_blank" rel="noopener">${esc(u.link)} →</a>` : ''}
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
}

// ---- static bits ----
$('#chips').innerHTML = TOOLKIT.map((t) => `<span class="chip">${esc(t)}</span>`).join('');
$('#patch').innerHTML = CABLES.map((c) => `<div class="patch-port"><span class="cable" style="background:${c}"></span><span class="jack"></span></div>`).join('');
$('#interior').innerHTML = [G, G, B, G, A, G, B, G, G, G].map((c) => `<div class="interior-row">${led(c)}${led(A, 'flick')}<span class="vent"></span></div>`).join('');
$('#unitCountLocked').textContent = UNITS.length;
$('#upCount').textContent = `${UNITS.length}/${UNITS.length}`;

let openId = 'fyp';
renderUnits(openId);
$('#units').addEventListener('click', (e) => {
  const btn = e.target.closest('.unit-btn');
  if (!btn) return;
  openId = openId === btn.dataset.id ? null : btn.dataset.id;
  renderUnits(openId);
  document.querySelector(`[data-id="${btn.dataset.id}"]`).focus();
});

// ---- entrance flow: welcome → locked rack → portfolio ----
const screens = { welcome: $('#welcome'), door: $('#door'), open: $('#portfolio') };
let timer;
function show(stage) {
  clearTimeout(timer);
  Object.entries(screens).forEach(([k, el]) => { el.hidden = k !== stage; });
  if (stage === 'door') {
    $('#doorPanel').classList.remove('swing');
    $('#doorHint').textContent = 'CLICK THE HANDLE TO OPEN THE RACK';
    $('#handleBtn').disabled = false;
    screens.door.classList.remove('reveal'); void screens.door.offsetWidth; screens.door.classList.add('reveal');
  }
  if (stage === 'open') sessionStorageSafe('dt01-open', '1');
  window.scrollTo(0, 0);
}
function sessionStorageSafe(k, v) { try { sessionStorage.setItem(k, v); } catch (_) {} }
function seenThisSession() { try { return sessionStorage.getItem('dt01-open') === '1'; } catch (_) { return false; } }

$('#enterBtn').addEventListener('click', () => show('door'));
document.querySelectorAll('[data-skip]').forEach((b) => b.addEventListener('click', () => show('open')));
$('#closeRack').addEventListener('click', () => show('door'));
$('#handleBtn').addEventListener('click', () => {
  $('#handleBtn').disabled = true;
  $('#doorHint').textContent = 'UNLOCKING…';
  $('#doorPanel').classList.add('swing');
  timer = setTimeout(() => show('open'), 1050);
});

// Returning in the same tab (or following a #link) skips the intro
if (seenThisSession() || location.hash) show('open');
