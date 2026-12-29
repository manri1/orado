const STORAGE_KEY = (window.ORADO_CONFIG && window.ORADO_CONFIG.STORAGE_KEY) || "orado_2026_lms_state_v1";

const MODULES = [
  {
    id: "m1",
    title: "1. Karakteristik Double-Six & Meja Kompetisi",
    desc: "28 batu, ukuran standar, permukaan matte, jarak meja minimal 2 meter, dan kelengkapan KTA/lisensi.",
    slides: [
      {
        kicker: "VisualDeck • Slide 1/3",
        heading: "Komposisi Tim & Lisensi Resmi",
        bullets: [
          "Pertandingan resmi dimainkan secara tim: 2 pemain utama dan 1 pemain cadangan.",
          "Pasangan duduk saling berhadapan (berseberangan) dan mengenakan seragam tim.",
          "Wajib menunjukkan lisensi/KTA ORADO serta surat rekomendasi berjenjang bila diminta."
        ]
      },
      {
        kicker: "VisualDeck • Slide 2/3",
        heading: "Spesifikasi Batu Double-Six",
        bullets: [
          "Total 28 batu (0-0 s.d. 6-6) berbahan batu atau resin berkualitas.",
          "Dimensi: panjang 25–40 mm, lebar 15–25 mm, tebal 10–20 mm.",
          "Titik jelas, warna kontras dengan latar, tanpa goresan, cacat, atau tanda khusus."
        ]
      },
      {
        kicker: "VisualDeck • Slide 3/3",
        heading: "Standar Meja & Tata Ruang Arena",
        bullets: [
          "Ukuran meja 70×70 cm hingga 100×100 cm, tinggi 70–80 cm, kokoh, dan bebas getar.",
          "Permukaan matte (tidak memantulkan cahaya) dengan penanda merah dan biru.",
          "Jarak antar meja minimal 2 meter agar alur wasit dan pemain tertib."
        ]
      }
    ]
  },
  {
    id: "m2",
    title: "2. Shuffle, Giliran & Batas Waktu 30 Detik",
    desc: "Urutan pemain pertama per ronde (Balak 0, 1, 2...), orientasi batu ke partner, dan aturan Pass.",
    slides: [
      {
        kicker: "VisualDeck • Slide 1/2",
        heading: "Shuffle, Pembagian & Pemain Pertama",
        bullets: [
          "Shuffle bergiliran berlawanan arah jarum jam; tiap pemain mendapat 7 batu.",
          "5 Balak boleh diulang jika belum lanjut; 7 Balak atau 1 seri lengkap langsung menang set.",
          "Pemain pertama: Ronde 1 Balak 0, Ronde 2 Balak 1, lalu berurutan sampai Balak 6 (reset tiap set)."
        ]
      },
      {
        kicker: "VisualDeck • Slide 2/2",
        heading: "Prosedur Turun Batu, 30 Detik & Pass",
        bullets: [
          "Batu pertama vertikal menghadap partner; giliran berlawanan arah jarum jam.",
          "Batas berpikir maksimal 30 detik per giliran (lewat = +11 poin untuk lawan).",
          "Pass wajib diumumkan; salah Pass (masih punya batu cocok): ≥4 batu = +50 poin lawan, ≤3 batu = kalah set."
        ]
      }
    ]
  },
  {
    id: "m3",
    title: "3. Perhitungan Skor, Beradu, Bonus & Apollo",
    desc: "Target 101 poin, bonus dua ujung/balak, evaluasi batu macet (Beradu), serta lembar poin.",
    slides: [
      {
        kicker: "VisualDeck • Slide 1/2",
        heading: "Target 101 Poin & Bonus Akhir Ronde",
        bullets: [
          "Target 1 Set adalah ≥101 poin (Best of Three; Final Best of Five), disahkan di lembar poin.",
          "Normal: pemenang mendapat total sisa titik lawan. Dua ujung cocok: 2× sisa titik.",
          "Balak di dua ujung: sisa titik lawan + 50 poin bonus."
        ]
      },
      {
        kicker: "VisualDeck • Slide 2/2",
        heading: "Beradu (Batu Macet) & Apollo",
        bullets: [
          "Penutup < lawan: total sisa titik semua pemain. Seri: sisa titik penutup. Lawan menang: 2× total sisa titik.",
          "Apollo: mencapai ≥101 poin saat lawan masih 0 poin dinyatakan menang 2 set sekaligus."
        ]
      }
    ]
  },
  {
    id: "m4",
    title: "4. Klasifikasi Pelanggaran & Sanksi",
    desc: "Pelanggaran ringan vs berat, akumulasi penalti +11, salah Pass (+50 atau kalah set), dan alur review.",
    slides: [
      {
        kicker: "VisualDeck • Slide 1/2",
        heading: "Ringan, Berat & Penalti Khusus",
        bullets: [
          "Ringan: menyentuh batu tanpa alasan, suara mengganggu, bertanya di luar aturan (2×/set = 1× berat).",
          "Berat: bicara saat ronde, main di luar giliran, mengintip, sinyal/kode, HP/elektronik (3× = kalah 1 set).",
          "Salah turun batu, turun sebelum giliran, atau telat 30 detik = +11 poin untuk lawan."
        ]
      },
      {
        kicker: "VisualDeck • Slide 2/2",
        heading: "Review Keputusan & Arbitrase",
        bullets: [
          "Permintaan review keputusan PP diajukan maksimal 10 menit setelah pertandingan selesai.",
          "Diajukan oleh kapten, pelatih, atau manajer; sengketa akhir diputus Komite Arbitrase."
        ]
      }
    ]
  },
  {
    id: "m5",
    title: "5. Etika Meja, Larangan & Harmonisasi Double vs Single",
    desc: "Zero tolerance, larangan komunikasi/perangkat elektronik, serta perbedaan mode Double resmi dan Single latihan.",
    slides: [
      {
        kicker: "VisualDeck • Slide 1/2",
        heading: "Zero Tolerance & Larangan Venue",
        bullets: [
          "Zero tolerance untuk kecurangan, pengaturan/pengubahan skor, intimidasi, atau memaki.",
          "Dilarang merokok, alkohol, pernyataan politik, dan penggunaan perangkat elektronik ilegal."
        ]
      },
      {
        kicker: "VisualDeck • Slide 2/2",
        heading: "Double (Resmi) vs Single (Latihan Internal)",
        bullets: [
          "Double (Tim Merah & Tim Biru) adalah format resmi ORADO 2026.",
          "Single (Biru A, Biru B, Merah A, Merah B) di LMS ini adalah mode latihan/simulasi internal."
        ]
      }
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
  remInputs: { dblRedRem: 0, dblBlueRem: 0, sBlueA: 0, sBlueB: 0, sRedA: 0, sRedB: 0 },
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
    if (!raw) return structuredClone(defaultState);
    return { ...structuredClone(defaultState), ...JSON.parse(raw) };
  } catch {
    return structuredClone(defaultState);
  }
}

let state = loadState();

function resetRemainingInputsToZero() {
  const zeroRem = { dblRedRem: 0, dblBlueRem: 0, sBlueA: 0, sBlueB: 0, sRedA: 0, sRedB: 0 };
  state.remInputs = { ...zeroRem };
  Object.entries(zeroRem).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.value = val;
  });
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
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

  const complete = hasPlayerIdentity();
  if (complete) {
    badgeEl.className = "pill pill-ok";
    badgeEl.textContent = "Identitas Lengkap ✓";
    summaryEl.textContent = `Peserta aktif: ${state.playerName.trim()} — ${state.playerRegion.trim()} (terintegrasi ke sertifikat).`;
  } else {
    badgeEl.className = "pill pill-gold";
    badgeEl.textContent = "Belum Lengkap";
    summaryEl.textContent = "Silakan isi Nama Lengkap dan Asal Daerah terlebih dahulu sebelum memulai modul.";
  }
}

function isModule1DeckDone() {
  return (state.deckCompleted || []).includes("m1");
}

