/* Phần dùng chung cho cả 3 mẫu thiệp. Không cần sửa file này. */
(function () {
  const W = window.WEDDING;
  const FR = document.documentElement.lang === "fr";
  const merge = (t, o) => { for (const k in o) { const v = o[k]; if (v && typeof v === "object" && !Array.isArray(v) && t[k] && typeof t[k] === "object") merge(t[k], v); else t[k] = v; } return t; };
  if (FR && W.fr) merge(W, W.fr);
  const T = FR ? {
    weekdays: ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"],
    months: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
    cd: ["Jours", "Heures", "Minutes", "Secondes"],
    calTitle: (m, y) => `${["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"][m - 1]} ${y}`,
    calHeads: ["L", "M", "M", "J", "V", "S", "D"],
    route: "Itinéraire", photo: "Photo de mariage", close: "Fermer", prev: "Photo précédente", next: "Photo suivante",
    qrPending: "QR code<br>bientôt disponible", copyAcc: "Copier le numéro de compte", copied: "Copié ✓",
    mapTitle: "Plan d'accès", map: "Plan", gcal: "Mariage", docTitle: "Faire-part de mariage", guest: "Cher invité",
  } : {
    weekdays: ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"],
    months: null,
    cd: ["Ngày", "Giờ", "Phút", "Giây"],
    calTitle: (m, y) => `Tháng ${m} / ${y}`,
    calHeads: ["T2", "T3", "T4", "T5", "T6", "T7", "CN"],
    route: "Xem chỉ đường", photo: "Ảnh cưới", close: "Đóng", prev: "Ảnh trước", next: "Ảnh sau",
    qrPending: "Mã QR<br>đang cập nhật", copyAcc: "Sao chép số tài khoản", copied: "Đã sao chép ✓",
    mapTitle: "Bản đồ", map: "Bản đồ", gcal: "Đám cưới", docTitle: "Thiệp cưới", guest: "Quý khách",
  };
  /* ---------- Bản nhà trai / nhà gái: ?ben=gai ---------- */
  const params = new URLSearchParams(location.search);
  const ben = params.get("ben") === "gai" ? "gai" : "trai";
  Object.assign(W, W.sides[ben]);
  W.ben = ben;
  [W.first, W.second] = ben === "gai" ? [W.bride, W.groom] : [W.groom, W.bride];
  [W.groom, W.bride].forEach((p) => { p.parentsText = p.parents.join(" & "); p.parentsLines = p.parents.join("\n"); });
  document.body.classList.add("ben-" + ben);
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : ""), W);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const D = new Date(W.date);
  const WEEKDAYS = T.weekdays;

  /* ---------- Văn bản từ config ---------- */
  $$("[data-w]").forEach((el) => (el.textContent = get(el.dataset.w)));
  $$("[data-w-lines]").forEach((el) => (el.innerHTML = String(get(el.dataset.wLines)).split("\n").map(esc).join("<br>")));
  $$("[data-w-src]").forEach((el) => (el.src = get(el.dataset.wSrc)));
  $$("[data-w-bg]").forEach((el) => (el.style.backgroundImage = `url("${get(el.dataset.wBg)}")`));
  $$("[data-date]").forEach((el) => {
    const f = el.dataset.date;
    el.textContent =
      f === "day" ? pad(D.getDate()) :
      f === "month" ? pad(D.getMonth() + 1) :
      f === "monthname" ? (T.months ? T.months[D.getMonth()] : pad(D.getMonth() + 1)) :
      f === "year" ? D.getFullYear() :
      f === "weekday" ? WEEKDAYS[D.getDay()] :
      f === "time" ? `${pad(D.getHours())}${FR ? "h" : ":"}${pad(D.getMinutes())}` :
      f === "dots" ? `${pad(D.getDate())} . ${pad(D.getMonth() + 1)} . ${D.getFullYear()}` :
      `${pad(D.getDate())}/${pad(D.getMonth() + 1)}/${D.getFullYear()}`;
  });
  document.title = `${T.docTitle} ${W.first.shortName} & ${W.second.shortName}`;

  /* ---------- Tên khách mời từ link: ?to=Anh%20Nam ---------- */
  const guest = params.get("to");
  $$("[data-guest]").forEach((el) => (el.textContent = guest ? guest.trim() : el.dataset.guest || T.guest));

  /* ---------- Mở thiệp (phong bì) ---------- */
  const opener = $("#opener");
  if (opener) {
    document.body.classList.add("locked");
    $$("[data-open]").forEach((b) =>
      b.addEventListener("click", () => {
        document.body.classList.add("opened");
        document.body.classList.remove("locked");
        playMusic();
        setTimeout(() => opener.remove(), 3000);
      })
    );
  }

  /* ---------- Đếm ngược ---------- */
  const cd = $("#countdown");
  if (cd) {
    const tick = () => {
      let s = Math.max(0, Math.floor((D - new Date()) / 1000));
      const v = [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
      cd.innerHTML = T.cd
        .map((l, i) => `<div class="cd-box"><b>${i ? pad(v[i]) : v[i]}</b><span>${l}</span></div>`)
        .join("");
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- Lịch tháng có đánh dấu ngày cưới ---------- */
  const cal = $("#calendar");
  if (cal) {
    const y = D.getFullYear(), m = D.getMonth();
    const first = (new Date(y, m, 1).getDay() + 6) % 7; // bắt đầu từ Thứ Hai
    const days = new Date(y, m + 1, 0).getDate();
    let h = `<div class="cal-title">${T.calTitle(m + 1, y)}</div><div class="cal-grid">`;
    h += T.calHeads.map((d) => `<div class="cal-h">${d}</div>`).join("");
    for (let i = 0; i < first; i++) h += "<div></div>";
    for (let d = 1; d <= days; d++) h += `<div class="cal-d${d === D.getDate() ? " is-day" : ""}"><span>${d}</span></div>`;
    cal.innerHTML = h + "</div>";
  }

  /* ---------- Sự kiện ---------- */
  const ev = $("#events");
  if (ev) {
    ev.innerHTML = W.events
      .map(
        (e) => `<article class="event reveal">
          <div class="event-side">${esc(e.side)}</div>
          <h3 class="event-title">${esc(e.title)}</h3>
          <div class="event-time">${esc(e.time)}</div>
          <div class="event-place">${esc(e.place)}</div>
          <div class="event-addr">${esc(e.address)}</div>
          ${e.map ? `<a class="btn btn-sm" href="${esc(e.map)}" target="_blank" rel="noopener">${T.route}</a>` : ""}
        </article>`
      )
      .join("");
  }

  /* ---------- Album + xem ảnh lớn ---------- */
  const al = $("#album");
  if (al) {
    al.innerHTML = W.album.map((src, i) => `<button class="ph reveal" data-i="${i}"><img loading="lazy" src="${esc(src)}" alt="${T.photo} ${i + 1}"></button>`).join("");
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.innerHTML = `<button class="lb-x" aria-label="${T.close}">×</button><button class="lb-p" aria-label="${T.prev}">‹</button><img alt=""><button class="lb-n" aria-label="${T.next}">›</button>`;
    document.body.appendChild(lb);
    let cur = 0;
    const show = (i) => { cur = (i + W.album.length) % W.album.length; $("img", lb).src = W.album[cur]; lb.classList.add("on"); };
    al.addEventListener("click", (e) => { const b = e.target.closest(".ph"); if (b) show(+b.dataset.i); });
    $(".lb-x", lb).onclick = () => lb.classList.remove("on");
    $(".lb-p", lb).onclick = () => show(cur - 1);
    $(".lb-n", lb).onclick = () => show(cur + 1);
    lb.addEventListener("click", (e) => { if (e.target === lb) lb.classList.remove("on"); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("on")) return;
      if (e.key === "Escape") lb.classList.remove("on");
      if (e.key === "ArrowLeft") show(cur - 1);
      if (e.key === "ArrowRight") show(cur + 1);
    });
    let x0 = null;
    lb.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
    lb.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1)); x0 = null; });
  }

  /* ---------- Hộp mừng cưới (VietQR) ---------- */
  const gf = $("#gifts");
  if (gf && !W.gifts.some((g) => g.account)) gf.closest("section").hidden = true;
  else if (gf) {
    gf.innerHTML = W.gifts
      .map((g) => {
        const qr = g.account
          ? `<img class="qr" loading="lazy" alt="Mã QR ${esc(g.label)}" src="https://img.vietqr.io/image/${encodeURIComponent(g.bank)}-${encodeURIComponent(g.account)}-compact2.png?accountName=${encodeURIComponent(g.owner)}&addInfo=${encodeURIComponent("Mung cuoi")}">`
          : `<div class="qr qr-empty">${T.qrPending}</div>`;
        return `<div class="gift reveal">
          <h4>${esc(g.label)}</h4>${qr}
          <div class="gift-info"><b>${esc(g.bank)}</b> · ${esc(g.account || "—")}<br>${esc(g.owner)}</div>
          ${g.account ? `<button class="btn btn-sm" data-copy="${esc(g.account)}">${T.copyAcc}</button>` : ""}
        </div>`;
      })
      .join("");
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-copy]");
    if (!b) return;
    navigator.clipboard?.writeText(b.dataset.copy);
    const t = b.textContent; b.textContent = T.copied; setTimeout(() => (b.textContent = t), 1500);
  });

  /* ---------- Xác nhận tham dự ---------- */
  const rsvpUrl = W.rsvpForm || (W.first.phone ? `https://zalo.me/${W.first.phone}` : "");
  $$("[data-rsvp]").forEach((a) => {
    if (!rsvpUrl) {
      // chưa có Google Form / số điện thoại: ẩn nút, giữ lại bản đồ
      a.hidden = true;
      a.parentElement.querySelectorAll("p").forEach((x) => (x.hidden = true));
      const h = a.parentElement.querySelector("h2"); if (h) h.textContent = T.mapTitle;
      const l = a.parentElement.querySelector(".label"); if (l) l.textContent = "Location";
      return;
    }
    a.href = rsvpUrl;
    a.target = "_blank"; a.rel = "noopener";
  });
  $$("[data-call]").forEach((a) => (a.href = `tel:${get(a.dataset.call)}`));

  /* ---------- Thêm vào Google Calendar ---------- */
  $$("[data-gcal]").forEach((a) => {
    const f = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
    const end = new Date(D.getTime() + 3 * 3600e3);
    const main = W.events[W.events.length - 1] || {};
    a.href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`${T.gcal} ${W.first.shortName} & ${W.second.shortName}`)}&dates=${f(D)}/${f(end)}&location=${encodeURIComponent(main.address || "")}`;
    a.target = "_blank"; a.rel = "noopener";
  });

  /* ---------- Bản đồ ---------- */
  const mp = $("#map");
  if (mp && W.mapEmbedQuery) mp.innerHTML = `<iframe loading="lazy" title="${T.map}" src="https://maps.google.com/maps?q=${encodeURIComponent(W.mapEmbedQuery)}&z=15&output=embed"></iframe>`;

  /* ---------- Nhạc nền ---------- */
  let audio = null;
  const mb = $("#music-btn");
  if (W.music && mb) {
    audio = new Audio(W.music); audio.loop = true;
    mb.hidden = false;
    mb.onclick = () => (audio.paused ? playMusic() : (audio.pause(), mb.classList.remove("playing")));
  }
  function playMusic() { if (audio) audio.play().then(() => mb.classList.add("playing")).catch(() => {}); }
  if (audio && !opener) document.addEventListener("click", function once() { playMusic(); document.removeEventListener("click", once); });

  /* ---------- Tên luôn nằm trên 1 dòng (tự thu nhỏ chữ nếu dài) ---------- */
  const fitEls = $$(".names, .nm");
  const fit = () => fitEls.forEach((el) => {
    el.style.whiteSpace = "nowrap";
    el.style.fontSize = "";
    let size = parseFloat(getComputedStyle(el).fontSize);
    while (el.scrollWidth > el.clientWidth + 1 && size > 12) el.style.fontSize = (size -= 1) + "px";
  });
  fit();
  document.fonts?.ready.then(fit);
  addEventListener("resize", fit);
  document.addEventListener("click", (e) => e.target.closest("[data-open]") && setTimeout(fit, 50));

  /* ---------- Hiệu ứng hiện dần khi cuộn ---------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: 0.12 });
  $$(".reveal").forEach((el) => io.observe(el));
})();
