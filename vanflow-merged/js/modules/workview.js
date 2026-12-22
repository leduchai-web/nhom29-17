/* VănFlow — khung đọc văn bản: chú giải, phóng chữ, trích dẫn, dòng sự kiện. */
window.WorkView = (function () {
  function renderReading(container, work, opts) {
    opts = opts || {};
    let fontStep = 0;
    const annotsBySection = {};
    (work.annotations || []).forEach(a => { (annotsBySection[a.sectionId] = annotsBySection[a.sectionId] || []).push(a); });

    function highlight(text, sectionId) {
      let html = VF.esc(text);
      (annotsBySection[sectionId] || []).forEach(a => {
        const safe = VF.esc(a.term);
        html = html.replace(safe, '<span class="annot" data-annot="' + a.id + '" tabindex="0" role="button" title="Xem chú giải">' + safe + "</span>");
      });
      return html;
    }

    function render() {
      const fs = 16 + fontStep * 1.5;
      container.innerHTML =
        '<div class="row between wrap mb-2">' +
        '<div class="eyebrow mb-0">Đọc văn bản</div>' +
        '<div class="row" style="gap:6px"><button class="btn btn-outline btn-sm" id="wv-fminus" aria-label="Giảm cỡ chữ">A−</button><button class="btn btn-outline btn-sm" id="wv-fplus" aria-label="Tăng cỡ chữ">A+</button></div>' +
        "</div>" +
        '<div class="read-body" id="wv-body" style="font-size:' + fs + 'px">' +
        work.sections.map(s => {
          const ann = (annotsBySection[s.id] || [])[0];
          return '<div class="mb-3" data-section="' + s.id + '">' +
            '<div class="eyebrow amber mb-1">' + VF.esc(s.label) + " · " + VF.esc(work.author) + "</div>" +
            '<h3 class="display mb-2" style="font-size:21px">' + VF.esc(s.heading) + "</h3>" +
            "<p>" + highlight(s.text, s.id) + "</p>" +
            (s.highlight && ann ? '<div class="quote-block"><div class="q-label"><span>Đọc hiểu · ' + VF.esc(ann.kind === "bieu-tuong" ? "Biểu tượng" : "Chi tiết") + '</span><span class="badge peach">' + VF.esc(ann.term) + "</span></div>" +
              '<div class="q-text">' + highlight(s.text, s.id) + "</div></div>" : "") +
            '<div class="panel-note green"><span class="label">Chú giải đọc hiểu</span>' + VF.esc(s.note) + "</div>" +
            "</div>";
        }).join("") +
        "</div>";

      VF.qs("#wv-fminus", container).addEventListener("click", () => { fontStep = Math.max(-2, fontStep - 1); render(); });
      VF.qs("#wv-fplus", container).addEventListener("click", () => { fontStep = Math.min(4, fontStep + 1); render(); });
      VF.qsa("[data-annot]", container).forEach(el => {
        const open = () => {
          const a = (work.annotations || []).find(x => x.id === el.getAttribute("data-annot"));
          if (opts.onAnnot) opts.onAnnot(a); else showAnnot(a);
        };
        el.addEventListener("click", open);
        el.addEventListener("keydown", e => { if (e.key === "Enter") open(); });
      });
    }

    function showAnnot(a) {
      if (!a) return;
      VF.openDrawer({
        eyebrow: a.kind === "bieu-tuong" ? "Chi tiết biểu tượng" : "Chi tiết nghệ thuật",
        title: a.term,
        body: '<p style="font-size:15px;line-height:1.8">' + VF.esc(a.text) + "</p>" +
          '<div class="panel-note green mt-2"><span class="label">Gợi ý khai thác</span>Đặt chi tiết này trong mạch toàn tác phẩm để thấy dụng ý của ' + VF.esc(work.author) + ".</div>"
      });
    }

    render();
    return { refresh: render, scrollTo(id) { const el = VF.qs('[data-section="' + id + '"]', container); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); } };
  }
  return { renderReading };
})();
