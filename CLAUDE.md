# DT-01: Daniel Taylor's server-rack portfolio

Handoff notes for Claude Code. This file describes the site in this repo, how it's built, the content rules, and what to do next.

## 1. What this is

A personal portfolio site for **Daniel Taylor**, a third-year BSc (Hons) Computer Networks & Cyber Security student at TUS Moylish, Limerick (from Kilkee, Co. Clare). It's aimed at recruiters, because he's looking for a **6-month work placement starting in 2027**.

The whole site is themed as a **server rack** called **DT-01** (his initials). Each project is a rack-mounted unit you can pull out. The theme was chosen to show his networking/infrastructure focus. A friend already has a terminal-themed site, so **don't make it terminal-styled**.

- **Live URL:** https://daniel-784.github.io
- **Repo:** `daniel-784/daniel-784.github.io` (public)
- **Hosting:** GitHub Pages, deploy from branch `main`, folder `/ (root)`.
- **Hosting decision:** GitHub only. Daniel decided **not** to use Cloudflare, to keep it free. Don't suggest Cloudflare proxies, Transform Rules or paid services unless he asks.
- **Custom domain:** `danieltaylor.dev` was checked and was unregistered as of 8 Dec 2026, but he has **not bought it**. The site currently uses `daniel-784.github.io`. If he buys it later, GitHub Pages needs 4 A records for `@` → `185.199.108.153`, `.109.153`, `.110.153`, `.111.153`, a CNAME `www` → `daniel-784.github.io`, the domain entered in repo Settings → Pages, and "Enforce HTTPS" ticked (`.dev` requires HTTPS).

## 2. Files

| File | Purpose |
|---|---|
| `index.html` | All page markup: welcome screen, locked-door screen, portfolio (about column + rack front + rack rear), sound toggle |
| `style.css` | All styling and animations |
| `script.js` | Project data, rendering, interactions, boot sequence, cable tracing, rear-view flip, sound engine |
| `Daniel_Taylor_CV.pdf` | **Web-safe** CV (phone numbers removed, "References available on request"). Linked from the CV button |
| `images/banner-digital.png` | *Optional, not yet added.* Screenshot shown on the Banner Digital drawer's monitor |
| `images/rift-fishing.png` | *Optional, not yet added.* Screenshot shown on the Rift Fishing drawer's monitor |

If an `images/` file is missing, that drawer's monitor hides itself (an `error` listener in `paint()`), so nothing looks broken.

**Cache busting:** `index.html` loads `style.css?v=4` and `script.js?v=8`. **Bump the number whenever either file changes.** GitHub Pages caches assets for about 10 minutes, and Daniel has already been confused by stale files once.

## 3. Hard rules

1. **Strict-CSP compatible:** no inline `style="…"` attributes in HTML or in JS-generated HTML strings, no inline `<script>`, and no inline event handlers (`onclick=` etc.). Dynamic colours and sizes use `data-*` attributes, which `paint(root)` in `script.js` applies through `el.style` (allowed under CSP). Supported attributes: `data-c` (LED background + glow), `data-bg` (background + `color`), `data-top` (border-top colour), `data-cols` (grid columns), `data-cable` (sets the `--cable` CSS var). SVG presentation attributes (`fill=`, `stroke=`) are fine. The code was tested under this policy:
   `default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests`
2. **No frameworks or build step.** Plain HTML/CSS/JS so Daniel can edit it on GitHub directly.
3. **Accessibility:** use real `<button>`/`<a>` elements, `aria-expanded`/`aria-controls` on units, `aria-label` on icon-only controls, visible focus rings, and respect `prefers-reduced-motion` (already handled globally in CSS and in `boot()`).
4. **Privacy:** never publish Daniel's phone number or his reference's details. The public CV is the web-safe one.
5. **No placeholders on the live site.** Daniel explicitly asked for all `[PLACEHOLDER]` text to be removed.
6. **No emoji in the UI.** Use inline stroke SVG icons.

## 4. User flow

The three stages are controlled by `show(stage, withBoot)` in `script.js`:

