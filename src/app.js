const STORAGE_KEY = (window.ORADO_CONFIG && window.ORADO_CONFIG.STORAGE_KEY) || "orado_2026_lms_state_v1";

const MODULES = [
  {
    id: "m1",
    title: "1. Karakteristik Double-Six & Meja Kompetisi",
    desc: "28 batu, ukuran standar, permukaan matte, jarak meja minimal 2 meter, dan kelengkapan KTA/lisensi.",
    slides: [
      { kicker: "VisualDeck • Slide 1/3", heading: "Komposisi Tim & Lisensi Resmi", bullets: ["Pertandingan resmi dimainkan secara tim: 2 pemain utama dan 1 pemain cadangan.", "Pasangan duduk saling berhadapan (berseberangan) dan mengenakan seragam tim.", "Wajib menunjukkan lisensi/KTA ORADO serta surat rekomendasi berjenjang bila diminta."] },
      { kicker: "VisualDeck • Slide 2/3", heading: "Spesifikasi Batu Double-Six", bullets: ["Total 28 batu (0-0 s.d. 6-6) berbahan batu atau resin berkualitas.", "Dimensi: panjang 25–40 mm, lebar 15–25 mm, tebal 10–20 mm.", "Titik jelas, warna kontras dengan latar, tanpa goresan, cacat, atau tanda khusus."] },
      { kicker: "VisualDeck • Slide 3/3", heading: "Standar Meja & Tata Ruang Arena", bullets: ["Ukuran meja 70×70 cm hingga 100×100 cm, tinggi 70–80 cm, kokoh, dan bebas getar.", "Permukaan matte (tidak memantulkan cahaya) dengan penanda merah dan biru.", "Jarak antar meja minimal 2 meter agar alur wasit dan pemain tertib."] }
    ]
  },
  {
    id: "m2",
    title: "2. Shuffle, Giliran & Batas Waktu 30 Detik",
    desc: "Urutan pemain pertama per ronde (Balak 0, 1, 2...), orientasi batu ke partner, dan aturan Pass.",
    slides: [
      { kicker: "VisualDeck • Slide 1/2", heading: "Shuffle, Pembagian & Pemain Pertama", bullets: ["Shuffle bergiliran berlawanan arah jarum jam; tiap pemain mendapat 7 batu.", "5 Balak boleh diulang jika belum lanjut; 7 Balak atau 1 seri lengkap langsung menang set.", "Pemain pertama: Ronde 1 Balak 0, Ronde 2 Balak 1, lalu berurutan sampai Balak 6 (reset tiap set)."] },
      { kicker: "VisualDeck • Slide 2/2", heading: "Prosedur Turun Batu, 30 Detik & Pass", bullets: ["Batu pertama vertikal menghadap partner; giliran berlawanan arah jarum jam.", "Batas berpikir maksimal 30 detik per giliran (lewat = +11 poin untuk lawan).", "Pass wajib diumumkan; salah Pass (masih punya batu cocok): ≥4 batu = +50 poin lawan, ≤3 batu = kalah set."] }
    ]
  },
  {
    id: "m3",
    title: "3. Perhitungan Skor, Beradu, Bonus & Apollo",
    desc: "Target 101 poin, bonus dua ujung/balak, evaluasi batu macet (Beradu), serta lembar poin.",
    slides: [
      { kicker: "VisualDeck • Slide 1/2", heading: "Target 101 Poin & Bonus Akhir Ronde", bullets: ["Target 1 Set adalah ≥101 poin (Best of Three; Final Best of Five), disahkan di lembar poin.", "Normal: pemenang mendapat total sisa titik lawan. Dua ujung cocok: 2× sisa titik.", "Balak di dua ujung: sisa titik lawan + 50 poin bonus."] },
      { kicker: "VisualDeck • Slide 2/2", heading: "Beradu (Batu Macet) & Apollo", bullets: ["Penutup < lawan: total sisa titik semua pemain. Seri: sisa titik penutup. Lawan menang: 2× total sisa titik.", "Apollo: mencapai ≥101 poin saat lawan masih 0 poin dinyatakan menang 2 set sekaligus."] }
    ]
  },
  {
    id: "m4",
    title: "4. Klasifikasi Pelanggaran & Sanksi",
    desc: "Pelanggaran ringan vs berat, akumulasi penalti +11, salah Pass (+50 atau kalah set), dan alur review.",
    slides: [
      { kicker: "VisualDeck • Slide 1/2", heading: "Ringan, Berat & Penalti Khusus", bullets: ["Ringan: menyentuh batu tanpa alasan, suara mengganggu, bertanya di luar aturan (2×/set = 1× berat).", "Berat: bicara saat ronde, main di luar giliran, mengintip, sinyal/kode, HP/elektronik (3× = kalah 1 set).", "Salah turun batu, turun sebelum giliran, atau telat 30 detik = +11 poin untuk lawan."] },
      { kicker: "VisualDeck • Slide 2/2", heading: "Review Keputusan & Arbitrase", bullets: ["Permintaan review keputusan PP diajukan maksimal 10 menit setelah pertandingan selesai.", "Diajukan oleh kapten, pelatih, atau manajer; sengketa akhir diputus Komite Arbitrase."] }
    ]
  },
  {
    id: "m5",
    title: "5. Etika Meja, Larangan & Harmonisasi Double vs Single",
    desc: "Zero tolerance, larangan komunikasi/perangkat elektronik, serta perbedaan mode Double resmi dan Single latihan.",
    slides: [
      { kicker: "VisualDeck • Slide 1/2", heading: "Zero Tolerance & Larangan Venue", bullets: ["Zero tolerance untuk kecurangan, pengaturan/pengubahan skor, intimidasi, atau memaki.", "Dilarang merokok, alkohol, pernyataan politik, dan penggunaan perangkat elektronik ilegal."] },
      { kicker: "VisualDeck • Slide 2/2", heading: "Double (Resmi) vs Single (Latihan Internal)", bullets: ["Double (Tim Merah & Tim Biru) adalah format resmi ORADO 2026.", "Single (Biru A, Biru B, Merah A, Merah B) di LMS ini adalah mode latihan/simulasi internal."] }
    ]
  }
];

