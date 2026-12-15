/* Xuất CV 1 trang A4 – chọn mẫu bố cục, màu, ảnh */
(function () {
  const B = document.body; if (B.dataset.page !== "pos") return;
  const root = B.dataset.root || "", P = CV.person;
  const p = CV.positions.find(x => x.slug === B.dataset.slug) || CV.positions[0];
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const phone = String(P.phone).replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3");
  const LAYOUTS = [
    { id: "hien-dai", name: "Hiện đại", note: "Cột trái màu, ảnh lớn" },
    { id: "co-dien", name: "Cổ điển", note: "Một cột, như CV giấy" },
    { id: "so-lieu", name: "Số liệu", note: "Dải số liệu nổi bật trên đầu" },
    { id: "hai-cot", name: "Hai cột cân", note: "Kinh nghiệm trái, năng lực phải" },
    { id: "toi-gian", name: "Tối giản", note: "Đen trắng, dễ lọc tự động (ATS)" }
  ];
  const COLORS = { reu: "#3f6656", than: "#2d4a6e", nau: "#7d5236", den: "#222222" };
  const S = (() => { try { return JSON.parse(sessionStorage.getItem("cvp") || "{}"); } catch (e) { return {}; } })();
  let st = { layout: S.layout || "hien-dai", color: S.color || CV.tone || "reu", photo: S.photo !== false };

  /* ---- các mảnh nội dung ---- */
  const contact = () => `<div class="s-contact"><span>${phone}</span><span>${esc(P.email)}</span><span>${esc(P.area)}</span><span>cv.vandq.id.vn</span></div>`;
  const summary = () => `<p class="s-sum">${esc(p.lead)}</p>`;
  const metrics = () => `<div class="s-met">${p.metrics.map(m => `<div><b>${esc(m.v)}</b><span>${esc(m.l)}</span></div>`).join("")}</div>`;
  const strengths = () => `<div class="s-sec"><h4>Điểm mạnh</h4><ul class="s-str">${p.values.map(v => `<li><b>${esc(v.t)}:</b> ${esc(v.d)}</li>`).join("")}</ul></div>`;
  const exp = () => `<div class="s-sec"><h4>Kinh nghiệm</h4>${p.experience.map(e => `<div class="s-job"><div class="s-jh"><b>${esc(e.role)}</b><span>${esc(e.time)}</span></div><div class="s-org">${esc(e.org)}</div><ul>${e.bullets.map(b => `<li>${esc(b)}</li>`).join("")}</ul></div>`).join("")}</div>`;
  const match = () => `<div class="s-sec"><h4>Đáp ứng yêu cầu</h4><ul class="s-match">${p.match.map(m => `<li><b>${esc(m.need)}</b><span>${esc(m.have)}</span></li>`).join("")}</ul></div>`;
  const skills = (chips) => `<div class="s-sec"><h4>Kỹ năng</h4>${chips ? `<div class="s-chips">${p.skills.map(s => `<span>${esc(s)}</span>`).join("")}</div>` : `<p class="s-inline">${p.skills.map(esc).join(" · ")}</p>`}</div>`;
  const edu = () => `<div class="s-sec"><h4>Học vấn &amp; chứng chỉ</h4><ul class="s-edu">${CV.education.map(e => `<li><b>${esc(e.title)}</b><span>${esc(e.org)} · ${esc(e.time)}</span></li>`).join("")}</ul></div>`;
  const extra = () => `<div class="s-sec"><h4>Giải thưởng &amp; ngoại ngữ</h4><ul class="s-edu">${CV.awards.concat(CV.languages).map(a => `<li>${esc(a)}</li>`).join("")}</ul></div>`;
  const photo = cls => st.photo ? `<img class="${cls}" src="${root}${esc(P.photo)}" alt="">` : "";
  const nameBlock = () => `<div class="s-name"><h1>${esc(P.name)}</h1><h2>${esc(p.title)}</h2></div>`;

  function sheetHTML() {
    const L = st.layout;
    if (L === "hien-dai") return `<aside class="s-side">${photo("s-ph")}<div class="s-sec"><h4>Liên hệ</h4>${contact()}</div>${skills(true)}${edu()}${extra()}</aside>
      <div class="s-main">${nameBlock()}${summary()}${metrics()}${strengths()}${exp()}</div>`;
    if (L === "co-dien") return `<header class="s-top">${nameBlock()}${photo("s-ph")}</header>${contact()}${summary()}${strengths()}${exp()}
      <div class="s-grid2">${skills(false)}${edu()}</div>${extra()}`;
    if (L === "so-lieu") return `<header class="s-band"><div class="s-bandl">${photo("s-ph")}${nameBlock()}</div>${contact()}${metrics()}</header>
      <div class="s-body"><div class="s-col">${summary()}${exp()}</div><div class="s-col">${match()}${skills(true)}${edu()}${extra()}</div></div>`;
    if (L === "hai-cot") return `<header class="s-top">${photo("s-ph")}${nameBlock()}</header>${contact()}${summary()}${metrics()}
      <div class="s-body"><div class="s-col">${exp()}</div><div class="s-col">${strengths()}${skills(true)}${edu()}${extra()}</div></div>`;
    return `${nameBlock()}${contact()}${summary()}${strengths()}${exp()}${skills(false)}${edu()}${extra()}`;
  }

  /* ---- khung in ---- */
  const host = document.createElement("div"); host.id = "cvp-print"; document.body.appendChild(host);
  function render(target) {
    target.innerHTML = `<div class="sheet L-${st.layout} ${st.photo ? "" : "nophoto"}" style="--c:${COLORS[st.color] || COLORS.reu}"><div class="fit">${sheetHTML()}</div></div>`;
    const sh = target.querySelector(".sheet"), fit = target.querySelector(".fit");
    fit.style.zoom = 1; fit.style.minHeight = "0";
    const H = sh.clientHeight, h = fit.scrollHeight;
    let z = 1;
    if (h > H) z = Math.max(0.62, (H / h) - 0.005);
    else if (h < H * 0.92) z = Math.min(1.12, (H / h) - 0.01);
    fit.style.zoom = z; fit.style.minHeight = (H / z) + "px";
  }

  /* ---- hộp chọn mẫu ---- */
  const m = document.createElement("div"); m.className = "cvp-modal"; m.hidden = true;
  m.innerHTML = `<div class="cvp-box" role="dialog" aria-modal="true" aria-label="Xuất CV PDF">
    <div class="cvp-side">
      <div class="cvp-h"><b>Xuất CV 1 trang A4</b><button type="button" class="cvp-x" aria-label="Đóng">✕</button></div>
      <div class="cvp-lab">Mẫu bố cục</div><div class="cvp-lays">${LAYOUTS.map(l => `<button type="button" data-l="${l.id}"><b>${l.name}</b><span>${l.note}</span></button>`).join("")}</div>
      <div class="cvp-lab">Màu chủ đạo</div><div class="cvp-cols">${Object.keys(COLORS).map(k => `<button type="button" data-c="${k}" style="background:${COLORS[k]}" aria-label="Màu ${k}"></button>`).join("")}</div>
      <label class="cvp-chk"><input type="checkbox" id="cvp-ph"> Kèm ảnh chân dung</label>
      <button type="button" class="btn btn-pri cvp-go">In / Lưu PDF</button>
      <p class="cvp-tip">Trong hộp thoại in: chọn <b>Lưu dưới dạng PDF</b>, khổ <b>A4</b>, lề <b>Không</b>, bật <b>Đồ họa nền</b>.</p>
    </div>
    <div class="cvp-prev"><div class="cvp-scale"></div></div></div>`;
  document.body.appendChild(m);
  const prev = m.querySelector(".cvp-scale");
  function refresh() {
    try { sessionStorage.setItem("cvp", JSON.stringify(st)); } catch (e) {}
    m.querySelectorAll("[data-l]").forEach(b => b.classList.toggle("on", b.dataset.l === st.layout));
    m.querySelectorAll("[data-c]").forEach(b => b.classList.toggle("on", b.dataset.c === st.color));
    m.querySelector("#cvp-ph").checked = st.photo;
    render(prev); render(host);
    const box = m.querySelector(".cvp-prev"), k = Math.min((box.clientWidth - 32) / 794, (box.clientHeight - 32) / 1123);
    prev.style.transform = `scale(${Math.max(0.3, k)})`;
  }
  m.addEventListener("click", e => {
    const l = e.target.closest("[data-l]"), c = e.target.closest("[data-c]");
    if (l) { st.layout = l.dataset.l; refresh(); }
    if (c) { st.color = c.dataset.c; refresh(); }
    if (e.target.closest(".cvp-x") || e.target === m) m.hidden = true;
    if (e.target.closest(".cvp-go")) { render(host); setTimeout(() => window.print(), 50); }
  });
  m.querySelector("#cvp-ph").addEventListener("change", e => { st.photo = e.target.checked; refresh(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") m.hidden = true; });
  window.addEventListener("beforeprint", () => render(host));
  window.CVP = { open() { m.hidden = false; refresh(); }, state: st, render: () => render(host) };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => render(host)); else render(host);
})();