function renderModules() {
  const wrap = document.getElementById("moduleList");
  wrap.innerHTML = "";
  const hasId = hasPlayerIdentity();
  const m1Done = isModule1DeckDone();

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
        ${isLocked ? `<div class="lock-note">${!hasId ? "Lengkapi Nama Lengkap dan Asal Daerah pada form di atas terlebih dahulu untuk memulai modul." : "Buka dan selesaikan seluruh slide pembahasan Modul 1 terlebih dahulu untuk membuka modul ini."}</div>` : ""}
        ${isOpen ? `
          <div class="deck-shell">
            <div class="deck-top">
              <span class="deck-kicker">${slide.kicker}</span>
              <div class="deck-dots">
                ${m.slides.map((_, si) => `<button class="deck-dot ${si === curSlide ? "active" : ""}" data-slide="${si}" type="button" aria-label="Slide ${si + 1}"></button>`).join("")}
              </div>
            </div>
            <div class="deck-slide">
              <div>
                <h5>${slide.heading}</h5>
                <ul>${slide.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
              </div>
            </div>
            <div class="deck-footer">
              <div style="display:flex; gap:8px;">
                <button class="btn btn-outline btn-prev" type="button" ${curSlide === 0 ? "disabled" : ""}>← Sebelumnya</button>
                <button class="btn btn-gold btn-next" type="button">${curSlide < totalSlides - 1 ? "Slide Berikutnya →" : "Selesaikan Slide ✓"}</button>
              </div>
              <span style="font-size:12px; color:#E2E8F0;">Slide ${curSlide + 1} dari ${totalSlides}</span>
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

    const prevBtn = div.querySelector(".btn-prev");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        const nextIdx = Math.max(0, curSlide - 1);
        state.activeDeckSlide = { ...(state.activeDeckSlide || {}), [m.id]: nextIdx };
        saveState();
        renderModules();
      });
    }

    function advanceToNextModule() {
      const openSet = new Set(state.openModules || []);
      openSet.delete(m.id);
      const nextMod = MODULES[idx + 1];
      if (nextMod && ((state.deckCompleted || []).includes("m1") || m.id === "m1")) {
        const started = new Set(state.startedModules || []);
        started.add(nextMod.id);
        state.startedModules = Array.from(started);
        openSet.add(nextMod.id);
        state.activeDeckSlide = { ...(state.activeDeckSlide || {}), [nextMod.id]: 0 };
      }
      state.openModules = Array.from(openSet);
    }

    const nextBtn = div.querySelector(".btn-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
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
          advanceToNextModule();
        }
        saveState();
        renderAll();
      });
    }

    div.querySelector(".btn-toggle-done").addEventListener("click", () => {
      if (isLocked) return;
      if (done) {
        state.completedModules = state.completedModules.filter((x) => x !== m.id);
      } else {
        const dc = new Set(state.deckCompleted || []);
        dc.add(m.id);
        state.deckCompleted = Array.from(dc);
        if (!state.completedModules.includes(m.id)) state.completedModules.push(m.id);
        advanceToNextModule();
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
  const winnerWrap = document.getElementById("winnerSideWrap");
  if (winnerWrap) winnerWrap.style.display = isSingle ? "none" : "block";
  const closerWrap = document.getElementById("closerPlayerWrap");
  if (closerWrap) closerWrap.style.display = "block";

  const badge = document.getElementById("modeBadge");
  const caption = document.getElementById("modeCaption");
  if (isSingle) {
    badge.className = "pill pill-red";
    badge.textContent = "MODE SINGLE • LATIHAN / SIMULASI INTERNAL";
    caption.textContent = "Catatan: Aturan resmi ORADO 2026 berfokus pada tim/ganda; mode Single ini khusus latihan (Biru A, Biru B, Merah A, Merah B).";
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

  let baseRem = 0;
  let detail = "";

  if (state.calcMode === "double") {
    const redRem = Math.max(0, Number(document.getElementById("dblRedRem").value || 0));
    const blueRem = Math.max(0, Number(document.getElementById("dblBlueRem").value || 0));
    baseRem = winner === "merah" ? blueRem : redRem;
    detail = `Double (Tim Merah: ${redRem}, Tim Biru: ${blueRem})`;
  } else {
    const bA = Math.max(0, Number(document.getElementById("sBlueA").value || 0));
    const bB = Math.max(0, Number(document.getElementById("sBlueB").value || 0));
    const rA = Math.max(0, Number(document.getElementById("sRedA").value || 0));
    const rB = Math.max(0, Number(document.getElementById("sRedB").value || 0));
    const closer = document.getElementById("singleCloser").value;
    const blueSum = bA + bB;
    const redSum = rA + rB;
    baseRem = winner === "merah" ? blueSum : redSum;
    detail = `Single [Latihan Internal] — Penutup: ${closer} | Biru (${bA}+${bB}=${blueSum}) vs Merah (${rA}+${rB}=${redSum})`;
  }

  let pts = baseRem;
  let effectiveWinner = winner;
  let ruleNote = "Pasal 12a: sisa titik lawan";

  if (scenario === "double_end") {
    pts = baseRem * 2;
    ruleNote = "Pasal 12c.1: 2x sisa titik lawan (dua ujung cocok)";
  } else if (scenario === "double_balak") {
    pts = baseRem + 50;
    ruleNote = "Pasal 12c.2: sisa titik lawan + 50 (balak dua ujung)";
  } else if (scenario === "beradu") {
    const bA = Math.max(0, Number(document.getElementById("sBlueA")?.value || 0));
    const bB = Math.max(0, Number(document.getElementById("sBlueB")?.value || 0));
    const rA = Math.max(0, Number(document.getElementById("sRedA")?.value || 0));
    const rB = Math.max(0, Number(document.getElementById("sRedB")?.value || 0));
    const closer = document.getElementById("closerPlayerInput")?.value || document.getElementById("singleCloser")?.value || "Merah A";
    const closerSide = closer.startsWith("Merah") ? "merah" : "biru";
    const oppSide = closerSide === "merah" ? "biru" : "merah";
    const oppPlayers = closerSide === "merah" ? ["Biru A", "Biru B"] : ["Merah A", "Merah B"];
    const oppVals = closerSide === "merah" ? [bA, bB] : [rA, rB];
    const mapVal = { "Merah A": rA, "Merah B": rB, "Biru A": bA, "Biru B": bB };
    const closerVal = mapVal[closer] ?? 0;
    const totalAll = bA + bB + rA + rB;
    const oppMin = Math.min(oppVals[0], oppVals[1]);
    const oppMax = Math.max(oppVals[0], oppVals[1]);

    if (closerVal < oppMin) {
      effectiveWinner = closerSide;
      pts = totalAll;
      ruleNote = `BERADU MENANG (Pasal 12b.1): ${closer} (${closerVal}) < kedua lawan (${oppPlayers[0]}:${oppVals[0]}, ${oppPlayers[1]}:${oppVals[1]}) -> total sisa semua pemain (+${pts})`;
    } else if (closerVal > oppMax) {
      effectiveWinner = oppSide;
      pts = totalAll * 2;
      ruleNote = `BERADU KALAH (Pasal 12b.3): ${closer} (${closerVal}) > kedua lawan (${oppPlayers[0]}:${oppVals[0]}, ${oppPlayers[1]}:${oppVals[1]}) -> 2× total sisa semua pemain (+${pts})`;
    } else {
      const closerTeamRem = closerSide === "merah" ? (rA + rB) : (bA + bB);
      effectiveWinner = oppSide;
      pts = closerTeamRem;
      ruleNote = `BERADU SERI: lawan (${oppSide.toUpperCase()}) mendapat poin dari sisa batu tim penutup (${closerSide.toUpperCase()}: +${pts})`;
    }
  } else if (scenario === "penalty_11") {
    pts = 11;
    ruleNote = "Pasal 10f/g/m & 13: penalti +11 poin untuk lawan";
  } else if (scenario === "penalty_50") {
    pts = 50;
    ruleNote = "Pasal 10e.1: salah Pass (sisa >=4 batu) -> +50 poin untuk lawan";
  } else if (scenario === "penalty_pass_set") {
    const currentWinnerScore = winner === "merah" ? state.setScores.merah : state.setScores.biru;
    pts = Math.max(101 - currentWinnerScore, 0);
    ruleNote = "Pasal 10e.2: salah Pass (<=3 batu) -> pemenang mencapai target set 101";
  }

  const nextMerah = state.setScores.merah + (effectiveWinner === "merah" ? pts : 0);
  const nextBiru = state.setScores.biru + (effectiveWinner === "biru" ? pts : 0);

  let status = "Berjalan";
  if (apolloMode === "auto") {
    if (nextMerah >= 101 && nextBiru === 0) status = "APOLLO (Merah)";
    else if (nextBiru >= 101 && nextMerah === 0) status = "APOLLO (Biru)";
    else if (nextMerah >= 101 || nextBiru >= 101) status = "Set Selesai";
  } else if (nextMerah >= 101 || nextBiru >= 101) {
    status = "Set Selesai";
  }

  const singlePlayers = ["Biru A", "Biru B", "Merah A", "Merah B"];
  const singleRemMap = {
    "Biru A": Math.max(0, Number(document.getElementById("sBlueA").value || 0)),
    "Biru B": Math.max(0, Number(document.getElementById("sBlueB").value || 0)),
    "Merah A": Math.max(0, Number(document.getElementById("sRedA").value || 0)),
    "Merah B": Math.max(0, Number(document.getElementById("sRedB").value || 0))
  };
  const closerPlayer = document.getElementById("singleCloser").value;
  const singleCurrent = { ...{ "Biru A": 0, "Biru B": 0, "Merah A": 0, "Merah B": 0 }, ...(state.singleScores || {}) };
  const singleNext = { ...singleCurrent };
  let singlePts = 0;
  let singleWinnerPlayer = closerPlayer;
  const singleDeltaMap = { "Biru A": 0, "Biru B": 0, "Merah A": 0, "Merah B": 0 };

  if (state.calcMode === "single") {
    const oppPlayers = singlePlayers.filter((p) => p !== closerPlayer);
    const oppSum = oppPlayers.reduce((acc, p) => acc + singleRemMap[p], 0);
    const totalAllPlayers = singlePlayers.reduce((acc, p) => acc + singleRemMap[p], 0);

    if (scenario === "normal") {
      singlePts = oppSum;
      singleDeltaMap[closerPlayer] = singlePts;
      ruleNote = `Single • Habis Batu Normal: ${closerPlayer} +${singlePts} poin (total sisa 3 pemain lain)`;
    } else if (scenario === "double_end") {
      singlePts = oppSum * 2;
      singleDeltaMap[closerPlayer] = singlePts;
      ruleNote = `Single • Bonus 2× (Dua Ujung): ${closerPlayer} +${singlePts} poin`;
    } else if (scenario === "double_balak") {
      singlePts = oppSum + 50;
      singleDeltaMap[closerPlayer] = singlePts;
      ruleNote = `Single • Balak Dua Ujung (+50): ${closerPlayer} +${singlePts} poin`;
    } else if (scenario === "beradu") {
      const closerSide = closerPlayer.startsWith("Merah") ? "merah" : "biru";
      const oppSidePlayers = closerSide === "merah" ? ["Biru A", "Biru B"] : ["Merah A", "Merah B"];
      const closerVal = singleRemMap[closerPlayer] ?? 0;
      const opp0 = singleRemMap[oppSidePlayers[0]] ?? 0;
      const opp1 = singleRemMap[oppSidePlayers[1]] ?? 0;
      const oppMin = Math.min(opp0, opp1);
      const oppMax = Math.max(opp0, opp1);

      if (closerVal < oppMin) {
        singleWinnerPlayer = closerPlayer;
        singlePts = totalAllPlayers;
        singleDeltaMap[closerPlayer] = singlePts;
        ruleNote = `Single • BERADU MENANG: ${closerPlayer} (${closerVal}) < kedua lawan (${oppSidePlayers[0]}:${opp0}, ${oppSidePlayers[1]}:${opp1}) -> +${singlePts}`;
      } else if (closerVal > oppMax) {
        const oppWinner = opp0 <= opp1 ? oppSidePlayers[0] : oppSidePlayers[1];
        singleWinnerPlayer = oppWinner;
        singlePts = totalAllPlayers * 2;
        singleDeltaMap[oppWinner] = singlePts;
        ruleNote = `Single • BERADU KALAH: ${closerPlayer} (${closerVal}) > kedua lawan -> ${oppWinner} 2× total (+${singlePts})`;
      } else {
        const closerTeamRem = closerSide === "merah"
          ? (singleRemMap["Merah A"] + singleRemMap["Merah B"])
          : (singleRemMap["Biru A"] + singleRemMap["Biru B"]);
        const oppWinner = opp0 <= opp1 ? oppSidePlayers[0] : oppSidePlayers[1];
        singleWinnerPlayer = oppWinner;
        singlePts = closerTeamRem;
        singleDeltaMap[oppWinner] = singlePts;
        ruleNote = `Single • BERADU SERI: lawan (${oppWinner}) mendapat poin dari sisa batu tim penutup (+${singlePts})`;
      }
    } else if (scenario === "penalty_11") {
      oppPlayers.forEach((p) => { singleDeltaMap[p] = 11; });
      singlePts = 11 * oppPlayers.length;
      singleWinnerPlayer = oppPlayers.join(", ");
      ruleNote = `Single • Penalti +11 poin per pemain untuk 3 pemain lain (total +${singlePts})`;
    } else if (scenario === "penalty_50") {
      oppPlayers.forEach((p) => { singleDeltaMap[p] = 50; });
      singlePts = 50 * oppPlayers.length;
      singleWinnerPlayer = oppPlayers.join(", ");
      ruleNote = `Single • Salah Pass ≥4 batu: +50 poin per pemain untuk 3 pemain lain (total +${singlePts})`;
    } else if (scenario === "penalty_pass_set") {
      let totalAdd = 0;
      oppPlayers.forEach((p) => {
        const add = Math.max(101 - (singleCurrent[p] || 0), 0);
        singleDeltaMap[p] = add;
        totalAdd += add;
      });
      singlePts = totalAdd;
      singleWinnerPlayer = oppPlayers.join(", ");
      ruleNote = `Single • Salah Pass ≤3 batu: 3 pemain lain digenapkan ke target set 101`;
    }

    singlePlayers.forEach((p) => {
      singleNext[p] = (singleCurrent[p] || 0) + (singleDeltaMap[p] || 0);
    });
    const topPlayer = singlePlayers.reduce((best, p) => singleNext[p] > singleNext[best] ? p : best, singlePlayers[0]);
    const maxSingle = singleNext[topPlayer];
    const zeroOthers = singlePlayers.filter((p) => p !== topPlayer).every((p) => singleNext[p] === 0);
    if (maxSingle >= 101 && zeroOthers) status = `APOLLO (${topPlayer})`;
    else if (maxSingle >= 101) status = `Set Selesai (${topPlayer})`;
    else status = "Berjalan";
  }

  return {
    winner: effectiveWinner,
    loser: effectiveWinner === "merah" ? "biru" : "merah",
    pts,
    nextMerah,
    nextBiru,
    status,
    detail,
    scenario,
    ruleNote,
    singlePlayers,
    singleRemMap,
    singleCurrent,
    singleNext,
    singleDeltaMap,
    singlePts,
    singleWinnerPlayer
  };
}

function renderCalculator() {
  updateCalcModeUI();
  state.remInputs = {
    dblRedRem: Number(document.getElementById("dblRedRem").value || 0),
    dblBlueRem: Number(document.getElementById("dblBlueRem").value || 0),
    sBlueA: Number(document.getElementById("sBlueA").value || 0),
    sBlueB: Number(document.getElementById("sBlueB").value || 0),
    sRedA: Number(document.getElementById("sRedA").value || 0),
    sRedB: Number(document.getElementById("sRedB").value || 0)
  };
  const res = computeRound();
  const isSingle = state.calcMode === "single";

  const beraduWrap = document.getElementById("beraduTilesTableWrap");
  const beraduBody = document.getElementById("beraduTilesTableBody");
  const beraduBadge = document.getElementById("beraduAutoWinnerBadge");
  if (beraduWrap && beraduBody) {
    if (res.scenario === "beradu") {
      beraduWrap.style.display = "block";
      const orderedPlayers = ["Merah A", "Merah B", "Biru A", "Biru B"];
      const playerInputMap = { "Merah A": "sRedA", "Merah B": "sRedB", "Biru A": "sBlueA", "Biru B": "sBlueB" };
      const remTiles = {
        "Merah A": Math.max(0, Number(document.getElementById("sRedA")?.value || 0)),
        "Merah B": Math.max(0, Number(document.getElementById("sRedB")?.value || 0)),
        "Biru A": Math.max(0, Number(document.getElementById("sBlueA")?.value || 0)),
        "Biru B": Math.max(0, Number(document.getElementById("sBlueB")?.value || 0))
      };
      const totalAll = orderedPlayers.reduce((sum, p) => sum + remTiles[p], 0);
      const closerPlayer = document.getElementById("closerPlayerInput")?.value || document.getElementById("singleCloser")?.value || "Merah A";
      const closerSide = closerPlayer.startsWith("Merah") ? "merah" : "biru";
      const oppPlayers = closerSide === "merah" ? ["Biru A", "Biru B"] : ["Merah A", "Merah B"];
      const closerVal = remTiles[closerPlayer] ?? 0;
      const opp0 = remTiles[oppPlayers[0]] ?? 0;
      const opp1 = remTiles[oppPlayers[1]] ?? 0;
      const oppMin = Math.min(opp0, opp1);
      const oppMax = Math.max(opp0, opp1);
      const oppWinnerPlayer = opp0 <= opp1 ? oppPlayers[0] : oppPlayers[1];
      const isBeraduMenang = closerVal < oppMin;
      const isBeraduKalah = closerVal > oppMax;
      const closerTeamRem = closerSide === "merah" ? (remTiles["Merah A"] + remTiles["Merah B"]) : (remTiles["Biru A"] + remTiles["Biru B"]);
      const oppSideName = closerSide === "merah" ? "TIM BIRU" : "TIM MERAH";

      let statusLabel = "";
      let winnerEntity = closerPlayer;
      let autoWinnerText = "";
      if (isBeraduMenang) {
        statusLabel = "BERADU MENANG";
        winnerEntity = closerPlayer;
        autoWinnerText = `BERADU MENANG • ${isSingle ? closerPlayer : (closerSide === "merah" ? "TIM MERAH" : "TIM BIRU")} (+${totalAll})`;
      } else if (isBeraduKalah) {
        statusLabel = "BERADU KALAH";
        winnerEntity = isSingle ? oppWinnerPlayer : oppSideName;
        autoWinnerText = `BERADU KALAH • ${winnerEntity} (2× Total = +${totalAll * 2})`;
      } else {
        statusLabel = "BERADU SERI";
        winnerEntity = isSingle ? oppWinnerPlayer : oppSideName;
        autoWinnerText = `BERADU SERI • ${winnerEntity} (Sisa Tim Penutup = +${closerTeamRem})`;
      }
      if (beraduBadge) {
        beraduBadge.className = isBeraduMenang ? "pill pill-ok" : "pill pill-red";
        beraduBadge.textContent = `${statusLabel}: ${autoWinnerText}`;
      }

      const activeEl = document.activeElement;
      const activeId = activeEl && activeEl.dataset ? activeEl.dataset.beraduInput : null;
      const activeSelStart = activeEl && typeof activeEl.selectionStart === "number" ? activeEl.selectionStart : null;

      beraduBody.innerHTML = orderedPlayers.map((p) => {
        const kubu = p.startsWith("Merah") ? "Merah" : "Biru";
        const val = remTiles[p];
        const isCloser = closerPlayer === p;
        const isOpp = oppPlayers.includes(p);
        const duelResult = isCloser ? statusLabel : (isOpp ? (val > closerVal ? "Kalah vs Penutup" : (val === closerVal ? "Seri vs Penutup" : "Unggul vs Penutup")) : "Rekan Penutup");
        const isWinnerRow = isSingle ? (p === winnerEntity) : (winnerEntity.includes(kubu.toUpperCase()) || p === winnerEntity);
        const tags = [duelResult];
        if (isWinnerRow) tags.unshift("Pemenang Ronde");
        if (isCloser) tags.push("Penutup");
        return `
          <tr class="${isWinnerRow ? "beradu-highlight" : ""}">
            <td><strong>${p}</strong></td>
            <td>${kubu}</td>
            <td><input type="number" min="0" max="200" value="${val}" data-beradu-input="${p}" style="width:100%; padding:6px 8px; font-weight:700;" /></td>
            <td style="text-align:center;"><input type="radio" name="beraduCloserRadio" value="${p}" ${isCloser ? "checked" : ""} aria-label="Penutup ${p}" /></td>
            <td>${tags.length ? tags.join(" • ") : "-"}</td>
          </tr>
        `;
      }).join("") + `
        <tr>
          <td colspan="2"><strong>Adu Penutup: ${closerPlayer} (${closerVal}) vs ${oppPlayers[0]} (${opp0}) &amp; ${oppPlayers[1]} (${opp1})</strong></td>
          <td colspan="3"><strong>Total 4 Pemain: ${totalAll} titik • Pemenang: ${autoWinnerText}</strong></td>
        </tr>
      `;

      beraduBody.querySelectorAll("input[data-beradu-input]").forEach((inp) => {
        inp.addEventListener("input", () => {
          const p = inp.dataset.beraduInput;
          const numVal = inp.value === "" ? 0 : Math.max(0, Number(inp.value));
          const targetEl = document.getElementById(playerInputMap[p]);
          if (targetEl) targetEl.value = numVal;
          const remNow = {
            "Merah A": Math.max(0, Number(document.getElementById("sRedA")?.value || 0)),
            "Merah B": Math.max(0, Number(document.getElementById("sRedB")?.value || 0)),
            "Biru A": Math.max(0, Number(document.getElementById("sBlueA")?.value || 0)),
            "Biru B": Math.max(0, Number(document.getElementById("sBlueB")?.value || 0))
          };
          if (!isSingle) {
            const dblRed = document.getElementById("dblRedRem");
            const dblBlue = document.getElementById("dblBlueRem");
            if (dblRed) dblRed.value = remNow["Merah A"] + remNow["Merah B"];
            if (dblBlue) dblBlue.value = remNow["Biru A"] + remNow["Biru B"];
          }
          state.remInputs = {
            dblRedRem: Number(document.getElementById("dblRedRem")?.value || 0),
            dblBlueRem: Number(document.getElementById("dblBlueRem")?.value || 0),
            sBlueA: remNow["Biru A"],
            sBlueB: remNow["Biru B"],
            sRedA: remNow["Merah A"],
            sRedB: remNow["Merah B"]
          };
          saveState();
        });
        inp.addEventListener("change", () => renderCalculator());
      });

      beraduBody.querySelectorAll('input[name="beraduCloserRadio"]').forEach((rad) => {
        rad.addEventListener("change", () => {
          const chosen = rad.value;
          const closerSel = document.getElementById("closerPlayerInput");
          const singleSel = document.getElementById("singleCloser");
          const winnerSel = document.getElementById("winnerSide");
          if (closerSel) closerSel.value = chosen;
          if (singleSel) singleSel.value = chosen;
          if (winnerSel) winnerSel.value = chosen.startsWith("Merah") ? "merah" : "biru";
          renderCalculator();
        });
      });

      if (activeId && activeSelStart !== null) {
        const reInp = beraduBody.querySelector(`input[data-beradu-input="${activeId}"]`);
        if (reInp) {
          reInp.focus();
          try { reInp.setSelectionRange(activeSelStart, activeSelStart); } catch (e) {}
        }
      }
    } else {
      beraduWrap.style.display = "none";
      beraduBody.innerHTML = "";
      if (beraduBadge) beraduBadge.textContent = "Pemenang Ronde: -";
    }
  }

  document.getElementById("doubleMetricsGrid").style.display = isSingle ? "none" : "grid";
  document.getElementById("singleScoreTableWrap").style.display = isSingle ? "block" : "none";

  document.getElementById("setRedScore").textContent = `${state.setScores.merah} → ${res.nextMerah}`;
  document.getElementById("setBlueScore").textContent = `${state.setScores.biru} → ${res.nextBiru}`;
  document.getElementById("roundPointsOut").textContent = `+${res.pts} (${res.winner.toUpperCase()})`;
  document.getElementById("statusOut").textContent = res.status;

  if (isSingle) {
    const tbody = document.getElementById("singleScoreTableBody");
    tbody.innerHTML = "";
    res.singlePlayers.forEach((p) => {
      const deltaVal = (res.singleDeltaMap && res.singleDeltaMap[p]) || 0;
      const ptsVal = (res.singleNext && res.singleNext[p]) || 0;
      const remVal = res.singleRemMap[p] || 0;
      const badge = ptsVal >= 101 ? '<span class="pill pill-ok">Target 101 ✓</span>' : (deltaVal > 0 ? '<span class="pill pill-gold">+' + deltaVal + ' Poin</span>' : '<span class="pill pill-navy">Berjalan</span>');
      const tr = document.createElement("tr");
      tr.innerHTML = `<td><strong>${p}</strong></td><td>${remVal}</td><td><strong>+${deltaVal}</strong></td><td><strong>${ptsVal}</strong></td><td>${badge}</td>`;
      tbody.appendChild(tr);
    });
    document.getElementById("singleRoundPointsOut").textContent = res.singlePts;
    document.getElementById("singleStatusOut").textContent = res.status;
    document.getElementById("calcExplanation").innerHTML = `<strong><em>Pratinjau Single: Penerima ${res.singleWinnerPlayer} (+${res.singlePts} poin) • ${res.ruleNote} • ${res.detail}</em></strong>`;
  } else {
    const closerNow = document.getElementById("closerPlayerInput")?.value || "-";
    document.getElementById("calcExplanation").innerHTML = `<strong><em>Pratinjau: Pemenang ${res.winner.toUpperCase()} (+${res.pts} poin) • Penutup Batu: ${closerNow} • ${res.ruleNote} • ${res.detail}</em></strong>`;
  }

  const currentSet = Number(state.currentSet || 1);
  const matchFormat = state.matchFormat || "bo3";
  const setsNeeded = matchFormat === "bo5" ? 3 : 2;
  const maxSets = matchFormat === "bo5" ? 5 : 3;
  const completedSets = (state.completedSets || []).filter((s) => s.mode === state.calcMode);

  document.getElementById("matchFormatSelect").value = matchFormat;

  const setHeadEl = document.getElementById("setSummaryHead");
  const setBodyEl = document.getElementById("setSummaryBody");
  const bannerEl = document.getElementById("setMatchBanner");
  const bannerTitleEl = document.getElementById("setBannerTitle");
  const bannerDescEl = document.getElementById("setBannerDesc");
  const winnerBadgeEl = document.getElementById("matchWinnerBadge");
  const nextSetBtn = document.getElementById("btnNextSet");

  const currentSetObj = completedSets.find((s) => s.setNumber === currentSet);
  const currentSetFinished = Boolean(currentSetObj);

  let seriesWinnerLabel = null;
  if (isSingle) {
    const players = ["Biru A", "Biru B", "Merah A", "Merah B"];
    const wins = {};
    players.forEach((p) => { wins[p] = 0; });
    completedSets.forEach((s) => { if (s.winner && wins[s.winner] !== undefined) wins[s.winner] += 1; });
    const champ = players.find((p) => wins[p] >= setsNeeded);
    if (champ) seriesWinnerLabel = `${champ} (${wins[champ]}/${completedSets.length} Set)`;
    document.getElementById("activeSetSummaryInput").value = `Set ${currentSet} dari ${maxSets} (${matchFormat.toUpperCase()}) • ${players.map((p) => `${p}: ${wins[p]}`).join(" • ")}`;

    setHeadEl.innerHTML = `<tr><th>Set</th><th>Biru A</th><th>Biru B</th><th>Merah A</th><th>Merah B</th><th>Pemenang Set</th><th>Status</th></tr>`;
    const rowsHtml = [];
    for (let sn = 1; sn <= maxSets; sn++) {
      const rec = completedSets.find((s) => s.setNumber === sn);
      if (rec) {
        const sc = rec.scores || {};
        rowsHtml.push(`<tr><td><strong>Set ${sn}</strong></td><td>${sc["Biru A"] || 0}</td><td>${sc["Biru B"] || 0}</td><td>${sc["Merah A"] || 0}</td><td>${sc["Merah B"] || 0}</td><td><strong>${rec.winner}</strong></td><td><span class="pill pill-ok">Selesai</span></td></tr>`);
      } else if (sn === currentSet && !seriesWinnerLabel) {
        const sc = state.singleScores || {};
        rowsHtml.push(`<tr><td><strong>Set ${sn}</strong></td><td>${sc["Biru A"] || 0}</td><td>${sc["Biru B"] || 0}</td><td>${sc["Merah A"] || 0}</td><td>${sc["Merah B"] || 0}</td><td>-</td><td><span class="pill pill-gold">Berjalan</span></td></tr>`);
      } else {
        rowsHtml.push(`<tr><td><strong>Set ${sn}</strong></td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td><span class="pill pill-navy">Menunggu</span></td></tr>`);
      }
    }
    setBodyEl.innerHTML = rowsHtml.join("");
  } else {
    const redWins = completedSets.filter((s) => s.winner === "merah").length;
    const blueWins = completedSets.filter((s) => s.winner === "biru").length;
    if (redWins >= setsNeeded) seriesWinnerLabel = `TIM MERAH (${redWins} - ${blueWins})`;
    else if (blueWins >= setsNeeded) seriesWinnerLabel = `TIM BIRU (${blueWins} - ${redWins})`;
    document.getElementById("activeSetSummaryInput").value = `Set ${currentSet} dari ${maxSets} (${matchFormat.toUpperCase()}) • Rekor Set Merah ${redWins} - ${blueWins} Biru`;

    setHeadEl.innerHTML = `<tr><th>Set</th><th>Total Poin Merah</th><th>Total Poin Biru</th><th>Pemenang Set</th><th>Status</th></tr>`;
    const rowsHtml = [];
    for (let sn = 1; sn <= maxSets; sn++) {
      const rec = completedSets.find((s) => s.setNumber === sn);
      if (rec) {
        const sc = rec.scores || {};
        rowsHtml.push(`<tr><td><strong>Set ${sn}</strong></td><td>${sc.merah || 0}</td><td>${sc.biru || 0}</td><td><strong>${(rec.winner || "").toUpperCase()}</strong></td><td><span class="pill pill-ok">Selesai</span></td></tr>`);
      } else if (sn === currentSet && !seriesWinnerLabel) {
        rowsHtml.push(`<tr><td><strong>Set ${sn}</strong></td><td>${state.setScores.merah}</td><td>${state.setScores.biru}</td><td>-</td><td><span class="pill pill-gold">Berjalan</span></td></tr>`);
      } else {
        rowsHtml.push(`<tr><td><strong>Set ${sn}</strong></td><td>-</td><td>-</td><td>-</td><td><span class="pill pill-navy">Menunggu</span></td></tr>`);
      }
    }
    setBodyEl.innerHTML = rowsHtml.join("");
  }

  if (seriesWinnerLabel) {
    bannerEl.className = "set-banner done";
    bannerTitleEl.textContent = `Pertandingan Selesai (${matchFormat.toUpperCase()})`;
    bannerDescEl.textContent = `Pemenang pertandingan: ${seriesWinnerLabel}. Total set dimainkan: ${completedSets.length}.`;
    winnerBadgeEl.className = "pill pill-ok";
    winnerBadgeEl.textContent = `JUARA: ${seriesWinnerLabel}`;
    nextSetBtn.style.display = "none";
  } else if (currentSetFinished) {
    bannerEl.className = "set-banner done";
    bannerTitleEl.textContent = `Set ${currentSet} Selesai — Pemenang: ${String(currentSetObj.winner).toUpperCase()}`;
    bannerDescEl.textContent = `Klik "Lanjut ke Set Berikutnya" untuk memulai Set ${currentSet + 1} (Target ${setsNeeded} kemenangan set).`;
    winnerBadgeEl.className = "pill pill-gold";
    winnerBadgeEl.textContent = `Menunggu Set ${currentSet + 1}`;
    nextSetBtn.style.display = currentSet < maxSets ? "inline-flex" : "none";
    nextSetBtn.textContent = `Lanjut ke Set ${currentSet + 1} →`;
  } else {
    bannerEl.className = "set-banner";
    bannerTitleEl.textContent = `Set ${currentSet} Sedang Berjalan`;
    bannerDescEl.textContent = `Format ${matchFormat === "bo5" ? "Best of 5 (target 3 set)" : "Best of 3 (target 2 set)"} • Target per set: 101 poin.`;
    winnerBadgeEl.className = "pill pill-navy";
    winnerBadgeEl.textContent = "Menunggu Pemenang Seri";
    nextSetBtn.style.display = "none";
  }

  const headEl = document.getElementById("roundHistoryHead");
  const bodyEl = document.getElementById("roundHistoryBody");
  const modeRounds = state.rounds.filter((r) => r.mode === state.calcMode && (r.setNumber || 1) === currentSet);

  if (isSingle) {
    headEl.innerHTML = `<tr><th>Ronde</th><th>Skenario</th><th>Biru A</th><th>Biru B</th><th>Merah A</th><th>Merah B</th><th>Keterangan</th></tr>`;
    if (modeRounds.length === 0) {
      bodyEl.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--muted);">Belum ada ronde Single yang dicatat.</td></tr>`;
    } else {
      let cum = { "Biru A": 0, "Biru B": 0, "Merah A": 0, "Merah B": 0 };
      const rows = modeRounds.map((r, i) => {
        const d = r.deltas || {};
        ["Biru A", "Biru B", "Merah A", "Merah B"].forEach((p) => { cum[p] += Number(d[p] || 0); });
        return { ronde: i + 1, r, d, cum: { ...cum } };
      }).reverse();
      bodyEl.innerHTML = rows.map(({ ronde, r, d, cum }) => `
        <tr>
          <td><strong>Ronde ${ronde}</strong></td>
          <td>${r.scenario}</td>
          <td>+${d["Biru A"] || 0} <small><strong>(${cum["Biru A"]})</strong></small></td>
          <td>+${d["Biru B"] || 0} <small><strong>(${cum["Biru B"]})</strong></small></td>
          <td>+${d["Merah A"] || 0} <small><strong>(${cum["Merah A"]})</strong></small></td>
          <td>+${d["Merah B"] || 0} <small><strong>(${cum["Merah B"]})</strong></small></td>
          <td>${r.player || "-"}</td>
        </tr>
      `).join("");
    }
  } else {
    headEl.innerHTML = `<tr><th>Ronde</th><th>Skenario</th><th>Tim Merah</th><th>Tim Biru</th><th>Pemenang</th></tr>`;
    if (modeRounds.length === 0) {
      bodyEl.innerHTML = `<tr><td colspan="5" style="text-align:center; color:var(--muted);">Belum ada ronde Double yang dicatat.</td></tr>`;
    } else {
      let cumM = 0, cumB = 0;
      const rows = modeRounds.map((r, i) => {
        const d = r.deltas || { merah: r.winner === "merah" ? r.pts : 0, biru: r.winner === "biru" ? r.pts : 0 };
        cumM += Number(d.merah || 0);
        cumB += Number(d.biru || 0);
        return { ronde: i + 1, r, d, cumM, cumB };
      }).reverse();
      bodyEl.innerHTML = rows.map(({ ronde, r, d, cumM, cumB }) => `
        <tr>
          <td><strong>Ronde ${ronde}</strong></td>
          <td>${r.scenario}</td>
          <td>+${d.merah || 0} <small><strong>(${cumM})</strong></small></td>
          <td>+${d.biru || 0} <small><strong>(${cumB})</strong></small></td>
          <td>${(r.winner || "-").toUpperCase()}</td>
        </tr>
      `).join("");
    }
  }

  const logEl = document.getElementById("roundLog");
  logEl.innerHTML = "";
  state.rounds.slice().reverse().forEach((r, idx) => {
    const li = document.createElement("li");
    if (r.mode === "single" && r.player) {
      li.textContent = `Ronde ${state.rounds.length - idx} [SINGLE]: ${r.player} +${r.pts} (${r.scenario}) — ${r.detail}`;
    } else {
      li.textContent = `Ronde ${state.rounds.length - idx} [${r.mode.toUpperCase()}]: ${r.winner.toUpperCase()} +${r.pts} (${r.scenario}) — ${r.detail}`;
    }
    logEl.appendChild(li);
  });
}