1. **Welcome** (`#welcome`): "DT-01 · ONLINE" status LED, "Hi, I'm Daniel.", a one-line intro, an **Enter the server room** button, and a "Skip to portfolio" link.
2. **Locked rack** (`#door`): a closed cabinet with a perforated mesh door (blinking server LEDs show through), hinges on the left, and a glowing chrome **handle** button (`#handleBtn`, pulse animation). Hint text: "CLICK THE HANDLE TO OPEN THE RACK". Clicking it sets "UNLOCKING…", adds `.swing` (3D door swing, about 1s), plays the door sound, then calls `show('open', true)`. There's also a skip link.
3. **Portfolio** (`#portfolio`): the main page. The **boot sequence** runs on entry from the door.

- `sessionStorage['dt01-open']` makes the intro skip when he returns in the same tab. Any URL hash (e.g. `#contact`) also skips straight to the portfolio.
- The top nav has Projects, About, Contact (jumps to the UPS) and **Close rack** (back to the locked door). Daniel considered removing Projects/About and decided to **keep all four**.

## 5. Portfolio page

### Left column (`#about`)
- Status line: "ALL SYSTEMS NOMINAL · OPEN TO A 6-MONTH PLACEMENT, 2027"
- Name heading, intro ("I build and secure infrastructure…"), and the hint "Pull out a unit to see what's inside."
- Six fact cards: Focus = Networks & security · Stack = Proxmox, AWS · Standing = 2:1 Honours · Certified = MOS Office · Placement = 6 months, 2027 · Based = Co. Clare
- Toolkit chips (the `TOOLKIT` array in JS): Cisco IOS, OSPF, VLANs, Site-to-site VPN, Firewall rules, Active Directory, Windows Server, Proxmox VE, iDRAC, AWS VPC / EC2, Kali Linux, Wireshark, Bash, PowerShell, C++, PHP, SQL / MySQL, Packet Tracer
- Off-hours line: guitarist in local bands, co-founder of the campus Music Society, TUS eSports Society committee.