const QUIZ = [
  { q: "1. Berapa total batu pada set Double-Six dalam ORADO 2026?", opts: ["21 batu", "28 batu", "36 batu"], ans: 1 },
  { q: "2. Berapa batas waktu maksimal pemain untuk berpikir dan menurunkan batu per giliran?", opts: ["15 detik", "30 detik", "60 detik"], ans: 1 },
  { q: "3. Berapa target poin untuk memenangkan 1 Set?", opts: ["75 poin", "101 poin", "150 poin"], ans: 1 },
  { q: "4. Apa status mode Single (Biru A, Biru B, Merah A, Merah B) di LMS ini?", opts: ["Aturan resmi kejuaraan nasional", "Mode latihan / simulasi internal", "Pengganti mutlak aturan tim"], ans: 1 },
  { q: "5. Berapa penalti poin standar untuk pelanggaran berat/salah turun batu?", opts: ["5 poin", "11 poin", "25 poin"], ans: 2 },
  { q: "6. Berapa jarak minimal antar meja kompetisi yang dianjurkan dalam standar arena?", opts: ["1 meter", "2 meter", "3,5 meter"], ans: 1 },
  { q: "7. Berapa jumlah batu yang dibagikan kepada masing-masing pemain saat awal ronde?", opts: ["5 batu", "7 batu", "9 batu"], ans: 1 },
  { q: "8. Apa sanksi salah Pass apabila pemain masih memiliki batu cocok dan sisa batunya ≥4 batu?", opts: ["+50 poin untuk lawan", "Pengurangan 11 poin sendiri", "Diskualifikasi turnamen"], ans: 0 },
  { q: "9. Berapa bonus tambahan pada penyelesaian ronde apabila terdapat Balak di kedua ujung?", opts: ["+25 poin", "+50 poin", "+101 poin"], ans: 1 },
  { q: "10. Berapa batas waktu maksimal pengajuan permintaan review keputusan PP setelah pertandingan selesai?", opts: ["5 menit", "10 menit", "30 menit"], ans: 1 }
];

const defaultState = {
  completedModules: [],
  startedModules: [],
  deckCompleted: [],
  activeDeckSlide: {},
  openModules: [],
  quizScore: null,
  playerName: "",
  playerRegion: "",
  calcMode: "double",
  remInputs: { dblRedRem: 18, dblBlueRem: 0, sBlueA: 6, sBlueB: 9, sRedA: 0, sRedB: 12 },
  setScores: { merah: 0, biru: 0 },
  singleScores: { "Biru A": 0, "Biru B": 0, "Merah A": 0, "Merah B": 0 },
  matchFormat: "bo3",
  currentSet: 1,
  completedSets: [],
  rounds: []
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...structuredClone(defaultState), ...JSON.parse(raw) } : structuredClone(defaultState);
  } catch {
    return structuredClone(defaultState);
  }
}

