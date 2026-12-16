/* VănFlow — bản đồ tư duy SVG tương tác (nhân vật / khái niệm) + dòng sự kiện. */
window.MindMap = (function () {
  const W = 1000, H = 560;

  function nodeSize(kind) {
    if (kind === "center") return { w: 230, h: 84 };
    if (kind === "leaf") return { w: 200, h: 70 };
    return { w: 200, h: 70 };
  }
  function colors(kind) {
    if (kind === "center") return { fill: "#14432f", stroke: "#0e3a29", title: "#f3efe4", sub: "#9cc7ac" };
    if (kind === "leaf") return { fill: "#ffffff", stroke: "#c9d8cb", title: "#14432f", sub: "#6e7b71" };
    return { fill: "#f8eee1", stroke: "#e2cdb4", title: "#5c4a2e", sub: "#9a6420" };
  }

  function render(container, cfg) {
    const nodes = cfg.nodes, edges = cfg.edges || [];
    const pos = {};
    nodes.forEach(n => { const s = nodeSize(n.kind); pos[n.id] = { x: n.x / 100 * W, y: n.y / 100 * H, w: s.w, h: s.h }; });

    let edgeSvg = "";
    edges.forEach(e => {
      const a = pos[e.from], b = pos[e.to]; if (!a || !b) return;
      edgeSvg += '<path class="map-edge" d="M' + a.x + " " + a.y + " L" + b.x + " " + b.y + '"/>';
      if (e.label) {
        const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        edgeSvg += '<rect x="' + (mx - 62) + '" y="' + (my - 12) + '" width="124" height="20" rx="10" fill="#eff5ec" stroke="#e4efe3"/>';
        edgeSvg += '<text class="map-edge-label" x="' + mx + '" y="' + (my + 2) + '" text-anchor="middle">' + VF.esc(e.label) + "</text>";
      }
    });

    let nodeSvg = "";
    nodes.forEach(n => {
      const p = pos[n.id], c = colors(n.kind);
      const sel = cfg.selectedId === n.id ? " selected" : "";
      const rx = n.kind === "center" ? 16 : 12;
      nodeSvg +=
        '<g class="map-node' + sel + '" data-id="' + n.id + '" tabindex="0" role="button" aria-label="' + VF.esc(n.label) + '">' +
        '<rect x="' + (p.x - p.w / 2) + '" y="' + (p.y - p.h / 2) + '" width="' + p.w + '" height="' + p.h + '" rx="' + rx + '" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="1.5"/>' +
        '<text class="n-label" x="' + p.x + '" y="' + (p.y - 4) + '" text-anchor="middle" font-size="' + (n.kind === "center" ? 22 : 18) + '" fill="' + c.title + '">' + VF.esc(n.label) + "</text>" +
        '<text class="n-sub" x="' + p.x + '" y="' + (p.y + 18) + '" text-anchor="middle" font-size="12.5" fill="' + c.sub + '">' + VF.esc(trunc(n.sub, 30)) + "</text>" +
        "</g>";
    });

    container.innerHTML =
      '<div class="map-wrap">' +
      '<svg class="map-svg" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="xMidYMid meet">' + edgeSvg + nodeSvg + "</svg>" +
      '<div class="map-tooltip"></div>' +
      "</div>";

    const wrap = VF.qs(".map-wrap", container);
    const tip = VF.qs(".map-tooltip", container);
    VF.qsa(".map-node", container).forEach(g => {
      const id = g.getAttribute("data-id");
      const n = nodes.find(x => x.id === id);
      g.addEventListener("mousemove", ev => {
        const r = wrap.getBoundingClientRect();
        tip.innerHTML = "<b>" + VF.esc(n.label) + "</b>" + VF.esc(n.detail || n.sub || "");
        tip.classList.add("show");
        let tx = ev.clientX - r.left + 14, ty = ev.clientY - r.top + 14;
        if (tx + 250 > r.width) tx = ev.clientX - r.left - 254;
        if (ty + 90 > r.height) ty = ev.clientY - r.top - 90;
        tip.style.left = tx + "px"; tip.style.top = ty + "px";
      });
      g.addEventListener("mouseleave", () => tip.classList.remove("show"));
      g.addEventListener("click", () => cfg.onSelect && cfg.onSelect(n));
      g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); cfg.onSelect && cfg.onSelect(n); } });
    });
    return wrap;
  }

  function trunc(s, n) { s = String(s || ""); return s.length > n ? s.slice(0, n - 1) + "…" : s; }

  function renderTimeline(container, events, cfg) {
    cfg = cfg || {};
    container.innerHTML = '<div class="timeline">' + events.map(e =>
      '<button class="event-node' + (cfg.activeId === e.id ? " active" : "") + '" data-id="' + e.id + '">' +
      '<div class="seq">Sự kiện ' + String(e.seq).padStart(2, "0") + "</div>" +
      '<div class="t">' + VF.esc(e.label) + "</div>" +
      '<div class="s">' + VF.esc(e.sub) + "</div></button>"
    ).join("") + "</div>";
    VF.qsa(".event-node", container).forEach(b => b.addEventListener("click", () => {
      const e = events.find(x => x.id === b.getAttribute("data-id"));
      cfg.onSelect && cfg.onSelect(e);
    }));
  }

  return { render, renderTimeline };
})();