let currentQuizIndex = 0;
const quizAnswers = {};
let certificatePreviewOpen = false;

function renderQuiz() {
  const wrap = document.getElementById("quizContainer");
  if (!wrap) return;
  const total = QUIZ.length;
  const qi = Math.min(Math.max(currentQuizIndex, 0), total - 1);
  const item = QUIZ[qi];
  const picked = quizAnswers[qi];
  const answeredCount = Object.keys(quizAnswers).length;

  const counterEl = document.getElementById("quizCounterBadge");
  if (counterEl) counterEl.textContent = `Soal ${qi + 1} / ${total} (${answeredCount} terjawab)`;
  const barEl = document.getElementById("quizProgressFill");
  if (barEl) barEl.style.width = `${Math.round(((qi + 1) / total) * 100)}%`;

  wrap.innerHTML = `
    <div class="quiz-stage">
      <div>
        <div class="quiz-q" style="margin-bottom:0;">
          <p>${item.q}</p>
          <div class="quiz-options-grid">
            ${item.opts.map((opt, oi) => `
              <label class="quiz-opt-card ${picked === oi ? "selected" : ""}">
                <input type="radio" name="q_current" value="${oi}" ${picked === oi ? "checked" : ""} />
                <span>${String.fromCharCode(65 + oi)}. ${opt}</span>
              </label>
            `).join("")}
          </div>
        </div>
      </div>
      <div class="quiz-nav-row">
        <button class="btn btn-outline" id="btnPrevQuiz" type="button" ${qi === 0 ? "disabled" : ""}>← Sebelumnya</button>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          ${qi < total - 1
            ? `<button class="btn btn-primary" id="btnNextQuiz" type="button">Berikutnya →</button>`
            : `<button class="btn btn-red" id="btnSubmitQuiz" type="button">Kirim Jawaban Kuis</button>`
          }
        </div>
      </div>
    </div>
  `;

  wrap.querySelectorAll('input[name="q_current"]').forEach((rad) => {
    rad.addEventListener("change", () => {
      quizAnswers[qi] = Number(rad.value);
      renderQuiz();
    });
  });

  document.getElementById("btnPrevQuiz")?.addEventListener("click", () => {
    currentQuizIndex = Math.max(0, currentQuizIndex - 1);
    renderQuiz();
  });
  document.getElementById("btnNextQuiz")?.addEventListener("click", () => {
    currentQuizIndex = Math.min(total - 1, currentQuizIndex + 1);
    renderQuiz();
  });
  document.getElementById("btnSubmitQuiz")?.addEventListener("click", submitQuizAnswers);
}