let state = loadState();
let currentQuizIndex = 0;
const quizAnswers = {};
let certificatePreviewOpen = false;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function resetRemainingInputsToZero() {
  const zeroRem = { dblRedRem: 0, dblBlueRem: 0, sBlueA: 0, sBlueB: 0, sRedA: 0, sRedB: 0 };
  state.remInputs = { ...zeroRem };
  Object.entries(zeroRem).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.value = val;
  });
}

document.querySelectorAll(".nav button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav button").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tabs-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
  });
});

function hasPlayerIdentity() {
  return (state.playerName || "").trim().length > 0 && (state.playerRegion || "").trim().length > 0;
}

function renderOnboarding() {
  const nameEl = document.getElementById("onboardingNameInput");
  const regionEl = document.getElementById("onboardingRegionInput");
  const badgeEl = document.getElementById("onboardingBadge");
  const summaryEl = document.getElementById("onboardingSummaryText");
  if (!nameEl || !regionEl) return;
  if (document.activeElement !== nameEl) nameEl.value = state.playerName || "";
  if (document.activeElement !== regionEl) regionEl.value = state.playerRegion || "";

  if (hasPlayerIdentity()) {
    badgeEl.className = "pill pill-ok";
    badgeEl.textContent = "Identitas Lengkap ✓";
    summaryEl.textContent = `Peserta aktif: ${state.playerName.trim()} — ${state.playerRegion.trim()} (terintegrasi ke sertifikat).`;
  } else {
    badgeEl.className = "pill pill-gold";
    badgeEl.textContent = "Belum Lengkap";
    summaryEl.textContent = "Silakan isi Nama Lengkap dan Asal Daerah terlebih dahulu sebelum memulai modul.";
  }
}