### Rack front (top to bottom)
- **Top panel:** DT-01 nameplate, "14U · KILKEE / LIMERICK", green LCDs (TEMP 23°C, PWR 412W, `#upCount` "8/8 UP"), and a **REAR VIEW ⟲** button.
- **U1 patch panel:** 24 ports with coloured cable stubs (`CABLES` array), plus a `.patch-label` added by JS.
- **Project units:** rendered from `UNITS` by `renderUnits(openId)`. All units start closed, so visitors pull out each one themselves (Daniel's choice, Dec 2026).
- A vented blanking panel.
- **UPS (2U, `#contact`):** a green screen reading "UPS · UPLINK / GET IN TOUCH / BATT 100% · ONLINE", with key-style links: `mailto:danieltaylor.connect@gmail.com`, https://github.com/daniel-784, https://www.linkedin.com/in/daniel-taylor-208262317, and `Daniel_Taylor_CV.pdf`.
- A base with vents, and feet.
- Mounting rails with square holes run down both sides, and every unit has ears with Phillips screws (2 screws on 2U units).

### Unit anatomy
Each unit is a `<button class="unit-btn">` face showing two LEDs, the name, `U# · MODEL`, the front hardware (`faceDetail`), and a PULL OUT / PUSH IN tag. When open, a **drawer** slides out with slide rails, "CHASSIS OPEN · U#", a description, bullets, tags, an optional link, and a **monitor** (bezel + 16:9 glass) showing an SVG diagram or a screenshot.

### `UNITS` schema (in `script.js`)
```js
{ id, u: 'U2–3', tall: true|false, kind: 'bays'|'ports'|'vent',
  bays: [{label, led, flick}], ports: [colours], cols: n, led: colour,
  name, model, desc, bullets: [], tags: [], link, href,
  screen: { svg: 'key', caption } | { img: 'images/x.png', alt, caption } }
```
- **To add a project:** add an object to `UNITS`, add its patch ports to `CABLE_MAP`, and keep the U numbering continuous. The rack is labelled 14U, so update "14U" if it grows.

### Current units
| U | id | Name | Front hardware | Monitor |
|---|---|---|---|---|
| U2–3 | `fyp` | Final Year Project: IaC for SMEs | 2U, 8 drive bays | SVG `fyp`: Git → Terraform → Proxmox → Ansible → Hardened SME |
| U4–5 | `munster` | Proxmox Data Centre Design | 2U, 3 node sleds PVE-01..03 | SVG `cluster`: switch, 3 PowerEdge nodes, iDRAC |
| U6 | `shop` | Full-Stack E-Commerce App | 1U, 8 ports + vent | SVG `shop`: Buyer/Seller → PHP app → MySQL |
| U7 | `aws` | Cloud Projects: AWS Academy | 1U, vent + blue power button | SVG `aws`: Internet → gateway → VPC → subnet → EC2/IIS + firewall rules |
| U8 | `banner` | Banner Digital Website | 1U, 4 ports | img `images/banner-digital.png` (not yet added) |
| U9 | `game` | Rift Fishing | 1U, vent | img `images/rift-fishing.png` (not yet added) |
| U10 | `netacad` | Cisco NetAcad Networking Labs | 1U, 24-port switch | SVG `netacad`: R1–R2 OSPF, trunk to SW1, PCs on VLAN 10/20 |
| U11 | `work` | Crew Member: Vegalicious | 1U, vent, amber LED | none, and no link |

The `DIAGRAMS` object holds the SVG content, built with the `box()`, `ln()`, `tx()` and `arrow()` helpers on a 280×160 viewBox.

### Content facts and caveats
- **FYP:** Infrastructure as Code for SME infrastructure on Proxmox (Terraform + Ansible). Builds on the Munster Sports project. The proposal (document + slides) was submitted in December 2026. The build hasn't started, so the bullets begin with **"Planned:"**. Update them as work progresses.
- **Munster Sports:** a group project with a **team of four**. Daniel's role covered virtualisation, the server platform, the domain, backups and monitoring. It included Proxmox VE on 3 Dell PowerEdge servers in a cluster, Windows Server VMs (networking, drive mapping, file sharing), iDRAC, migration/snapshots/backups/DR, and ongoing admin.
- **E-commerce stack:** **PHP + MySQL was inferred** from his CV skills. He hasn't confirmed it.
- **Banner Digital:** a site for his dad's aerial/satellite/broadband business in Kilkee, described on the site as "family-run". It's on the bannerdigital.ie domain (via Register365), with the code in a GitHub repo, hosted on Cloudflare Pages, and live since Dec 2026.
- **Rift Fishing:** his own fishing game, in development. The name may change, because an upcoming Steam game has the same name. Daniel also does Roblox Studio development; whether that's the same project is unclear, so don't assume.
- **NetAcad:** weekly labs on Cisco 4221 routers and Catalyst 2960 switches, covering VLANs, trunking, static and OSPF routing, a structured troubleshooting method, and device security (SSH, port security). He's currently doing the Network Security course.
- **AWS Academy (2025):** VPC, EC2 from an AMI with firewall rules and IIS, and an AWS vs Azure vs Google Cloud cost comparison for a small business.
- **Work:** Vegalicious food truck crew, Jul 2025 – Aug 2026.

## 6. Interactions and effects

- **Boot sequence (`boot()`):** runs when the door opens. Each rack part gets a staggered `--d` delay (110ms per part), and `.rack.booting` triggers the `powerOn` filter animation and the `ledOn` LED flicker. `#upCount` goes "POST…" → "1/8 UP" … "8/8 UP". It plays a POST beep and is skipped under reduced motion.
- **Cable tracing (`traceCables(id)`):** hovering over or focusing a unit adds `.tracing` to `#patch`, dims the other ports, adds a pulsing glow to that unit's ports from `CABLE_MAP`, and sets the label (e.g. "→ U10 · P17,18,20,21,22"). The current map is fyp 0–3, munster 4–6, shop 7–8, aws 9–10, game 11, banner 14–15, netacad 16,17,19,20,21, work 23.
- **Rear view:** `#rackFlipper` is a CSS grid with `.side-front` and `.side-back` stacked in one cell. Each `[data-flip]` button toggles `.flipped`, which applies `rotateY(180deg)` with backface hiding. Focus moves to the button on the other side. The rear has 5 spinning fans, one rear row per unit (`#rearUnits`: label, NIC ports with matching cable colours via `data-cable`, vent, PSU sockets), a striped cable-management arm, and a cream **service tag** (`<dl>`: Owner, Role, Site, Home, Status, Standing, Off hours, plus a barcode), then 2× "PSU · 750W" modules with power cords.
- **Sound (`sfx`):** generated live with the Web Audio API, with no audio files. It's **off by default**, toggled by the fixed bottom-right **SOUND OFF/ON** button (`aria-pressed`). The effects are a door click and creak; a POST beep; a drawer slide (different on open and close); and a flip whoosh. There is **no ambient fan sound**: Daniel found it too intense and asked for it removed (Dec 2026), so don't add one back unless he asks. The `AudioContext` is created on the first click, to satisfy browser autoplay rules.

## 7. Visual system

- **Colours:** background `#0d1014`; text `#e6e9ee`; muted `#8a94a3`; soft `#b8c0cc`; lines `#2c333d`; accent blue `#7cc4ff`; LED green `#4ade80`; LED amber `#f5b544`; LCD background `#08130c` with text `#6ee794`. Rack metals run from `#1c2026` to `#2a2f37`.
- **Fonts (Google Fonts):** Space Grotesk 500/700 for display, Inter 400/500/600 for body, JetBrains Mono 500 for labels and LCDs.
- **Phones (≤640px):** unit front hardware is hidden, the monitor goes full width, fans get smaller, the service tag is one column, and rear NICs/PSUs are hidden.

## 8. Next steps, in priority order

1. **Link preview image (Open Graph). This is the immediate task.**
   - Create `og.png` at **1200×630**: the DT-01 rack front with "Daniel Taylor · Networks & Cyber Security" in the site's style. You could render the real page with a headless browser and crop it, or compose it.
   - Add to `<head>` in `index.html`:
     `og:title` ("DT-01 · Daniel Taylor"), `og:description` (reuse the meta description), `og:image` = `https://daniel-784.github.io/og.png`, `og:image:width`/`og:image:height`, `og:url`, `og:type` = `website`, `twitter:card` = `summary_large_image`, plus matching `twitter:` title, description and image.
   - Test with the LinkedIn Post Inspector after deploying.
2. **GitHub profile README:** create repo `daniel-784/daniel-784`, whose `README.md` shows on his profile, linking to the site at the top. The agreed text:
   > Hi, I'm Daniel 👋 a third-year BSc Computer Networks & Cyber Security student at the Technological University of the Shannon (TUS).
   > - 🌐 **Networking:** configuring Cisco routers and switches
   > - 🖥️ **Virtualisation:** virtualised a full SME infrastructure on a 3-node Proxmox cluster
   > - ☁️ **Cloud:** AWS Academy (fill in the exact course name, e.g. Cloud Foundations)
   > - 💻 **Programming:** C++, HTML, PHP and SQL
   > - 🎮 **Outside college:** game development in Roblox Studio
   >
   > Below you'll find a selection of my current and completed projects.
   >
   > 📫 I'm looking for a **6-month work placement starting January 2027**. Get in touch at danieltaylor.connect@gmail.com or on LinkedIn.

   Emoji are fine in the README; only the site itself avoids them. Also suggest pinning his best repos.
3. **Monitor screenshots:** add `images/banner-digital.png` and `images/rift-fishing.png`, ideally 16:9, e.g. 1280×720.
4. **Phone pass:** check that the welcome, door, drawers, rear view and sound button all work well at 390px wide.
5. **Spread the link:** put the URL on his CV header, LinkedIn (Contact info → Website) and the GitHub README. A short screen recording of the door and boot sequence would make a good LinkedIn post.
6. **Content upkeep:** confirm the e-commerce stack, change the FYP "Planned:" bullets as the work happens, add the exact AWS Academy course name, and update Rift Fishing if it's renamed.
7. **Later ideas (not committed):** live stats on the top LCD (e.g. latest GitHub commit via the GitHub API, which would need `connect-src https://api.github.com` if a CSP is ever applied), and a custom domain (see section 1).

## 9. Related
- A design mockup of an earlier version exists on claude.ai (a design canvas called "Server Rack Portfolio"). The code in this repo is now ahead of it and is the source of truth.
- Daniel's public links: GitHub `daniel-784`, LinkedIn `daniel-taylor-208262317`, email `danieltaylor.connect@gmail.com`.