function submitQuizAnswers() {
  let correct = 0;
  const reviewItems = QUIZ.map((item, qi) => {
    const picked = quizAnswers[qi] !== undefined ? Number(quizAnswers[qi]) : null;
    const isCorrect = picked === item.ans;
    if (isCorrect) correct++;
    return {
      q: item.q,
      pickedText: picked !== null ? item.opts[picked] : "Belum dijawab",
      correctText: item.opts[item.ans],
      isCorrect
    };
  });

  const score = Math.round((correct / QUIZ.length) * 100);
  state.quizScore = score;
  saveState();

  const fbEl = document.getElementById("quizFeedback");
  if (fbEl) {
    fbEl.textContent =
      score >= 80
        ? `Selamat! Nilai Anda ${score}% (${correct}/${QUIZ.length}) — Sertifikat aktif.`
        : `Nilai Anda ${score}% (${correct}/${QUIZ.length}) — Minimal 80% untuk lulus.`;
  }

  let previewEl = document.getElementById("quizReviewPreview");
  if (!previewEl && fbEl) {
    previewEl = document.createElement("div");
    previewEl.id = "quizReviewPreview";
    previewEl.style.marginTop = "14px";
    previewEl.style.borderTop = "1px solid var(--border)";
    previewEl.style.paddingTop = "12px";
    fbEl.insertAdjacentElement("afterend", previewEl);
  }

  if (previewEl) {
    previewEl.innerHTML =
      `<h4 style="margin:0 0 8px; font-size:14px; color:var(--navy);">Pratinjau Hasil &amp; Pembahasan Soal</h4>` +
      reviewItems
        .map(
          (r) => `
      <div style="border:1px solid ${r.isCorrect ? "#86EFAC" : "#FECACA"}; background:${r.isCorrect ? "#F0FDF4" : "#FEF2F2"}; border-radius:10px; padding:10px 12px; margin-bottom:8px; font-size:13px;">
        <div style="font-weight:700; color:var(--navy); margin-bottom:4px;">${r.q}</div>
        <div>Jawaban Anda: <strong>${r.pickedText}</strong> ${r.isCorrect ? '<span class="pill pill-ok">Benar ✓</span>' : '<span class="pill pill-red">Kurang Tepat ✕</span>'}</div>
        ${!r.isCorrect ? `<div style="margin-top:3px; color:var(--ok);">Kunci Jawaban: <strong>${r.correctText}</strong></div>` : ""}
      </div>
    `
        )
        .join("");
  }

  renderHero();
  renderCertificate();
  renderExports();
}