function renderModules() {
  const wrap = document.getElementById("moduleList");
  wrap.innerHTML = "";
  const hasId = hasPlayerIdentity();
  const m1Done = (state.deckCompleted || []).includes("m1");

  MODULES.forEach((m, idx) => {
    const isLocked = !hasId || (idx > 0 && !m1Done);
    const isStarted = (state.startedModules || []).includes(m.id);
    const isOpen = !isLocked && (state.openModules || []).includes(m.id);
    const done = state.completedModules.includes(m.id);
    const totalSlides = m.slides.length;
    const curSlide = Math.min(Math.max(Number((state.activeDeckSlide || {})[m.id] || 0), 0), totalSlides - 1);
    const deckDone = (state.deckCompleted || []).includes(m.id);
    const slide = m.slides[curSlide];

    const div = document.createElement("div");
    div.className = `module-item ${done ? "done" : ""} ${isLocked ? "locked" : ""}`;
    div.innerHTML = `
      <div style="flex:1; min-width:0;">
        <div class="pill-row" style="margin-bottom:6px;">
          <span class="pill ${isLocked ? "pill-red" : "pill-navy"}">${!hasId ? "Terkunci • Isi Nama & Asal Daerah" : (idx > 0 && !m1Done ? "Terkunci • Selesaikan Slide Modul 1" : `VisualDeck ${totalSlides} Slide`)}</span>
          ${deckDone ? '<span class="pill pill-ok">Slide Selesai ✓</span>' : ""}
          ${done ? '<span class="pill pill-gold">Modul Selesai ✓</span>' : ""}
        </div>
        <h4>${m.title}</h4>
        <p>${m.desc}</p>
        ${isLocked ? `<div class="lock-note">${!hasId ? "Lengkapi Nama Lengkap dan Asal Daerah terlebih dahulu." : "Selesaikan slide Modul 1 terlebih dahulu."}</div>` : ""}
        ${isOpen ? `
          <div class="deck-shell">
            <div class="deck-top">
              <span class="deck-kicker">${slide.kicker}</span>
              <div class="deck-dots">
                ${m.slides.map((_, si) => `<button class="deck-dot ${si === curSlide ? "active" : ""}" data-slide="${si}" type="button"></button>`).join("")}
              </div>
            </div>
            <div class="deck-slide">
              <h5>${slide.heading}</h5>
              <ul>${slide.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
            </div>
            <div class="deck-footer">
              <div style="display:flex; gap:8px;">
                <button class="btn btn-outline btn-prev" type="button" ${curSlide === 0 ? "disabled" : ""}>← Sebelumnya</button>
                <button class="btn btn-gold btn-next" type="button">${curSlide < totalSlides - 1 ? "Slide Berikutnya →" : "Selesaikan Slide ✓"}</button>
              </div>
              <span style="font-size:12px;">Slide ${curSlide + 1} dari ${totalSlides}</span>
            </div>
          </div>
        ` : ""}
      </div>
      <div class="module-actions">
        <button class="btn ${isLocked ? "btn-outline" : "btn-gold"} btn-start" type="button" ${isLocked ? "disabled" : ""}>
          ${isLocked ? "Terkunci" : (isOpen ? "Tutup" : (isStarted ? "Lanjutkan" : "Mulai"))}
        </button>
        <button class="btn ${done ? "btn-outline" : "btn-primary"} btn-toggle-done" type="button" ${isLocked ? "disabled" : ""}>
          ${done ? "Selesai ✓" : "Tandai Selesai"}
        </button>
      </div>
    `;

    div.querySelector(".btn-start").addEventListener("click", () => {
      if (isLocked) return;
      const started = new Set(state.startedModules || []);
      started.add(m.id);
      state.startedModules = Array.from(started);
      const openSet = new Set(state.openModules || []);
      if (openSet.has(m.id)) openSet.delete(m.id);
      else openSet.add(m.id);
      state.openModules = Array.from(openSet);
      saveState();
      renderModules();
    });

    div.querySelectorAll(".deck-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        const target = Number(dot.dataset.slide);
        state.activeDeckSlide = { ...(state.activeDeckSlide || {}), [m.id]: target };
        if (target === totalSlides - 1) {
          const dc = new Set(state.deckCompleted || []);
          dc.add(m.id);
          state.deckCompleted = Array.from(dc);
        }
        saveState();
        renderAll();
      });
    });

    div.querySelector(".btn-prev")?.addEventListener("click", () => {
      state.activeDeckSlide = { ...(state.activeDeckSlide || {}), [m.id]: Math.max(0, curSlide - 1) };
      saveState();
      renderModules();
    });

    div.querySelector(".btn-next")?.addEventListener("click", () => {
      if (curSlide < totalSlides - 1) {
        const nextIdx = curSlide + 1;
        state.activeDeckSlide = { ...(state.activeDeckSlide || {}), [m.id]: nextIdx };
        if (nextIdx === totalSlides - 1) {
          const dc = new Set(state.deckCompleted || []);
          dc.add(m.id);
          state.deckCompleted = Array.from(dc);
        }
      } else {
        const dc = new Set(state.deckCompleted || []);
        dc.add(m.id);
        state.deckCompleted = Array.from(dc);
        if (!state.completedModules.includes(m.id)) state.completedModules.push(m.id);
        const openSet = new Set(state.openModules || []);
        openSet.delete(m.id);
        const nextMod = MODULES[idx + 1];
        if (nextMod) {
          const started = new Set(state.startedModules || []);
          started.add(nextMod.id);
          state.startedModules = Array.from(started);
          openSet.add(nextMod.id);
        }
        state.openModules = Array.from(openSet);
      }
      saveState();
      renderAll();
    });

    div.querySelector(".btn-toggle-done").addEventListener("click", () => {
      if (isLocked) return;
      if (done) state.completedModules = state.completedModules.filter((x) => x !== m.id);
      else {
        const dc = new Set(state.deckCompleted || []);
        dc.add(m.id);
        state.deckCompleted = Array.from(dc);
        if (!state.completedModules.includes(m.id)) state.completedModules.push(m.id);
      }
      saveState();
      renderAll();
    });

    wrap.appendChild(div);
  });
}

function updateCalcModeUI() {
  const isSingle = state.calcMode === "single";
  document.getElementById("btnModeDouble").classList.toggle("active", !isSingle);
  document.getElementById("btnModeSingle").classList.toggle("active", isSingle);
  document.getElementById("doubleInputs").style.display = isSingle ? "none" : "grid";
  document.getElementById("singleInputs").style.display = isSingle ? "block" : "none";
  document.getElementById("winnerSideWrap").style.display = isSingle ? "none" : "block";
  const badge = document.getElementById("modeBadge");
  const caption = document.getElementById("modeCaption");
  if (isSingle) {
    badge.className = "pill pill-red";
    badge.textContent = "MODE SINGLE • LATIHAN / SIMULASI INTERNAL";
    caption.textContent = "Catatan: Aturan resmi ORADO 2026 berfokus pada tim/ganda; mode Single ini khusus latihan.";
  } else {
    badge.className = "pill pill-navy";
    badge.textContent = "MODE DOUBLE • RESMI ORADO 2026";
    caption.textContent = "Mengacu pada format tim resmi ORADO 2026 (Tim Merah vs Tim Biru).";
  }
}

