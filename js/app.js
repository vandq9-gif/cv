/* Vẽ trang từ dữ liệu CV (js/data.js) */
(function () {
  const B = document.body, root = B.dataset.root || "", page = B.dataset.page;
  const P = CV.person;
  document.body.classList.add("tone-" + (CV.tone || "reu"));
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const br = s => esc(s).replace(/\n/g, "<br>");
  const phoneFmt = p => String(p).replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3");
  const zalo = "https://zalo.me/" + P.zalo;
  const ICON = {
    people: '<circle cx="9" cy="8" r="3.2"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17.5" cy="9" r="2.4"/><path d="M16 13.8c2.6.2 5 2 5 5"/>',
    shield: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M8.5 12l2.3 2.3L15.5 9.6"/>',
    chart: '<path d="M4 19h16"/><path d="M6 15l4-4 3 3 5-6"/><path d="M15 8h3v3"/>',
    flag: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
    doc: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M10 12h5M10 16h5"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/>'
  };
  const ico = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICON[n] || ICON.spark}</svg>`;
  const check = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  const nav = (pdf) => `<div class="wrap"><nav class="nav">
    <a class="brand" href="${root}./">${P.logo ? `<img class="logo" src="${root}${esc(P.logo)}" alt="">` : `<span class="mono">V</span>`}<span>${esc(P.name)}</span></a>
    <div class="nav-r">${page !== "home" ? `<a class="lk" href="${root}./">Các vị trí ứng tuyển</a>` : `<a class="lk" href="${esc(P.fullProfile)}">Hồ sơ đầy đủ</a>`}
      ${pdf ? `<button class="btn btn-pri" type="button" data-pdf>Tải CV PDF</button>` : `<a class="btn btn-pri" href="${zalo}" target="_blank" rel="noopener">Nhắn Zalo</a>`}</div>
  </nav></div>`;
  const hero = (eyebrow, h1, sub, lead, acts, cov) => { cov = cov || CV.cover; return `<header class="hero${cov ? " cover" : ""}" style="${cov ? `--cover:url('${esc(new URL(root + cov, document.baseURI).href)}')` : ""}"><div class="wrap hero-in">
    <div class="hero-txt"><span class="eyebrow">${esc(eyebrow)}</span><h1>${br(h1)}</h1><p class="sub">${esc(sub)}</p><p class="lead">${esc(lead)}</p><div class="acts">${acts}</div></div>
    <div class="photo"><img src="${root}${esc(P.photo)}" alt="Ảnh ${esc(P.name)}"></div>
  </div></header>`; };
  const metrics = ms => `<section class="metrics">${ms.map(m => `<div class="metric"><b>${esc(m.v)}</b><span>${esc(m.l)}</span></div>`).join("")}</section>`;
  const cards = (title, list) => `<section><h2 class="sec">${esc(title)}</h2><div class="cards">${list.map(v => `<div class="card">${ico(v.icon)}<b>${esc(v.t)}</b><p>${esc(v.d)}</p></div>`).join("")}</div></section>`;
  const cta = note => `<section class="cta"><div><b>Liên hệ phỏng vấn</b><span>${esc(note || P.area)}</span></div>
    <div class="acts" style="margin:0"><a class="btn btn-light" href="tel:${esc(P.phone)}">${phoneFmt(P.phone)}</a><a class="btn btn-ghost" href="${zalo}" target="_blank" rel="noopener">Nhắn Zalo</a><a class="btn btn-ghost" href="mailto:${esc(P.email)}">${esc(P.email)}</a></div></section>`;
  const foot = () => `<footer class="ft"><span>${esc(P.name)} · ${esc(P.area)} · ${esc(P.email)}</span><a href="${esc(P.fullProfile)}">Hồ sơ đầy đủ, bài viết và dự án: vandq.id.vn</a></footer>`;

  let html = "";
  if (page === "home") {
    document.title = P.name + " – Hồ sơ ứng tuyển";
    const pos = CV.positions.map(p => `<a class="pos" href="${p.slug}/">${p.tag ? `<span class="tag">${esc(p.tag)}</span>` : ""}<b>${esc(p.title)}</b><span>${esc(p.short)}</span><span class="go">Xem hồ sơ →</span></a>`).join("");
    const S = CV.service;
    html = nav(false) + hero("Hồ sơ ứng tuyển", P.name, "Chọn đúng vị trí bạn đang tuyển", P.intro,
      `<a class="btn btn-pri" href="#vi-tri">Chọn vị trí</a><a class="btn btn-out" href="${zalo}" target="_blank" rel="noopener">Zalo ${phoneFmt(P.zalo)}</a>`) +
      `<div class="wrap"><main>${metrics([{ v: "9 năm", l: "sản xuất điện tử" }, { v: "65 người", l: "quy mô tổ lớn nhất" }, { v: "10% → 4%", l: "tỷ lệ lỗi dây chuyền" }, { v: "2", l: "chứng chỉ kế toán 2026" }])}
      <section id="vi-tri"><h2 class="sec">Vị trí ứng tuyển</h2><div class="pos-grid">${pos}
      <a class="pos dark" href="${S.slug}/"><span class="tag">Dịch vụ</span><b>${esc(S.title)}</b><span>${esc(S.short)}</span><span class="go">Liên hệ báo giá →</span></a></div></section>
      ${foot()}</main></div>`;
  } else if (page === "pos") {
    const p = CV.positions.find(x => x.slug === B.dataset.slug) || CV.positions[0];
    document.title = `${P.name} – ${p.title}`;
    const exp = p.experience.map(e => `<div class="job"><span class="when">${esc(e.time)}</span><h3>${esc(e.role)}</h3><div class="org">${esc(e.org)}</div><ul>${e.bullets.map(b => `<li>${esc(b)}</li>`).join("")}</ul></div>`).join("");
    const edu = CV.education.map(e => `<li>${esc(e.title)} – ${esc(e.org)} <small>(${esc(e.time)})</small></li>`).join("");
    html = nav(true) + hero("Hồ sơ ứng tuyển", P.name, p.title, p.lead,
      `<a class="btn btn-pri" href="${zalo}" target="_blank" rel="noopener">Hẹn trao đổi qua Zalo</a><button class="btn btn-out" type="button" data-pdf>Tải CV PDF</button>`, p.cover) +
      `<div class="wrap"><main>${metrics(p.metrics)}${cards("Điểm mạnh", p.values)}
      <section><h2 class="sec">Đáp ứng yêu cầu</h2><div class="match"><div class="mrow head"><span>Yêu cầu</span><span>Kinh nghiệm thực tế</span></div>
      ${p.match.map(m => `<div class="mrow"><span class="need">${esc(m.need)}</span><span class="have">${check}<span>${esc(m.have)}</span></span></div>`).join("")}</div></section>
      <section class="two"><div class="main"><h2 class="sec">Kinh nghiệm</h2><div class="tl">${exp}</div></div>
      <aside><div class="box"><b class="t">Kỹ năng</b><div class="chips">${p.skills.map(s => `<span class="chip">${esc(s)}</span>`).join("")}</div></div>
      <div class="box"><b class="t">Học vấn &amp; chứng chỉ</b><ul>${edu}</ul><a class="more" href="${esc(P.certLink)}" target="_blank" rel="noopener">Xem bản chụp (cần mật khẩu) →</a></div>
      <div class="box"><b class="t">Giải thưởng &amp; ngoại ngữ</b><ul>${CV.awards.concat(CV.languages).map(a => `<li>${esc(a)}</li>`).join("")}</ul></div></aside></section>
      ${cta(p.ctaNote)}${foot()}</main></div>`;
  } else if (page === "service") {
    const S = CV.service;
    document.title = `${S.title} – ${P.name}`;
    document.body.classList.add("svc");
    const badges = (S.badges || []).map((t, i) => `<span class="fbadge fb${i}">${check}${esc(t)}</span>`).join("");
    const apps = S.apps || [];
    const tabs = apps.map((a, i) => `<button type="button" class="app-tab${i ? "" : " on"}" data-i="${i}"><b>${esc(a.name)}</b><span>${esc(a.tag)}</span><i class="bar"></i></button>`).join("");
    const panes = apps.map((a, i) => `<div class="app-pane${i ? "" : " on"}" data-i="${i}">
      <div class="shot"><div class="shot-top"><i></i><i></i><i></i><span>${esc(a.name)} · dữ liệu mẫu</span></div><img src="${root}${esc(a.img)}" alt="Ảnh chụp ${esc(a.name)} (dữ liệu mẫu)" loading="lazy"></div>
      <div class="ba"><div class="ba-b"><small>Trước</small><p>${esc(a.before)}</p></div><div class="ba-arrow" aria-hidden="true">→</div><div class="ba-a"><small>Sau khi dùng</small><p>${esc(a.after)}</p></div></div>
      <div class="app-pts">${a.points.map(x => `<span>${check}${esc(x)}</span>`).join("")}<em>${esc(a.status)}</em></div></div>`).join("");
    html = nav(false) + `<header class="hero cover svc-hero" style="--cover:url('${esc(new URL(root + (S.cover || CV.cover), document.baseURI).href)}')"><div class="wrap hero-in">
      <div class="hero-txt"><span class="eyebrow rv">Dịch vụ cho doanh nghiệp nhỏ</span><h1 class="rv">${esc(S.title)}</h1><p class="sub rv">${esc(S.sub)}</p><p class="lead rv">${esc(S.lead)}</p>
      <div class="acts rv"><a class="btn btn-pri pulse" href="${zalo}" target="_blank" rel="noopener">Liên hệ báo giá qua Zalo</a><a class="btn btn-out" href="#cong-cu">Xem công cụ tôi xây</a></div></div>
      <div class="svc-vis rv"><img src="${root}${esc(apps[0] ? apps[0].img : P.photo)}" alt="" class="svc-shot"><div class="svc-badges">${badges}</div></div>
    </div></header>
    <div class="wrap"><main>
      <section class="metrics rv">${(S.highlights || []).map(m => `<div class="metric"><b data-count="${esc(m.v)}">${esc(m.v)}</b><span>${esc(m.l)}</span></div>`).join("")}</section>
      <section><h2 class="sec rv">Nhận làm</h2><div class="cards">${S.jobs.map((v, i) => `<div class="card rv" style="--d:${i * 70}ms">${ico(v.icon)}<b>${esc(v.t)}</b><p>${esc(v.d)}</p></div>`).join("")}</div></section>
      <section id="cong-cu"><h2 class="sec rv">Công cụ quản lý tôi tự xây – doanh nghiệp được dùng kèm</h2>
        <div class="apps rv"><div class="app-tabs" role="tablist">${tabs}</div><div class="app-panes">${panes}</div></div>
        <p class="hint rv">Ảnh chụp dùng dữ liệu mẫu. Mỗi doanh nghiệp được điều chỉnh công cụ theo cách làm việc riêng.</p></section>
      <section><h2 class="sec rv">Hợp tác với tôi, doanh nghiệp nhận được</h2><div class="gains">${(S.gains || []).map((g, i) => `<div class="gain rv" style="--d:${i * 80}ms">${ico(g.icon)}<div><b>${esc(g.t)}</b><p>${esc(g.d)}</p></div></div>`).join("")}</div></section>
      <section><h2 class="sec rv">Quy trình</h2><div class="steps flow">${S.steps.map((s, i) => `<div class="step rv" style="--d:${i * 120}ms"><b>${esc(s.t)}</b><p>${esc(s.d)}</p></div>`).join("")}</div></section>
      <section class="two"><div class="main"><h2 class="sec rv">Vì sao chọn tôi</h2><div class="match rv">${S.why.map(w => `<div class="mrow" style="grid-template-columns:1fr"><span class="have">${check}<span>${esc(w)}</span></span></div>`).join("")}</div></div>
      <aside class="rv"><div class="box"><b class="t">Phí dịch vụ</b><p style="margin:0">Liên hệ báo giá. ${esc(S.priceNote)}</p></div><div class="note">${esc(S.scope)}</div></aside></section>
      <section class="cta rv"><div><b>Liên hệ báo giá</b><span>Cho biết ngành nghề, số hóa đơn và số nhân sự mỗi tháng.</span></div>
      <div class="acts" style="margin:0"><a class="btn btn-light pulse" href="${zalo}" target="_blank" rel="noopener">Nhắn Zalo ${phoneFmt(P.zalo)}</a><a class="btn btn-ghost" href="mailto:${esc(P.email)}?subject=Báo giá kế toán nội bộ">${esc(P.email)}</a></div></section>
      ${foot()}</main></div>`;
  }
  document.getElementById("app").innerHTML = html;
  /* Hiệu ứng: hiện dần khi cuộn, đếm số, đổi ứng dụng */
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rvs = document.querySelectorAll(".rv");
  if (reduce || !("IntersectionObserver" in window)) rvs.forEach(e => e.classList.add("in"));
  else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 }); rvs.forEach(e => io.observe(e)); }
  document.querySelectorAll("[data-count]").forEach(el => {
    const m = el.dataset.count.match(/^(\d+)(.*)$/); if (!m || reduce) return;
    const n = +m[1], suf = m[2]; let t0 = null; el.textContent = "0" + suf;
    const run = ts => { t0 = t0 || ts; const k = Math.min(1, (ts - t0) / 1200); el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(run); };
    const io2 = new IntersectionObserver(es => { if (es[0].isIntersecting) { requestAnimationFrame(run); io2.disconnect(); } }); io2.observe(el);
  });
  const tabsEl = document.querySelectorAll(".app-tab");
  if (tabsEl.length) {
    let cur = 0, timer = null;
    const show = i => { cur = i; document.querySelectorAll(".app-tab,.app-pane").forEach(x => x.classList.toggle("on", +x.dataset.i === i)); };
    const auto = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => show((cur + 1) % tabsEl.length), 7000); };
    tabsEl.forEach(t => t.addEventListener("click", () => { show(+t.dataset.i); auto(); }));
    const box = document.querySelector(".apps"); box.addEventListener("mouseenter", () => { clearInterval(timer); box.classList.add("hold"); }); box.addEventListener("mouseleave", () => { box.classList.remove("hold"); auto(); });
    auto();
  }
  document.querySelectorAll("[data-pdf]").forEach(b => b.addEventListener("click", () => {
    if (window.CVP) window.CVP.open(); else window.print();
  }));
})();