function renderCertificate() {
  const nameInput = document.getElementById("playerNameInput");
  const regionInput = document.getElementById("playerRegionInput");
  if (nameInput && document.activeElement !== nameInput) {
    nameInput.value = state.playerName || "";
  }
  if (regionInput && document.activeElement !== regionInput) {
    regionInput.value = state.playerRegion || "";
  }

  const certNameEl = document.getElementById("certName");
  if (certNameEl) {
    certNameEl.textContent = (state.playerName || "").trim() || "-Nama-";
  }

  const regionText = (state.playerRegion || "").trim() || "Belum Diisi";
  const certRegionEl = document.getElementById("certRegion");
  if (certRegionEl) {
    certRegionEl.textContent = `Asal Daerah: ${regionText}`;
  }

  const attempted = state.quizScore !== null;
  const passed = attempted && state.quizScore >= 80;

  const statusEl = document.getElementById("certStatus");
  const badgeEl = document.getElementById("certBadge");
  const btnView = document.getElementById("btnViewCertificate");
  const btnDownload = document.getElementById("btnDownloadCertificate");
  const inlinePreview = document.getElementById("certificateInlinePreview");

  if (statusEl) {
    if (passed) {
      statusEl.style.color = "var(--ok)";
      statusEl.textContent = `LULUS — Nilai Kuis: ${state.quizScore}% (Sertifikat siap dilihat & diunduh)`;
    } else if (attempted) {
      statusEl.style.color = "var(--red)";
      statusEl.textContent = `Sudah mengerjakan kuis (${state.quizScore}%) — Minimal 80% untuk membuka sertifikat`;
    } else {
      statusEl.style.color = "var(--red)";
      statusEl.textContent = "Status: Menunggu Kelulusan Kuis (≥80%)";
    }
  }

  if (badgeEl) {
    if (passed) {
      badgeEl.className = "pill pill-ok";
      badgeEl.textContent = `Lulus (${state.quizScore}%)`;
    } else if (attempted) {
      badgeEl.className = "pill pill-red";
      badgeEl.textContent = `Belum Lulus (${state.quizScore}%)`;
    } else {
      badgeEl.className = "pill pill-gold";
      badgeEl.textContent = "Menunggu Kuis";
    }
  }

  if (btnView) btnView.disabled = !passed;
  if (btnDownload) btnDownload.disabled = !passed;
  if (inlinePreview) inlinePreview.style.display = passed && certificatePreviewOpen ? "block" : "none";
}