function computeRound() {
  const scenario = document.getElementById("scenarioType").value;
  const winner = document.getElementById("winnerSide").value;
  const apolloMode = document.getElementById("apolloCheck").value;

  const bA = Math.max(0, Number(document.getElementById("sBlueA").value || 0));
  const bB = Math.max(0, Number(document.getElementById("sBlueB").value || 0));
  const rA = Math.max(0, Number(document.getElementById("sRedA").value || 0));
  const rB = Math.max(0, Number(document.getElementById("sRedB").value || 0));
  const closer = document.getElementById("closerPlayerInput").value || document.getElementById("singleCloser").value || "Merah A";

  let baseRem = 0;
  let detail = "";
  if (state.calcMode === "double") {
    const redRem = Math.max(0, Number(document.getElementById("dblRedRem").value || 0));
    const blueRem = Math.max(0, Number(document.getElementById("dblBlueRem").value || 0));
    baseRem = winner === "merah" ? blueRem : redRem;
    detail = `Double (Merah: ${redRem}, Biru: ${blueRem})`;
  } else {
    baseRem = winner === "merah" ? (bA + bB) : (rA + rB);
    detail = `Single — Penutup: ${closer}`;
  }

  let pts = baseRem;
  let effectiveWinner = winner;
  let ruleNote = "Sisa titik lawan";

  if (scenario === "double_end") { pts = baseRem * 2; ruleNote = "Bonus 2× dua ujung cocok"; }
  else if (scenario === "double_balak") { pts = baseRem + 50; ruleNote = "Balak dua ujung (+50)"; }
  else if (scenario === "beradu") {
    const closerSide = closer.startsWith("Merah") ? "merah" : "biru";
    const oppSide = closerSide === "merah" ? "biru" : "merah";
    const mapVal = { "Merah A": rA, "Merah B": rB, "Biru A": bA, "Biru B": bB };
    const oppVals = closerSide === "merah" ? [bA, bB] : [rA, rB];
    const closerVal = mapVal[closer] ?? 0;
    const totalAll = bA + bB + rA + rB;
    if (closerVal < Math.min(oppVals[0], oppVals[1])) { effectiveWinner = closerSide; pts = totalAll; ruleNote = "Beradu menang (+total)"; }
    else if (closerVal > Math.max(oppVals[0], oppVals[1])) { effectiveWinner = oppSide; pts = totalAll * 2; ruleNote = "Beradu kalah (2× total)"; }
    else { effectiveWinner = oppSide; pts = closerSide === "merah" ? (rA + rB) : (bA + bB); ruleNote = "Beradu seri"; }
  } else if (scenario === "penalty_11") { pts = 11; ruleNote = "Penalti +11"; }
  else if (scenario === "penalty_50") { pts = 50; ruleNote = "Salah Pass ≥4 (+50)"; }
  else if (scenario === "penalty_pass_set") {
    const cur = winner === "merah" ? state.setScores.merah : state.setScores.biru;
    pts = Math.max(101 - cur, 0);
    ruleNote = "Salah Pass ≤3 (101)";
  }

  const nextMerah = state.setScores.merah + (effectiveWinner === "merah" ? pts : 0);
  const nextBiru = state.setScores.biru + (effectiveWinner === "biru" ? pts : 0);
  let status = "Berjalan";
  if (apolloMode === "auto" && ((nextMerah >= 101 && nextBiru === 0) || (nextBiru >= 101 && nextMerah === 0))) {
    status = "APOLLO";
  } else if (nextMerah >= 101 || nextBiru >= 101) {
    status = "Set Selesai";
  }

  const singlePlayers = ["Biru A", "Biru B", "Merah A", "Merah B"];
  const singleRemMap = { "Biru A": bA, "Biru B": bB, "Merah A": rA, "Merah B": rB };
  const singleCurrent = { "Biru A": 0, "Biru B": 0, "Merah A": 0, "Merah B": 0, ...(state.singleScores || {}) };
  const singleDeltaMap = { "Biru A": 0, "Biru B": 0, "Merah A": 0, "Merah B": 0 };
  singleDeltaMap[closer] = pts;
  const singleNext = {};
  singlePlayers.forEach((p) => { singleNext[p] = (singleCurrent[p] || 0) + (singleDeltaMap[p] || 0); });

  return {
    winner: effectiveWinner, pts, nextMerah, nextBiru, status, detail, scenario, ruleNote,
    singlePlayers, singleRemMap, singleNext, singleDeltaMap, singlePts: pts, singleWinnerPlayer: closer
  };
}

