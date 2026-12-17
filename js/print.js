/* Xuất CV 1 trang A4 – chọn mẫu bố cục, màu, ảnh */
(function () {
  const B = document.body; if (B.dataset.page !== "pos") return;
  const root = B.dataset.root || "", P = CV.person;
  const p = CV.positions.find(x => x.slug === B.dataset.slug) || CV.positions[0];
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const phone = String(P.phone).replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3");
  const LAYOUTS = [
    { id: "thanh-lich", name: "Thanh lịch", note: "Ảnh tròn lớn, hai cột, tiêu đề có biểu tượng", tag: "Mới" },
    { id: "dai-tieu-de", name: "Dải tiêu đề", note: "Một cột, mỗi mục có dải màu nổi bật", tag: "Mới" },
    { id: "dong-thoi-gian", name: "Dòng thời gian", note: "Kinh nghiệm theo mốc năm, cột phải nền nhạt", tag: "Mới" },
    { id: "hien-dai", name: "Hiện đại", note: "Cột trái màu, ảnh lớn" },
    { id: "so-lieu", name: "Số liệu", note: "Dải số liệu nổi bật trên đầu" },
    { id: "hai-cot", name: "Hai cột cân", note: "Kinh nghiệm trái, năng lực phải" },
    { id: "co-dien", name: "Cổ điển", note: "Một cột, như CV giấy" },
    { id: "toi-gian", name: "Tối giản", note: "Đen trắng, dễ lọc tự động (ATS)" }
  ];
  const COLORS = { reu: "#3f6656", than: "#2d4a6e", nau: "#7d5236", den: "#222222" };
  const S = (() => { try { return JSON.parse(sessionStorage.getItem("cvp") || "{}"); } catch (e) { return {}; } })();
  let st = { layout: (S.layout && LAYOUTS.some(l => l.id === S.layout)) ? S.layout : "thanh-lich", color: S.color || CV.tone || "reu", photo: S.photo !== false };

  /* ---- biểu tượng ---- */
  const IC = {
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    bag: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
    cap: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    org: '<path d="M4 21V5l8-2v18M12 8h8v13M8 8v.01M8 12v.01M8 16v.01M16 12v.01M16 16v.01"/>'
  };
  const ic = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ""}</svg>`;
  const sec = (title, icon, body, cls = "") => `<div class="s-sec ${cls}"><h4><i class="s-ic">${ic(icon)}</i><span>${title}</span></h4>${body}</div>`;
  /* ---- các mảnh nội dung ---- */
  const contactList = () => `<ul class="s-cl"><li>${ic("phone")}${phone}</li><li>${ic("mail")}${esc(P.email)}</li><li>${ic("pin")}${esc(P.area)}</li><li>${ic("web")}cv.vandq.id.vn</li></ul>`;
  const contact = () => `<div class="s-contact"><span>${ic("phone")}${phone}</span><span>${ic("mail")}${esc(P.email)}</span><span>${ic("pin")}${esc(P.area)}</span><span>${ic("web")}cv.vandq.id.vn</span></div>`;
  const summary = () => `<p class="s-sum">${esc(p.lead)}</p>`;
  const metrics = () => `<div class="s-met">${p.metrics.map(m => `<div><b>${esc(m.v)}</b><span>${esc(m.l)}</span></div>`).join("")}</div>`;
  const strengths = () => sec("Điểm mạnh", "star", `<ul class="s-str">${p.values.map(v => `<li><b>${esc(v.t)}</b><span>${esc(v.d)}</span></li>`).join("")}</ul>`);
  const jobs = () => p.experience.map(e => `<div class="s-job"><div class="s-jh"><b class="s-role">${esc(e.role)}</b><span class="s-time">${esc(e.time)}</span></div><div class="s-org">${ic("org")}${esc(e.org)}</div><ul>${e.bullets.map(b => `<li>${esc(b)}</li>`).join("")}</ul></div>`).join("");
  const exp = () => sec("Kinh nghiệm làm việc", "bag", jobs());
  const timeline = () => sec("Kinh nghiệm làm việc", "bag", `<div class="s-tl">${p.experience.map(e => `<div class="s-tli"><div class="s-yr">${esc(e.time).replace(/\s*–\s*/, "<br>–<br>")}</div><div class="s-tlb"><b class="s-role">${esc(e.role)}</b><div class="s-org">${ic("org")}${esc(e.org)}</div><ul>${e.bullets.map(b => `<li>${esc(b)}</li>`).join("")}</ul></div></div>`).join("")}</div>`);
  const match = () => sec("Đáp ứng yêu cầu", "check", `<ul class="s-match">${p.match.map(m => `<li><b>${esc(m.need)}</b><span>${esc(m.have)}</span></li>`).join("")}</ul>`);
  const skills = (chips) => sec("Kỹ năng", "tool", chips ? `<div class="s-chips">${p.skills.map(s => `<span>${esc(s)}</span>`).join("")}</div>` : `<p class="s-inline">${p.skills.map(esc).join(" · ")}</p>`);
  const edu = () => sec("Học vấn &amp; chứng chỉ", "cap", `<ul class="s-edu">${CV.education.map(e => `<li><b>${esc(e.title)}</b><span>${esc(e.org)} · ${esc(e.time)}</span></li>`).join("")}</ul>`);
  const extra = () => sec("Giải thưởng &amp; ngoại ngữ", "award", `<ul class="s-edu s-aw">${CV.awards.concat(CV.languages).map(a => `<li>${esc(a)}</li>`).join("")}</ul>`);
  const about = () => sec("Giới thiệu", "user", summary());
  const photo = cls => st.photo ? `<img class="${cls}" src="${root}${esc(P.photo)}" alt="">` : "";
  const nameBlock = () => `<div class="s-name"><h1>${esc(P.name)}</h1><h2>${esc(p.title)}</h2></div>`;

  function sheetHTML() {
    const L = st.layout;
    if (L === "thanh-lich") return `<header class="s-hero"><div class="s-blob"></div>${photo("s-ph")}<div class="s-ht">${nameBlock()}${summary()}</div></header>
      <div class="s-cols"><div class="s-left">${sec("Liên hệ", "phone", contactList())}${skills(false)}${edu()}${extra()}</div><div class="s-right">${metrics()}${strengths()}${exp()}</div></div>`;
    if (L === "dai-tieu-de") return `<header class="s-top"><div>${nameBlock()}${contact()}</div>${photo("s-ph")}</header>${about()}${metrics()}${strengths()}${exp()}
      <div class="s-grid2">${skills(true)}${edu()}</div>${extra()}`;
    if (L === "dong-thoi-gian") return `<div class="s-strip"></div><div class="s-wrapt"><div class="s-mainc"><header class="s-top">${photo("s-ph")}${nameBlock()}</header>${summary()}${metrics()}${strengths()}${timeline()}</div>
      <aside class="s-aside">${sec("Liên hệ", "phone", contactList())}${skills(true)}${edu()}${extra()}</aside></div>`;
    if (L === "hien-dai") return `<aside class="s-side">${photo("s-ph")}${sec("Liên hệ", "phone", contactList())}${skills(true)}${edu()}${extra()}</aside>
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
    if (h > H) z = Math.max(0.6, (H / h) - 0.005);
    else if (h < H * 0.92) z = Math.min(1.12, (H / h) - 0.01);
    // Thu nhỏ dần đến khi vừa khít 1 trang (chữ xuống dòng thay đổi theo tỉ lệ)
    for (let i = 0; i < 12; i++) {
      fit.style.zoom = z;
      if (fit.scrollHeight * z <= H + 1 || z <= 0.6) break;
      z = Math.max(0.6, z - 0.02);
    }
    fit.style.minHeight = (H / z) + "px";
  }

  /* ---- hộp chọn mẫu ---- */
  const m = document.createElement("div"); m.className = "cvp-modal"; m.hidden = true;
  m.innerHTML = `<div class="cvp-box" role="dialog" aria-modal="true" aria-label="Xuất CV PDF">
    <div class="cvp-side">
      <div class="cvp-h"><b>Xuất CV 1 trang A4</b><button type="button" class="cvp-x" aria-label="Đóng">✕</button></div>
      <div class="cvp-lab">Mẫu bố cục</div><div class="cvp-lays">${LAYOUTS.map(l => `<button type="button" data-l="${l.id}"><b>${l.name}${l.tag ? ` <em class="cvp-new">${l.tag}</em>` : ""}</b><span>${l.note}</span></button>`).join("")}</div>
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