function openCertificateModal() {
  if (state.quizScore === null || state.quizScore < 80) return;
  certificatePreviewOpen = true;
  renderCertificate();
  const backdrop = document.getElementById("certModalBackdrop");
  const modalBody = document.getElementById("certModalBody");
  const source = document.getElementById("certFrameSource");
  if (backdrop && modalBody && source) {
    modalBody.innerHTML = "";
    modalBody.appendChild(source.cloneNode(true));
    backdrop.hidden = false;
  }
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

const btnDownloadCert = document.getElementById("btnDownloadCertificate");
const btnModalDownloadCert = document.getElementById("btnModalDownloadCert");
if (btnDownloadCert) {
  btnDownloadCert.replaceWith(btnDownloadCert.cloneNode(true));
  document.getElementById("btnDownloadCertificate").addEventListener("click", printCertificateOnly);
}
if (btnModalDownloadCert) {
  btnModalDownloadCert.replaceWith(btnModalDownloadCert.cloneNode(true));
  document.getElementById("btnModalDownloadCert").addEventListener("click", printCertificateOnly);
}
function closeCertificateModal() {
  const backdrop = document.getElementById("certModalBackdrop");
  if (backdrop) backdrop.hidden = true;
}

document.getElementById("btnViewCertificate")?.addEventListener("click", openCertificateModal);
document.getElementById("btnDownloadCertificate")?.addEventListener("click", () => {
  if (state.quizScore === null || state.quizScore < 80) return;
  openCertificateModal();
  setTimeout(() => window.print(), 120);
});
document.getElementById("btnModalDownloadCert")?.addEventListener("click", () => window.print());
document.getElementById("btnCloseCertModal")?.addEventListener("click", closeCertificateModal);
document.getElementById("certModalBackdrop")?.addEventListener("click", (e) => {
  if (e.target.id === "certModalBackdrop") closeCertificateModal();
});

function renderExports() {
  const payload = {
    edition: (window.ORADO_CONFIG && window.ORADO_CONFIG.EDITION) || "ORADO 2026 Revisi",
    audience: (window.ORADO_CONFIG && window.ORADO_CONFIG.AUDIENCE) || "Semua Pemain Domino",
    calculator_policy: (window.ORADO_CONFIG && window.ORADO_CONFIG.CALCULATOR_POLICY) || {
      double: "Resmi ORADO 2026 (Tim Merah vs Tim Biru)",
      single: "Latihan / Simulasi Internal (Biru A, Biru B, Merah A, Merah B)"
    },
    state
  };
  document.getElementById("jsonOutput").textContent = JSON.stringify(payload, null, 2);
  document.getElementById("sqlOutput").textContent = (window.ORADO_CONFIG && window.ORADO_CONFIG.SQL_SCHEMA_PREVIEW) || "";
}

function renderHero() {
  document.getElementById("heroProgressPill").textContent = `Progres: ${state.completedModules.length}/${MODULES.length} Modul`;
  const quizPill = document.getElementById("heroQuizPill");
  if (state.quizScore === null) quizPill.textContent = "Kuis: Belum Lulus";
  else quizPill.textContent = state.quizScore >= 80 ? `Kuis: Lulus (${state.quizScore}%)` : `Kuis: ${state.quizScore}% (Remedial)`;
}

function renderAll() {
  renderHero();
  renderOnboarding();
  renderModules();
  renderCalculator();
  renderCertificate();
  renderExports();
}

document.getElementById("btnModeDouble").addEventListener("click", () => {
  state.calcMode = "double";
  saveState();
  renderCalculator();
  renderExports();
});
document.getElementById("btnModeSingle").addEventListener("click", () => {
  state.calcMode = "single";
  saveState();
  renderCalculator();
  renderExports();
});

const remIds = ["dblRedRem", "dblBlueRem", "sBlueA", "sBlueB", "sRedA", "sRedB"];
remIds.forEach((id) => {
  const el = document.getElementById(id);
  if (state.remInputs && state.remInputs[id] !== undefined) el.value = state.remInputs[id];
  el.addEventListener("input", () => {
    state.remInputs = { ...(state.remInputs || {}), [id]: Number(el.value || 0) };
    saveState();
    renderCalculator();
  });
});

const singleCloserEl = document.getElementById("singleCloser");
const closerPlayerEl = document.getElementById("closerPlayerInput");
if (singleCloserEl && closerPlayerEl) {
  closerPlayerEl.value = singleCloserEl.value;
  singleCloserEl.addEventListener("change", () => { closerPlayerEl.value = singleCloserEl.value; renderCalculator(); });
  closerPlayerEl.addEventListener("change", () => { singleCloserEl.value = closerPlayerEl.value; renderCalculator(); });
}
["singleCloser", "closerPlayerInput", "scenarioType", "winnerSide", "apolloCheck"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener("input", renderCalculator);
    el.addEventListener("change", renderCalculator);
  }
});