function renderCalculator() {
  updateCalcModeUI();
  const res = computeRound();
  const isSingle = state.calcMode === "single";

  const beraduWrap = document.getElementById("beraduTilesTableWrap");
  const beraduBody = document.getElementById("beraduTilesTableBody");
  if (res.scenario === "beradu") {
    beraduWrap.style.display = "block";
    const players = ["Merah A", "Merah B", "Biru A", "Biru B"];
    const mapId = { "Merah A": "sRedA", "Merah B": "sRedB", "Biru A": "sBlueA", "Biru B": "sBlueB" };
    const closerNow = document.getElementById("closerPlayerInput").value;
    beraduBody.innerHTML = players.map((p) => {
      const val = Number(document.getElementById(mapId[p]).value || 0);
      return `<tr><td><strong>${p}</strong></td><td>${p.startsWith("Merah") ? "Merah" : "Biru"}</td><td>${val}</td><td>${closerNow === p ? "✓" : ""}</td><td>${res.ruleNote}</td></tr>`;
    }).join("");
  } else {
    beraduWrap.style.display = "none";
  }

  document.getElementById("doubleMetricsGrid").style.display = isSingle ? "none" : "grid";
  document.getElementById("singleScoreTableWrap").style.display = isSingle ? "block" : "none";
  document.getElementById("setRedScore").textContent = `${state.setScores.merah} → ${res.nextMerah}`;
  document.getElementById("setBlueScore").textContent = `${state.setScores.biru} → ${res.nextBiru}`;
  document.getElementById("roundPointsOut").textContent = `+${res.pts} (${res.winner.toUpperCase()})`;
  document.getElementById("statusOut").textContent = res.status;

  if (isSingle) {
    document.getElementById("singleScoreTableBody").innerHTML = res.singlePlayers.map((p) =>
      `<tr><td><strong>${p}</strong></td><td>${res.singleRemMap[p]}</td><td>+${res.singleDeltaMap[p]}</td><td><strong>${res.singleNext[p]}</strong></td><td>${res.singleNext[p] >= 101 ? "Target 101 ✓" : "Berjalan"}</td></tr>`
    ).join("");
    document.getElementById("singleRoundPointsOut").textContent = res.singlePts;
    document.getElementById("singleStatusOut").textContent = res.status;
  }

  document.getElementById("calcExplanation").textContent = `${res.ruleNote} • ${res.detail}`;
  document.getElementById("roundLog").innerHTML = state.rounds.slice().reverse().map((r, i) =>
    `<li>Ronde ${state.rounds.length - i}: ${r.winner.toUpperCase()} +${r.pts} (${r.scenario}) — ${r.detail || ""}</li>`
  ).join("");
}

