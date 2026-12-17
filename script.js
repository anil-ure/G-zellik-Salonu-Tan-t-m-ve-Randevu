/* =========================================================
   Pudra Nail Atelier — etkileşimler
   WhatsApp numarasını değiştirmek için aşağıdaki WA_NUMBER'ı güncelleyin.
   ========================================================= */
const WA_NUMBER = "905393688954"; // Ülke kodu ile, başında + veya 0 olmadan
const SALON_NAME = "Pudra Nail Atelier";

/* Çalışma saatleri: randevu saat listesi bunlardan üretilir */
const OPEN_HOUR = 10;
const CLOSE_HOUR = 20;      // son randevu bir saat önce
const SLOT_MINUTES = 30;
const CLOSED_DAYS = [0];    // 0 = Pazar

document.addEventListener("DOMContentLoaded", () => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- Yıl ---------- */
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Demo bandı ---------- */
  const demoBar = $("#demoBar");
  $("#demoClose").addEventListener("click", () => {
    demoBar.classList.add("is-hidden");
    setTimeout(() => demoBar.remove(), 400);
  });

  /* ---------- Menü ---------- */
  const nav = $("#nav");
  const toggle = $("#navToggle");
  const links = $("#navLinks");
  const closeMenu = () => {
    links.classList.remove("is-open");
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  };
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
  });
  $$("a", links).forEach(a => a.addEventListener("click", closeMenu));

  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Aktif menü bağlantısı */
  const sections = $$("main section[id]");
  const navMap = new Map($$("a[href^='#']:not(.btn)", links).map(a => [a.getAttribute("href").slice(1), a]));
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navMap.forEach(a => a.classList.remove("is-active"));
        navMap.get(e.target.id)?.classList.add("is-active");
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => spy.observe(s));

  /* ---------- Scroll reveal ---------- */
  const revealer = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach(el => revealer.observe(el));

  /* ---------- Sayaçlar ---------- */
  const counters = $$("[data-count]");
  const countUp = el => {
    const target = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.decimal || "0", 10);
    const suffix = el.dataset.suffix || "";
    const dur = 1600;
    const start = performance.now();
    const tick = now => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = target * eased;
      el.textContent = val.toLocaleString("tr-TR", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  setTimeout(() => counters.forEach(countUp), 900);

  /* ---------- Hafif paralaks (hero görselleri) ---------- */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const heroMain = $(".hero__img--main img");
  if (heroMain && !reduceMotion) {
    window.addEventListener("scroll", () => {
      const y = Math.min(window.scrollY, 700);
      heroMain.style.transform = `translateY(${y * 0.08}px) scale(1.05)`;
    }, { passive: true });
  }

  /* ---------- Yorum slider ---------- */
  const track = $("#sliderTrack");
  const slides = $$(".quote", track);
  const dotsWrap = $("#sliderDots");
  let index = 0;
  let timer;
  slides.forEach((_, i) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", `${i + 1}. yorum`);
    b.addEventListener("click", () => { go(i); restart(); });
    dotsWrap.appendChild(b);
  });
  const dots = $$("button", dotsWrap);
  const go = i => {
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, j) => d.classList.toggle("is-active", j === index));
  };
  const restart = () => { clearInterval(timer); timer = setInterval(() => go(index + 1), 6000); };
  $("#prevBtn").addEventListener("click", () => { go(index - 1); restart(); });
  $("#nextBtn").addEventListener("click", () => { go(index + 1); restart(); });
  // dokunmatik kaydırma
  let startX = null;
  track.addEventListener("touchstart", e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener("touchend", e => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) { go(index + (dx < 0 ? 1 : -1)); restart(); }
    startX = null;
  });
  go(0); restart();

  /* ---------- SSS: tek seferde bir soru açık ---------- */
  const accItems = $$(".acc-item");
  accItems.forEach(item => item.addEventListener("toggle", () => {
    if (item.open) accItems.forEach(o => { if (o !== item) o.open = false; });
  }));

  /* ---------- Galeri lightbox ---------- */
  const lb = $("#lightbox");
  const lbImg = $("#lbImg");
  const lbCap = $("#lbCap");
  const gItems = $$(".g-item");
  let lbIndex = 0;
  const showLb = i => {
    lbIndex = (i + gItems.length) % gItems.length;
    const img = $("img", gItems[lbIndex]);
    lbImg.src = img.src.replace(/w=\d+/, "w=1600");
    lbImg.alt = img.alt;
    lbCap.textContent = $("figcaption", gItems[lbIndex])?.textContent || "";
  };
  const openLb = i => { showLb(i); lb.classList.add("is-open"); lb.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; };
  const closeLb = () => { lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; };
  gItems.forEach((g, i) => g.addEventListener("click", () => openLb(i)));
  $("#lbClose").addEventListener("click", closeLb);
  $("#lbPrev").addEventListener("click", e => { e.stopPropagation(); showLb(lbIndex - 1); });
  $("#lbNext").addEventListener("click", e => { e.stopPropagation(); showLb(lbIndex + 1); });
  lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", e => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") showLb(lbIndex - 1);
    if (e.key === "ArrowRight") showLb(lbIndex + 1);
  });

  /* ---------- Instagram (yakında) ---------- */
  const toast = $("#toast");
  let toastTimer;
  const showToast = msg => {
    toast.textContent = msg;
    toast.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-show"), 3200);
  };
  $$(".social.is-disabled").forEach(a => a.addEventListener("click", e => {
    e.preventDefault();
    showToast("Instagram hesabımız çok yakında burada olacak ✨");
  }));

  /* =========================================================
     RANDEVU FORMU → WhatsApp
     ========================================================= */
  const form = $("#bookingForm");
  const fName = $("#fName");
  const fService = $("#fService");
  const fDate = $("#fDate");
  const fTime = $("#fTime");
  const fMessage = $("#fMessage");
  const msgLabel = $("#msgLabel");
  const msgHint = $("#msgHint");
  const modeInputs = $$("input[name='msgMode']");

  /* Tarih sınırları: bugün → 60 gün sonrası */
  const toISO = d => {
    const z = n => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
  };
  const today = new Date();
  const maxDate = new Date(); maxDate.setDate(today.getDate() + 60);
  fDate.min = toISO(today);
  fDate.max = toISO(maxDate);

  /* Saat seçenekleri */
  const buildSlots = () => {
    const prev = fTime.value;
    fTime.innerHTML = '<option value="" disabled selected>Saat seçin</option>';
    const chosen = fDate.value ? new Date(fDate.value + "T00:00") : null;
    if (chosen && CLOSED_DAYS.includes(chosen.getDay())) {
      fTime.innerHTML = '<option value="" disabled selected>Pazar günü kapalıyız</option>';
      return;
    }
    const isToday = chosen && toISO(chosen) === toISO(new Date());
    const nowMin = new Date().getHours() * 60 + new Date().getMinutes();
    for (let m = OPEN_HOUR * 60; m <= (CLOSE_HOUR - 1) * 60; m += SLOT_MINUTES) {
      if (isToday && m <= nowMin + 30) continue;
      const label = `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
      const opt = new Option(label, label);
      if (label === prev) opt.selected = true;
      fTime.add(opt);
    }
    if (fTime.options.length === 1) {
      fTime.innerHTML = '<option value="" disabled selected>Bugün için uygun saat kalmadı</option>';
    }
  };
  buildSlots();

  const formatDate = iso => {
    if (!iso) return "";
    const d = new Date(iso + "T00:00");
    return d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", weekday: "long" });
  };

  /* Hizmete göre hazır mesaj */
  const serviceNote = service => {
    const s = (service || "").toLowerCase();
    if (s.includes("dolgu")) return "Mevcut protez tırnaklarım için dolgu/bakım yaptırmak istiyorum.";
    if (s.includes("protez")) return "Protez tırnak yaptırmak istiyorum, uzunluk ve şekil konusunda önerilerinizi de duymak isterim.";
    if (s.includes("kalıcı") || s.includes("french")) return "Kalıcı oje yaptırmak istiyorum.";
    if (s.includes("nail art")) return "Nail art tasarımı yaptırmak istiyorum, örnek görselleri buradan iletebilirim.";
    if (s.includes("manikür") || s.includes("pedikür")) return "Bakım randevusu almak istiyorum.";
    if (s.includes("kirpik") || s.includes("kaş")) return "Kirpik/kaş uygulaması için randevu almak istiyorum.";
    return "";
  };

  const presetMessage = () => {
    const name = fName.value.trim();
    const service = fService.value;
    const lines = [
      `Merhaba ${SALON_NAME},`,
      "",
      `${service ? `*${service}*` : "Bir hizmet"} için randevu almak istiyorum.`,
      serviceNote(service),
      "",
      `👤 Ad Soyad: ${name || "-"}`,
      `💅 Hizmet: ${service || "-"}`,
      `📅 Tarih: ${formatDate(fDate.value) || "-"}`,
      `⏰ Saat: ${fTime.value || "-"}`,
      "",
      "Uygunluk durumunu bildirirseniz sevinirim. Teşekkürler!"
    ];
    return lines.filter((l, i, arr) => !(l === "" && arr[i - 1] === "")).join("\n");
  };

  const customHeader = () => {
    const parts = [
      `👤 Ad Soyad: ${fName.value.trim() || "-"}`,
      `💅 Hizmet: ${fService.value || "-"}`,
      `📅 Tarih: ${formatDate(fDate.value) || "-"}`,
      `⏰ Saat: ${fTime.value || "-"}`
    ];
    return parts.join("\n");
  };

  let customText = "";
  const mode = () => $("input[name='msgMode']:checked").value;

  const refreshMessage = () => {
    if (mode() === "preset") {
      fMessage.value = presetMessage();
    }
  };

  const applyMode = () => {
    if (mode() === "preset") {
      customText = fMessage.readOnly ? customText : fMessage.value;
      fMessage.readOnly = true;
      fMessage.placeholder = "";
      msgLabel.textContent = "Gönderilecek mesaj (önizleme)";
      msgHint.textContent = "Mesaj, seçtiğiniz hizmet ve tarihe göre otomatik doldurulur.";
      refreshMessage();
    } else {
      fMessage.readOnly = false;
      fMessage.value = customText;
      fMessage.placeholder = "Mesajınızı buraya yazın… (Örn. Merhaba, cumartesi öğleden sonra için uygun saatiniz var mı?)";
      msgLabel.textContent = "Mesajınız";
      msgHint.textContent = "Ad, hizmet, tarih ve saat bilgileri mesajınızın altına otomatik eklenir.";
      fMessage.focus();
    }
    fMessage.closest(".field").classList.remove("has-error");
  };

  modeInputs.forEach(r => r.addEventListener("change", applyMode));
  [fName, fService, fTime].forEach(el => el.addEventListener("input", refreshMessage));
  fService.addEventListener("change", refreshMessage);
  fTime.addEventListener("change", refreshMessage);
  fDate.addEventListener("change", () => { buildSlots(); refreshMessage(); });
  applyMode();

  /* Doğrulama */
  const setError = (el, bad) => el.closest(".field").classList.toggle("has-error", bad);
  [fName, fService, fDate, fTime, fMessage].forEach(el => {
    el.addEventListener("input", () => setError(el, false));
    el.addEventListener("change", () => setError(el, false));
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const checks = [
      [fName, fName.value.trim().length < 2],
      [fService, !fService.value],
      [fDate, !fDate.value || fDate.value < fDate.min || fDate.value > fDate.max],
      [fTime, !fTime.value],
      [fMessage, mode() === "custom" && fMessage.value.trim().length < 2]
    ];
    let firstBad = null;
    checks.forEach(([el, bad]) => {
      // animasyonu yeniden tetikle
      el.closest(".field").classList.remove("has-error");
      if (bad) { void el.offsetWidth; setError(el, true); firstBad = firstBad || el; }
    });
    if (firstBad) {
      firstBad.focus({ preventScroll: true });
      firstBad.scrollIntoView({ behavior: "smooth", block: "center" });
      showToast("Lütfen eksik alanları doldurun.");
      return;
    }

    const text = mode() === "preset"
      ? presetMessage()
      : `${fMessage.value.trim()}\n\n— Randevu bilgileri —\n${customHeader()}`;

    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
    showToast("WhatsApp açılıyor…");
    window.open(url, "_blank", "noopener");
  });
});