document.getElementById("matchFormatSelect").addEventListener("change", (e) => {
  state.matchFormat = e.target.value;
  saveState();
  renderCalculator();
  renderExports();
});

document.getElementById("btnNextSet").addEventListener("click", () => {
  const maxSets = state.matchFormat === "bo5" ? 5 : 3;
  const cur = Number(state.currentSet || 1);
  if (cur < maxSets) {
    state.currentSet = cur + 1;
    state.setScores = { merah: 0, biru: 0 };
    state.singleScores = { "Biru A": 0, "Biru B": 0, "Merah A": 0, "Merah B": 0 };
    resetRemainingInputsToZero();
    saveState();
    renderCalculator();
    renderExports();
  }
});

document.getElementById("btnAddRound").addEventListener("click", () => {
  const currentSet = Number(state.currentSet || 1);
  const matchFormat = state.matchFormat || "bo3";
  const setsNeeded = matchFormat === "bo5" ? 3 : 2;
  const completedSets = (state.completedSets || []).filter((s) => s.mode === state.calcMode);

  const hasSeriesWinner = state.calcMode === "single"
    ? ["Biru A", "Biru B", "Merah A", "Merah B"].some((p) => completedSets.filter((s) => s.winner === p).length >= setsNeeded)
    : (completedSets.filter((s) => s.winner === "merah").length >= setsNeeded || completedSets.filter((s) => s.winner === "biru").length >= setsNeeded);
  const currentSetDone = completedSets.some((s) => s.setNumber === currentSet);
  if (hasSeriesWinner || currentSetDone) {
    alert(hasSeriesWinner ? "Pertandingan seri sudah selesai. Klik Reset Pertandingan untuk memulai seri baru." : `Set ${currentSet} sudah selesai. Klik "Lanjut ke Set ${currentSet + 1}" terlebih dahulu.`);
    return;
  }

  const res = computeRound();
  if (state.calcMode === "single") {
    state.singleScores = { ...res.singleNext };
    state.rounds.push({ mode: "single", setNumber: currentSet, player: res.singleWinnerPlayer, deltas: { ...res.singleDeltaMap }, winner: res.winner, pts: res.singlePts, scenario: res.scenario, detail: res.detail });
    const players = ["Biru A", "Biru B", "Merah A", "Merah B"];
    const top = players.reduce((best, p) => (state.singleScores[p] || 0) > (state.singleScores[best] || 0) ? p : best, players[0]);
    if ((state.singleScores[top] || 0) >= 101) {
      state.completedSets = state.completedSets || [];
      state.completedSets.push({ mode: "single", setNumber: currentSet, winner: top, scores: { ...state.singleScores } });
    }
  } else {
    const dblDelta = { merah: res.winner === "merah" ? res.pts : 0, biru: res.winner === "biru" ? res.pts : 0 };
    state.setScores.merah = res.nextMerah;
    state.setScores.biru = res.nextBiru;
    state.rounds.push({ mode: "double", setNumber: currentSet, winner: res.winner, pts: res.pts, deltas: dblDelta, scenario: res.scenario, detail: res.detail });
    if (state.setScores.merah >= 101 || state.setScores.biru >= 101) {
      const setWinner = state.setScores.merah === state.setScores.biru ? res.winner : (state.setScores.merah > state.setScores.biru ? "merah" : "biru");
      state.completedSets = state.completedSets || [];
      state.completedSets.push({ mode: "double", setNumber: currentSet, winner: setWinner, scores: { ...state.setScores } });
    }
  }
  resetRemainingInputsToZero();
  saveState();
  renderCalculator();
  renderExports();
});