function renderQuiz() {
  const wrap = document.getElementById("quizContainer");
  const item = QUIZ[currentQuizIndex];
  const picked = quizAnswers[currentQuizIndex];
  document.getElementById("quizCounterBadge").textContent = `Soal ${currentQuizIndex + 1} / ${QUIZ.length}`;
  document.getElementById("quizProgressFill").style.width = `${Math.round(((currentQuizIndex + 1) / QUIZ.length) * 100)}%`;

  wrap.innerHTML = `
    <div class="quiz-stage">
      <p><strong>${item.q}</strong></p>
      <div class="quiz-options-grid">
        ${item.opts.map((opt, oi) => `
          <label class="quiz-opt-card ${picked === oi ? "selected" : ""}">
            <input type="radio" name="q_current" value="${oi}" ${picked === oi ? "checked" : ""} />
            <span>${String.fromCharCode(65 + oi)}. ${opt}</span>
          </label>
        `).join("")}
      </div>
      <div class="quiz-nav-row">
        <button class="btn btn-outline" id="btnPrevQuiz" type="button" ${currentQuizIndex === 0 ? "disabled" : ""}>← Sebelumnya</button>
        ${currentQuizIndex < QUIZ.length - 1
          ? '<button class="btn btn-primary" id="btnNextQuiz" type="button">Berikutnya →</button>'
          : '<button class="btn btn-red" id="btnSubmitQuiz" type="button">Kirim Jawaban Kuis</button>'}
      </div>
    </div>
  `;

  wrap.querySelectorAll('input[name="q_current"]').forEach((rad) => {
    rad.addEventListener("change", () => { quizAnswers[currentQuizIndex] = Number(rad.value); renderQuiz(); });
  });
  document.getElementById("btnPrevQuiz")?.addEventListener("click", () => { currentQuizIndex = Math.max(0, currentQuizIndex - 1); renderQuiz(); });
  document.getElementById("btnNextQuiz")?.addEventListener("click", () => { currentQuizIndex = Math.min(QUIZ.length - 1, currentQuizIndex + 1); renderQuiz(); });
  document.getElementById("btnSubmitQuiz")?.addEventListener("click", () => {
    let correct = 0;
    QUIZ.forEach((qItem, i) => { if (quizAnswers[i] === qItem.ans) correct++; });
    const score = Math.round((correct / QUIZ.length) * 100);
    state.quizScore = score;
    saveState();
    document.getElementById("quizFeedback").textContent =
      score >= 80 ? `Selamat! Nilai Anda ${score}% (${correct}/${QUIZ.length}) — Sertifikat aktif.` : `Nilai Anda ${score}% (${correct}/${QUIZ.length}) — Minimal 80% untuk lulus.`;
    renderHero();
    renderCertificate();
    renderExports();
  });
}

function renderCertificate() {
  const passed = state.quizScore !== null && state.quizScore >= 80;
  document.getElementById("certName").textContent = (state.playerName || "").trim() || "-Nama-";
  document.getElementById("certRegion").textContent = `Asal Daerah: ${(state.playerRegion || "").trim() || "Belum Diisi"}`;
  document.getElementById("btnViewCertificate").disabled = !passed;
  document.getElementById("btnDownloadCertificate").disabled = !passed;
  document.getElementById("certificateInlinePreview").style.display = passed && certificatePreviewOpen ? "block" : "none";
  const badge = document.getElementById("certBadge");
  const status = document.getElementById("certStatus");
  if (passed) {
    badge.className = "pill pill-ok";
    badge.textContent = `Lulus (${state.quizScore}%)`;
    status.style.color = "var(--ok)";
    status.textContent = `LULUS — Nilai Kuis: ${state.quizScore}%`;
  } else {
    badge.className = "pill pill-gold";
    badge.textContent = state.quizScore === null ? "Menunggu Kuis" : `Belum Lulus (${state.quizScore}%)`;
    status.style.color = "var(--red)";
    status.textContent = "Status: Menunggu Kelulusan Kuis (≥80%)";
  }
}

function openCertificateModal() {
  if (state.quizScore === null || state.quizScore < 80) return;
  certificatePreviewOpen = true;
  renderCertificate();
  const backdrop = document.getElementById("certModalBackdrop");
  const modalBody = document.getElementById("certModalBody");
  const source = document.getElementById("certFrameSource");
  modalBody.innerHTML = "";
  modalBody.appendChild(source.cloneNode(true));
  backdrop.hidden = false;
}

function closeCertificateModal() {
  document.getElementById("certModalBackdrop").hidden = true;
}

function printCertificateOnly() {
  if (state.quizScore === null || state.quizScore < 80) return;
  const source = document.getElementById("certFrameSource");
  if (!source) return;
  let portal = document.getElementById("certPrintPortal");
  if (!portal) {
    portal = document.createElement("div");
    portal.id = "certPrintPortal";
    document.body.appendChild(portal);
  }
  portal.innerHTML = "";
  portal.appendChild(source.cloneNode(true));
  document.body.classList.add("printing-certificate");
  const cleanup = () => {
    document.body.classList.remove("printing-certificate");
    window.removeEventListener("afterprint", cleanup);
  };
  window.addEventListener("afterprint", cleanup);
  window.print();
  setTimeout(cleanup, 1500);
}

function renderExports() {
  const jsonOut = document.getElementById("jsonOutput");
  const sqlOut = document.getElementById("sqlOutput");
  if (jsonOut) jsonOut.textContent = JSON.stringify({ edition: "ORADO 2026 Revisi", state }, null, 2);
  if (sqlOut) sqlOut.textContent = (window.ORADO_CONFIG && window.ORADO_CONFIG.SQL_SCHEMA_PREVIEW) || "";
}

