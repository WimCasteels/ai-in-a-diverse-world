/* AI in a Diverse World — shared layout and page rendering.
   Content comes from js/data.js; you normally don't need to edit this file. */

(function () {
  const page = document.body.dataset.page;

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const fmtDate = (iso) =>
    iso ? new Date(iso + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "";

  const epColor = (ep) => ep.color || "coral";
  const tags = (ep) => (ep.keywords || []).map((k) => `<span class="tag c-${epColor(ep)}">${esc(k)}</span>`).join("");

  // A host's contact details (email and LinkedIn) as links; empty fields are skipped.
  const hostLinks = (h) => {
    const c = h.contact || {};
    return [
      c.email && { kind: "Email", label: c.email, url: "mailto:" + c.email },
      c.linkedin && { kind: "LinkedIn", label: "LinkedIn", url: c.linkedin },
      c.newsletter && { kind: "Newsletter", label: "Newsletter", url: c.newsletter },
      c.website && { kind: "Website", label: c.websiteLabel || c.website.replace(/^https?:\/\/(www\.)?/, "").split("/")[0], url: c.website },
    ].filter(Boolean);
  };
  const HOST_COLORS = ["coral", "teal", "amber", "rose"];
  const sorted = () => [...EPISODES].sort((a, b) => a.number - b.number);
  // An episode is "out" once its date has passed (one per week).
  const isOut = (ep) => !ep.date || new Date(ep.date + "T00:00:00") <= new Date();
  const live = (links) => (links || []).filter((l) => l.url);

  /* ---------- Header & footer ---------- */
  // One overview page: the menu jumps to its sections.
  const NAV = [
    ["index.html#episodes", "Episodes"],
    ["index.html#guests", "Guests"],
    ["index.html#about", "About"],
    ["index.html#contact", "Contact"],
  ];

  function header() {
    const items = NAV.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join("");
    return `
      <a class="skip-link" href="#main">Skip to content</a>
      <header class="site-header">
        <div class="container">
          <a class="brand" href="index.html" aria-label="${esc(SITE.title)}, home">
            <img src="assets/icon.png" alt="" width="40" height="40"><span>AI in a Diverse World</span>
          </a>
          <button class="nav-toggle" aria-expanded="false" aria-controls="site-nav">Menu</button>
          <nav class="site-nav" id="site-nav" aria-label="Main"><ul>${items}</ul></nav>
        </div>
      </header>`;
  }

  function footer() {
    const listen = live(SITE.platforms).map((p) => `<li><a href="${esc(p.url)}">${esc(p.name)}</a></li>`).join("");
    return `
      <footer class="site-footer on-dark">
        <div class="container">
          <div class="footer-grid">
            <div>
              <h2>${esc(SITE.title)}</h2>
              <p>${esc(SITE.tagline)}.<br>Hosted by ${HOSTS.map((h) => esc(h.name)).join(" &amp; ")}.</p>
            </div>
            <div>
              <h2>Explore</h2>
              <ul>${NAV.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join("")}</ul>
            </div>
            <div>
              <h2>Listen</h2>
              <ul>${listen || "<li>Platform links coming soon</li>"}<li><a href="index.html#contact">Contact the hosts</a></li></ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© ${Math.max(2027, new Date().getFullYear())} ${esc(SITE.title)}</span>
            <a href="privacy.html">Privacy</a>
          </div>
        </div>
      </footer>`;
  }

  document.body.insertAdjacentHTML("afterbegin", header());
  document.body.insertAdjacentHTML("beforeend", footer());

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
  });

  /* ---------- Reusable pieces ---------- */
  function listenButtons(target) {
    const el = document.getElementById(target);
    if (!el) return;
    const links = live(SITE.platforms);
    el.innerHTML = links.length
      ? `<span class="listen-label">Listen and subscribe on</span>` +
        links.map((p) => `<a class="btn" href="${esc(p.url)}">${esc(p.name)}</a>`).join("")
      : `<span class="placeholder-note">Add your Spotify, Apple Podcasts, YouTube and RSS links in js/data.js</span>`;
  }

  const avatar = (p, cls = "", color = "coral") =>
    p.photo
      ? `<img class="avatar ${cls} c-${color}" src="${esc(p.photo)}" alt="Photo of ${esc(p.name)}">`
      : `<div class="avatar ${cls} c-${color}" aria-hidden="true">${esc(p.initials || "?")}</div>`;

  const player = (ep) =>
    !isOut(ep)
      ? `<div class="audio-soon">This episode comes out on ${fmtDate(ep.date)}.</div>`
      : ep.audio
      ? `<audio controls preload="none" src="${esc(ep.audio)}">Your browser can't play this audio. <a href="${esc(ep.audio)}">Download the episode</a>.</audio>`
      : `<div class="audio-soon">Audio coming soon.</div>`;

  const exampleNote = (ep) => (ep.example ? `<span class="placeholder-note">Example content: replace in js/data.js</span>` : "");

  const episodeCard = (ep) => `
    <a class="card ep-card c-${epColor(ep)}" href="episode.html?id=${encodeURIComponent(ep.id)}">
      <span class="ep-num">#${String(ep.number).padStart(2, "0")}</span>
      <h3>${esc(ep.title)}</h3>
      <div class="meta"><span>with ${esc(ep.guest.name)}</span>${isOut(ep) ? `<span>${fmtDate(ep.date)}</span>${ep.duration ? `<span>${esc(ep.duration)}</span>` : ""}` : `<span class="badge">Out on ${fmtDate(ep.date)}</span>`}</div>
      ${ep.summary ? `<p>${esc(ep.summary)}</p>` : ""}
      <div class="tags">${tags(ep)}</div>
    </a>`;

  /* ---------- Pages ---------- */
  const pages = {
    home() {
      listenButtons("hero-listen");
      document.getElementById("recent").innerHTML = sorted().map(episodeCard).join("");
      document.getElementById("guest-row").innerHTML = sorted().map((ep) => `
        <li>
          <a class="guest c-${epColor(ep)}" href="episode.html?id=${encodeURIComponent(ep.id)}">
            ${avatar(ep.guest, "", epColor(ep))}
            <span class="guest-name">${esc(ep.guest.name)}</span>
            ${ep.guest.role ? `<span class="guest-role">${esc(ep.guest.roleShort || ep.guest.role)}</span>` : ""}
            <span class="guest-ep">Episode #${String(ep.number).padStart(2, "0")}</span>
          </a>
        </li>`).join("");
      pages.hosts();
      pages.crew();
      pages.contact();
      // Content above the sections is built here, so jump to #about / #contact again once it exists.
      if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    },

    episode() {
      const id = new URLSearchParams(location.search).get("id");
      const ep = EPISODES.find((e) => e.id === id) || sorted()[0];  // fallback: first episode
      const root = document.getElementById("episode");
      if (!ep) { root.innerHTML = "<p>Episode not found.</p>"; return; }
      document.title = `${ep.title} | ${SITE.title}`;
      document.querySelector('meta[name="description"]')?.setAttribute("content", ep.summary || `${ep.title}: a conversation with ${ep.guest.name}.`);

      const g = ep.guest;
      const section = (title, html) => (html ? `<h2>${title}</h2>${html}` : "");
      const ul = (arr) => (arr && arr.length ? `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "");
      const all = sorted();
      const idx = all.indexOf(ep);
      const older = all[idx - 1], newer = all[idx + 1];

      document.getElementById("episode-hero").innerHTML = `
        <div class="container">
          <span class="eyebrow">Episode #${String(ep.number).padStart(2, "0")}</span>
          <h1>${esc(ep.title)}</h1>
          <div class="meta" style="font-size:1rem"><span>with ${esc(g.name)}${g.role ? ", " + esc(g.roleShort || g.role) : ""}</span><span>${fmtDate(ep.date)}</span>${ep.duration ? `<span>${esc(ep.duration)}</span>` : ""}</div>
          <div class="tags" style="margin-top:1rem">${tags(ep)}</div>
        </div>`;

      root.innerHTML = `
        <div class="prose">
          ${exampleNote(ep)}
          ${player(ep)}
          <div class="listen" id="ep-listen"></div>
          ${section("About this episode", ep.summary ? `<p>${esc(ep.summary)}</p>` : "")}
          ${section("Key takeaways", ul(ep.takeaways))}
          ${ep.tryThis && ep.tryThis.length ? `
            <div class="try-this">
              <span class="eyebrow">Try this</span>
              <h2>Using AI thoughtfully</h2>
              <ol>${ep.tryThis.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>
            </div>` : ""}
          ${section("Chapters", ep.chapters && ep.chapters.length ? `<ul class="chapters">${ep.chapters.map((c) => `<li><time>${esc(c.time)}</time><span>${esc(c.title)}</span></li>`).join("")}</ul>` : "")}
          ${section("Sources & further reading", ep.sources && ep.sources.length ? `<ul>${ep.sources.map((s) => `<li>${s.url ? `<a href="${esc(s.url)}">${esc(s.name)}</a>` : esc(s.name)}</li>`).join("")}</ul>` : "")}
          <h2>Transcript</h2>
          ${ep.transcript
            ? `<details class="transcript"><summary>Read the full transcript</summary>${ep.transcript.split(/\n\s*\n/).map((p) => `<p>${esc(p)}</p>`).join("")}</details>`
            : `<p class="audio-soon">The transcript will be added soon.</p>`}
          <nav class="listen" aria-label="More episodes" style="margin-top:3rem">
            ${older ? `<a class="btn" href="episode.html?id=${encodeURIComponent(older.id)}">← #${older.number} ${esc(older.title)}</a>` : ""}
            ${newer ? `<a class="btn" href="episode.html?id=${encodeURIComponent(newer.id)}">#${newer.number} ${esc(newer.title)} →</a>` : ""}
          </nav>
        </div>
        <aside>
          <div class="card person">
            <span class="eyebrow">The guest</span>
            ${avatar(g, "avatar-lg", epColor(ep))}
            <h3>${esc(g.name)}</h3>
            ${g.role ? `<div class="meta">${esc(g.role)}</div>` : ""}
            ${g.bio ? `<p>${esc(g.bio)}</p>` : ""}
            ${live(g.links).map((l) => `<a href="${esc(l.url)}">${esc(l.name)} ↗</a>`).join("")}
          </div>
        </aside>`;
      listenButtons("ep-listen");
    },

    crew() {
      if (typeof CREW === "undefined") return;
      const colors = ["amber", "teal", "rose", "green", "indigo", "coral"];
      document.getElementById("crew-intro").textContent = CREW_INTRO;
      document.getElementById("crew").innerHTML = CREW.map((c, i) => `
        <li class="crew-member">
          ${avatar(c, "", colors[i % colors.length])}
          <div><strong>${c.linkedin ? `<a href="${esc(c.linkedin)}" rel="noopener">${esc(c.name)} <span class="visually-hidden">on LinkedIn</span>↗</a>` : esc(c.name)}</strong>${c.role ? `<span>${esc(c.role)}</span>` : ""}</div>
        </li>`).join("");
    },

    hosts() {
      document.getElementById("hosts").innerHTML = HOSTS.map((h, i) => `
        <div class="card person">
          ${avatar(h, "avatar-lg", HOST_COLORS[i % HOST_COLORS.length])}
          <h3>${esc(h.name)}</h3>
          <div class="meta">${esc(h.role)}</div>
          ${h.bio ? `<p>${esc(h.bio)}</p>` : `<span class="placeholder-note">Add a short bio in js/data.js</span>`}
          <div class="socials">${hostLinks(h).map((l) => `<a href="${esc(l.url)}"${l.kind === "Email" ? "" : ' rel="noopener"'}>${l.kind === "Email" ? "Email" : `${esc(l.label)} ↗`}</a>`).join("")}</div>
        </div>`).join("");
    },

    contact() {
      document.getElementById("host-contacts").innerHTML = HOSTS.map((h, i) => {
        const links = hostLinks(h).filter((l) => l.kind === "Email" || l.kind === "LinkedIn");
        const first = h.name.split(" ")[0];
        return `
          <div class="card host-contact c-${HOST_COLORS[i % HOST_COLORS.length]}">
            ${avatar(h, "", HOST_COLORS[i % HOST_COLORS.length])}
            <div>
              <h3>${esc(h.name)}</h3>
              ${links.length
                ? `<div class="contact-links">${links.map((l) =>
                    `<a class="btn${l.kind === "Email" ? " btn-primary" : ""}" href="${esc(l.url)}">${l.kind === "Email" ? `Email ${esc(first)}` : `${esc(first)} on LinkedIn ↗`}</a>`).join("")}</div>
                   ${h.contact?.email ? `<p class="meta">${esc(h.contact.email)}</p>` : ""}`
                : `<span class="placeholder-note">Add email and LinkedIn in js/data.js (HOSTS → contact)</span>`}
            </div>
          </div>`;
      }).join("");
    },
  };

  if (pages[page]) pages[page]();
})();
