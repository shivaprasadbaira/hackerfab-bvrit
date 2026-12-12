/**
 * HackerFab BVRIT — IITB-Replicated Page Router & Interactive Modules
 */
(function () {
  "use strict";

  const D = window.BVRIT_SITE;
  if (!D) return;

  const byId = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  const formatINR = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");

  // ── SINGLE-PAGE ROUTER (matches hackerfabiitb.org) ───────────────
  const pages = ["home", "about", "timeline", "docs", "start"];
  let currentPage = "home";

  function showPage(name) {
    if (!pages.includes(name)) name = "home";
    currentPage = name;

    pages.forEach((p) => {
      const el = byId("page-" + p);
      if (!el) return;
      if (p === name) {
        el.classList.add("active");
        el.scrollTop = 0;
        requestAnimationFrame(() => el.classList.add("visible"));
      } else {
        el.classList.remove("visible", "active");
      }
    });

    document.querySelectorAll("[data-page]").forEach((link) => {
      link.classList.toggle("active", link.dataset.page === name);
    });

    if (window.location.hash !== "#" + name) {
      try { history.replaceState(null, "", "#" + name); } catch (e) {}
    }

    const navMenu = byId("navMenu");
    if (navMenu) navMenu.classList.remove("active");
  }

  document.querySelectorAll("[data-page]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      showPage(el.dataset.page);
    });
  });

  const navLogo = byId("navLogoBtn");
  if (navLogo) {
    navLogo.addEventListener("click", (e) => {
      e.preventDefault();
      showPage("home");
    });
  }

  const hamburger = byId("hamburger");
  if (hamburger) {
    hamburger.addEventListener("click", () => {
      byId("navMenu").classList.toggle("active");
    });
  }

  // ── FLOATING PARTICLES ON HOME (IITB effect) ───────────────────────
  function renderParticles() {
    const host = byId("home-particles");
    if (!host) return;
    const tokens = ["SiO2", "405nm", "DMD", "S1813", "MF-319", "10x", "0.54um", "NMOS", "DLP", "NA 0.25", "//", "HF"];
    host.innerHTML = Array.from({ length: 16 }, (_, i) => {
      const left = ((i * 19 + 7) % 92) + 4;
      const dur = 8 + (i % 6) * 1.4;
      const delay = (i % 5) * 0.65;
      const tok = tokens[i % tokens.length];
      return `<div class="home-particle" style="left:${left}%;bottom:-20px;animation-duration:${dur}s;animation-delay:${delay}s;">${esc(tok)}</div>`;
    }).join("");
  }

  // ── APPLY MODAL ────────────────────────────────────────────────────
  const modal = byId("applyModal");
  const openModalBtn = byId("openModal");
  const closeModalBtn = byId("closeModal");
  if (openModalBtn && modal) {
    openModalBtn.addEventListener("click", () => {
      modal.style.display = "block";
    });
  }
  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener("click", () => {
      modal.style.display = "none";
    });
  }
  window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

  // ── COLLAGE FLIP CARDS + ROADMAP + JOURNEY ─────────────────────────
  function renderAboutAndTimeline() {
    byId("photo-collage").innerHTML = D.collage
      .map(
        (c, i) => `
      <div class="collage-item ${c.main ? "collage-main" : ""}" id="collage${i}">
        <div class="collage-flip-inner">
          <div class="collage-front"><img src="${esc(c.src)}" alt="${esc(c.alt)}" /></div>
          <div class="collage-back">
            <h4>${esc(c.title)}</h4>
            <p>${esc(c.caption)}</p>
          </div>
        </div>
        <span class="collage-hint">click to flip</span>
      </div>`
      )
      .join("");

    document.querySelectorAll(".collage-item").forEach((card) => {
      card.addEventListener("click", () => card.classList.toggle("flipped"));
    });

    byId("tech-goals-grid").innerHTML = D.roadmapTools
      .map(
        (t) => `
      <div class="tech-card">
        <span class="status ${esc(t.statusClass)}">${esc(t.statusText)}</span>
        ${
          t.img
            ? `<img src="${esc(t.img)}" alt="${esc(t.title)}" />`
            : `<div class="tech-card-placeholder">${esc(t.placeholder)}</div>`
        }
        <h4>${esc(t.title)}</h4>
        <p>${esc(t.desc)}</p>
      </div>`
      )
      .join("");

    byId("timeline-list").innerHTML = D.timeline
      .map(
        (item) => `
      <div class="timeline-item">
        <div class="timeline-marker ${esc(item.type)}">${esc(item.badge)}</div>
        <div class="timeline-content">
          <div class="timeline-date">${esc(item.date)}</div>
          <h4>${esc(item.title)}</h4>
          <p>${esc(item.desc)}</p>
        </div>
      </div>`
      )
      .join("");
  }

  // ── DOCUMENTATION + LIVE CALCULATOR + BOM ──────────────────────────
  let activeDocId = D.docsTabs[0].id;
  function renderDocs(filterText = "") {
    const q = filterText.trim().toLowerCase();
    const list = q
      ? D.docsTabs.filter((t) => `${t.title} ${t.tag} ${t.html}`.toLowerCase().includes(q))
      : D.docsTabs;

    if (list.length > 0 && !list.some((t) => t.id === activeDocId)) activeDocId = list[0].id;

    byId("docs-tabs").innerHTML = list.length
      ? list
          .map(
            (t) => `
        <button class="doc-tab-btn ${t.id === activeDocId ? "active" : ""}" data-doc="${esc(t.id)}">
          <span>${esc(t.title)}</span>
          <span style="opacity:0.7;">${esc(t.tag)}</span>
        </button>`
          )
          .join("")
      : `<p style="font-size:0.7rem;color:var(--ink-muted);">No matching topic.</p>`;

    const current = list.find((t) => t.id === activeDocId) || D.docsTabs[0];
    byId("docs-content").innerHTML = current.html;

    byId("docs-tabs").querySelectorAll(".doc-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDocId = btn.dataset.doc;
        renderDocs(byId("doc-search").value);
      });
    });
  }

  function initCalculator() {
    const dmdSel = byId("calc-dmd");
    const objSel = byId("calc-obj");

    dmdSel.innerHTML = Object.entries(D.dmdPresets)
      .map(([k, v]) => `<option value="${esc(k)}">${esc(v.label)}</option>`)
      .join("");
    objSel.innerHTML = D.objectivePresets
      .map((o, i) => `<option value="${i}">${esc(o.label)}</option>`)
      .join("");

    const compute = () => {
      const dmd = D.dmdPresets[dmdSel.value];
      const obj = D.objectivePresets[Number(objSel.value)] || D.objectivePresets[0];
      const wlNm = Math.max(200, Math.min(900, parseFloat(byId("calc-wl").value) || 405));
      const dieMm = Math.max(0.5, Math.min(50, parseFloat(byId("calc-die").value) || 5));
      const ovUm = Math.max(0, Math.min(200, parseFloat(byId("calc-ov").value) || 20));

      const pxUm = dmd.pitch / obj.mag;
      const tileW = (dmd.w * pxUm) / 1000;
      const tileH = (dmd.h * pxUm) / 1000;
      const wlUm = wlNm / 1000;
      const rayleigh = (0.61 * wlUm) / obj.na;
      const robustLs = Math.max(1.2 * rayleigh, 2.0 * pxUm);
      const dofHalf = wlUm / (2 * obj.na * obj.na);

      const stepX = Math.max(0.05, tileW - ovUm / 1000);
      const stepY = Math.max(0.05, tileH - ovUm / 1000);
      const tx = dieMm <= tileW ? 1 : 1 + Math.ceil((dieMm - tileW) / stepX);
      const ty = dieMm <= tileH ? 1 : 1 + Math.ceil((dieMm - tileH) / stepY);

      byId("out-px").textContent = `${pxUm.toFixed(3)} µm`;
      byId("out-fov").textContent = `${tileW.toFixed(3)} × ${tileH.toFixed(3)} mm`;
      byId("out-ray").textContent = `${rayleigh.toFixed(2)} µm (clean ≥ ${robustLs.toFixed(2)} µm)`;
      byId("out-dof").textContent = `±${dofHalf.toFixed(2)} µm (${(2 * dofHalf).toFixed(2)} µm)`;
      byId("out-tiles").textContent = `${tx} × ${ty} = ${tx * ty} shots`;
      byId("out-time").textContent = `~${((tx * ty * 8) / 60).toFixed(1)} min @ 8s/shot`;
    };

    [dmdSel, objSel, byId("calc-wl"), byId("calc-die"), byId("calc-ov")].forEach((el) =>
      el.addEventListener("input", compute)
    );
    compute();
  }

  let activeBomMode = "iitb2l";
  function renderBom() {
    const q = (byId("bom-search").value || "").trim().toLowerCase();
    const head = byId("bom-head");
    const body = byId("bom-body");

    if (activeBomMode === "iitb2l") {
      const rows = D.bomIITB2L.filter(
        (r) => !q || `${r.group} ${r.item} ${r.vendor} ${r.status}`.toLowerCase().includes(q)
      );
      const cSum = rows.filter((r) => r.group === "IITB Core").reduce((a, b) => a + b.cost, 0);
      const mSum = rows.filter((r) => r.group !== "IITB Core").reduce((a, b) => a + b.cost, 0);
      head.innerHTML = `<tr><th>#</th><th>Group</th><th>Material & Spec</th><th class="num">Qty</th><th class="num">Approx Ex-GST</th><th>Status</th><th>Where to Buy</th></tr>`;
      body.innerHTML =
        rows
          .map(
            (r) => `
          <tr>
            <td>${r.id}</td>
            <td><code>${esc(r.group)}</code></td>
            <td>${r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.item)}</a>` : esc(r.item)}</td>
            <td class="num">${r.qty}</td>
            <td class="num">${formatINR(r.cost)}</td>
            <td>${esc(r.status)}</td>
            <td>${esc(r.vendor)}</td>
          </tr>`
          )
          .join("") +
        `<tr class="total-row"><td colspan="4">IITB Core (${formatINR(cSum)}) + Missing HW (${formatINR(mSum)})</td><td class="num">${formatINR(cSum + mSum)}</td><td colspan="2">Exact IITB ~₹2L Replica (Ex-GST)</td></tr>`;
    } else {
      const rows = D.bomBVRIT3L.filter(
        (r) => !q || `${r.wave} ${r.item} ${r.vendor} ${r.basis}`.toLowerCase().includes(q)
      );
      const ex = rows.reduce((a, b) => a + b.exGst, 0);
      const inc = rows.reduce((a, b) => a + b.inclGst, 0);
      head.innerHTML = `<tr><th>#</th><th>Wave</th><th>Material Bundle</th><th class="num">Ex-GST</th><th class="num">Est. Incl. 18% GST</th><th>Basis</th><th>Vendor</th></tr>`;
      body.innerHTML =
        rows
          .map(
            (r) => `
          <tr>
            <td>${r.id}</td>
            <td><code>${esc(r.wave)}</code></td>
            <td>${esc(r.item)}</td>
            <td class="num">${formatINR(r.exGst)}</td>
            <td class="num">${formatINR(r.inclGst)}</td>
            <td>${esc(r.basis)}</td>
            <td>${esc(r.vendor)}</td>
          </tr>`
          )
          .join("") +
        `<tr class="total-row"><td colspan="3">Full BVRIT Build (Deduct ~₹15k if hotplate/solvents owned)</td><td class="num">${formatINR(ex)}</td><td class="num">${formatINR(inc)}</td><td colspan="2">Inside ₹3.0L Budget</td></tr>`;
    }

    byId("btn-bom-iitb").classList.toggle("active", activeBomMode === "iitb2l");
    byId("btn-bom-bvrit").classList.toggle("active", activeBomMode === "bvrit3l");
  }

  // Boot
  renderParticles();
  renderAboutAndTimeline();
  renderDocs("");
  initCalculator();
  renderBom();

  byId("doc-search").addEventListener("input", (e) => renderDocs(e.target.value));
  byId("bom-search").addEventListener("input", renderBom);
  byId("btn-bom-iitb").addEventListener("click", () => {
    activeBomMode = "iitb2l";
    renderBom();
  });
  byId("btn-bom-bvrit").addEventListener("click", () => {
    activeBomMode = "bvrit3l";
    renderBom();
  });

  const initialHash = (window.location.hash || "#home").slice(1);
  showPage(pages.includes(initialHash) ? initialHash : "home");
  window.addEventListener("hashchange", () => {
    const h = (window.location.hash || "#home").slice(1);
    if (pages.includes(h) && h !== currentPage) showPage(h);
  });
})();