document.getElementById("btnUndoRound").addEventListener("click", () => {
  const last = state.rounds.pop();
  if (!last) return;
  if (last.mode === "single") {
    state.singleScores = { ...{ "Biru A": 0, "Biru B": 0, "Merah A": 0, "Merah B": 0 }, ...(state.singleScores || {}) };
    if (last.deltas) {
      Object.keys(last.deltas).forEach((p) => { state.singleScores[p] = Math.max(0, (state.singleScores[p] || 0) - (last.deltas[p] || 0)); });
    } else if (last.player) {
      state.singleScores[last.player] = Math.max(0, (state.singleScores[last.player] || 0) - last.pts);
    }
  } else {
    state.setScores[last.winner] = Math.max(0, state.setScores[last.winner] - last.pts);
  }
  saveState();
  renderCalculator();
  renderExports();
});

document.getElementById("btnResetSet").addEventListener("click", () => {
  state.setScores = { merah: 0, biru: 0 };
  state.singleScores = { "Biru A": 0, "Biru B": 0, "Merah A": 0, "Merah B": 0 };
  state.currentSet = 1;
  state.completedSets = [];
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
  state.activeDeckSlide = {};
  state.openModules = [];
  saveState();
  renderAll();
});

document.getElementById("btnGoCalc").addEventListener("click", () => {
  document.querySelector('.nav button[data-tab="kalkulator"]').click();
});



function syncIdentityInputs(nameVal, regionVal) {
  if (nameVal !== undefined) state.playerName = nameVal;
  if (regionVal !== undefined) state.playerRegion = regionVal;
  saveState();
  renderOnboarding();
  renderModules();
  renderCertificate();
  renderExports();
}

document.getElementById("onboardingNameInput").addEventListener("input", (e) => syncIdentityInputs(e.target.value, undefined));
document.getElementById("onboardingRegionInput").addEventListener("input", (e) => syncIdentityInputs(undefined, e.target.value));
document.getElementById("btnSaveOnboarding").addEventListener("click", () => {
  const nameVal = (document.getElementById("onboardingNameInput").value || "").trim();
  const regionVal = (document.getElementById("onboardingRegionInput").value || "").trim();
  if (!nameVal || !regionVal) {
    alert("Mohon isi Nama Lengkap dan Asal Daerah terlebih dahulu.");
    return;
  }
  state.playerName = nameVal;
  state.playerRegion = regionVal;
  const started = new Set(state.startedModules || []);
  started.add("m1");
  state.startedModules = Array.from(started);
  const openSet = new Set(state.openModules || []);
  openSet.add("m1");
  state.openModules = Array.from(openSet);
  saveState();
  renderAll();
});

const playerNameEl = document.getElementById("playerNameInput");
const playerRegionEl = document.getElementById("playerRegionInput");
if (playerNameEl) {
  playerNameEl.addEventListener("input", (e) => syncIdentityInputs(e.target.value, undefined));
}
if (playerRegionEl) {
  playerRegionEl.addEventListener("input", (e) => syncIdentityInputs(undefined, e.target.value));
}
document.getElementById("btnCopyJson").addEventListener("click", async () => {
  await navigator.clipboard.writeText(document.getElementById("jsonOutput").textContent);
  alert("JSON berhasil disalin.");
});

document.getElementById("btnDownloadJson").addEventListener("click", () => {
  const blob = new Blob([document.getElementById("jsonOutput").textContent], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "orado-2026-lms-export.json";
  a.click();
  URL.revokeObjectURL(url);
});

renderQuiz();
renderAll();