function renderHero() {
  document.getElementById("heroProgressPill").textContent = `Progres: ${state.completedModules.length}/${MODULES.length} Modul`;
  const qp = document.getElementById("heroQuizPill");
  if (state.quizScore === null) qp.textContent = "Kuis: Belum Lulus";
  else qp.textContent = state.quizScore >= 80 ? `Kuis: Lulus (${state.quizScore}%)` : `Kuis: ${state.quizScore}%`;
}

function renderAll() {
  renderHero();
  renderOnboarding();
  renderModules();
  renderCalculator();
  renderQuiz();
  renderCertificate();
  renderExports();
}

document.getElementById("btnSaveOnboarding").addEventListener("click", () => {
  const n = (document.getElementById("onboardingNameInput").value || "").trim();
  const r = (document.getElementById("onboardingRegionInput").value || "").trim();
  if (!n || !r) return alert("Mohon isi Nama Lengkap dan Asal Daerah terlebih dahulu.");
  state.playerName = n;
  state.playerRegion = r;
  state.startedModules = Array.from(new Set([...(state.startedModules || []), "m1"]));
  state.openModules = Array.from(new Set([...(state.openModules || []), "m1"]));
  saveState();
  renderAll();
});

document.getElementById("btnModeDouble").addEventListener("click", () => { state.calcMode = "double"; saveState(); renderCalculator(); });
document.getElementById("btnModeSingle").addEventListener("click", () => { state.calcMode = "single"; saveState(); renderCalculator(); });

["dblRedRem", "dblBlueRem", "sBlueA", "sBlueB", "sRedA", "sRedB", "singleCloser", "closerPlayerInput", "scenarioType", "winnerSide", "apolloCheck", "matchFormatSelect"].forEach((id) => {
  const el = document.getElementById(id);
  if (state.remInputs && state.remInputs[id] !== undefined) el.value = state.remInputs[id];
  el?.addEventListener("input", renderCalculator);
  el?.addEventListener("change", renderCalculator);
});

document.getElementById("btnAddRound").addEventListener("click", () => {
  const res = computeRound();
  if (state.calcMode === "single") state.singleScores = { ...res.singleNext };
  else { state.setScores.merah = res.nextMerah; state.setScores.biru = res.nextBiru; }
  state.rounds.push({ mode: state.calcMode, winner: res.winner, pts: res.pts, scenario: res.scenario, detail: res.detail });
  resetRemainingInputsToZero();
  saveState();
  renderCalculator();
  renderExports();
});

document.getElementById("btnUndoRound").addEventListener("click", () => {
  const last = state.rounds.pop();
  if (!last) return;
  if (last.mode !== "single") state.setScores[last.winner] = Math.max(0, state.setScores[last.winner] - last.pts);
  saveState();
  renderCalculator();
  renderExports();
});

document.getElementById("btnResetSet").addEventListener("click", () => {
  state.setScores = { merah: 0, biru: 0 };
  state.singleScores = { "Biru A": 0, "Biru B": 0, "Merah A": 0, "Merah B": 0 };
  state.rounds = [];
  resetRemainingInputsToZero();
  saveState();
  renderCalculator();
  renderExports();
});

document.getElementById("btnResetProgress").addEventListener("click", () => {
  state.completedModules = [];
  state.startedModules = [];
  state.deckCompleted = [];
  state.openModules = [];
  saveState();
  renderAll();
});

document.getElementById("btnGoCalc").addEventListener("click", () => {
  document.querySelector('.nav button[data-tab="kalkulator"]').click();
});

document.getElementById("btnCopyJson")?.addEventListener("click", () => {
  const txt = document.getElementById("jsonOutput")?.textContent || "";
  navigator.clipboard?.writeText(txt);
});

document.getElementById("btnDownloadJson")?.addEventListener("click", () => {
  const txt = document.getElementById("jsonOutput")?.textContent || "{}";
  const blob = new Blob([txt], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "orado-2026-lms-state.json";
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("btnViewCertificate").addEventListener("click", openCertificateModal);
document.getElementById("btnDownloadCertificate").addEventListener("click", printCertificateOnly);
document.getElementById("btnModalDownloadCert").addEventListener("click", printCertificateOnly);
document.getElementById("btnCloseCertModal").addEventListener("click", closeCertificateModal);
document.getElementById("certModalBackdrop").addEventListener("click", (e) => {
  if (e.target.id === "certModalBackdrop") closeCertificateModal();
});

renderAll();