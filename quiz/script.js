// Data pertanyaan kuis (mudah diubah atau ditambah di sini)
const QUIZ_QUESTIONS = [
  {
    question: "Saat lagi memahami materi baru yang lumayan susah, cara paling cepat bikin kamu ngeh adalah...",
    options: [
      { text: "Melihat diagram, mind map, atau rangkuman yang rapi dan berwarna", style: "visual" },
      { text: "Mendengar penjelasan guru/dosen atau diskusi bareng teman", style: "auditory" },
      { text: "Langsung mencoba latihan soal, praktik, atau bikin contoh sendiri", style: "kinesthetic" }
    ]
  },
  {
    question: "Waktu nyatet materi di kelas atau kuliah, catatanmu biasanya kayak gimana?",
    options: [
      { text: "Simpel aja, yang penting fokus dengerin penjelasan pembicara", style: "auditory" },
      { text: "Pakai stabilo beda warna, panah penghubung, atau sketsa kecil", style: "visual" },
      { text: "Banyak coretan poin singkat karena lebih suka langsung praktik", style: "kinesthetic" }
    ]
  },
  {
    question: "Kalau lagi belajar buat ujian (UTS, UAS, atau UTBK), metode andalanmu adalah...",
    options: [
      { text: "Mengerjakan banyak latihan soal sambil gerak-gerak atau ganti posisi duduk", style: "kinesthetic" },
      { text: "Membaca ulang ringkasan, flashcard bergambar, atau grafik materi", style: "visual" },
      { text: "Membaca materi dengan suara pelan atau menjelaskan ulang ke diri sendiri", style: "auditory" }
    ]
  },
  {
    question: "Saat harus menghafal banyak istilah atau rumus baru, kamu lebih gampang ingat kalau...",
    options: [
      { text: "Mengulang ucapannya atau bikin jadi singkatan yang enak didengar", style: "auditory" },
      { text: "Menulis ulang berkali-kali atau mengaitkannya dengan pengalaman nyata", style: "kinesthetic" },
      { text: "Membayangkan posisi tulisan, warna, atau gambar di halaman catatan", style: "visual" }
    ]
  },
  {
    question: "Di antara jenis tugas kelompok berikut, mana yang paling kamu nikmati?",
    options: [
      { text: "Bikin desain slide presentasi, infografis, atau poster biar tampilannya keren", style: "visual" },
      { text: "Jadi presenter, moderator diskusi, atau yang menjelaskan ide secara lisan", style: "auditory" },
      { text: "Bikin prototipe, eksperimen, demo langsung, atau simulasi alat", style: "kinesthetic" }
    ]
  },
  {
    question: "Kalau lagi dapat petunjuk arah ke tempat baru, kamu lebih suka...",
    options: [
      { text: "Langsung berangkat aja sambil ngingat patokan gedung atau belokan", style: "kinesthetic" },
      { text: "Lihat peta dan rute visual di layar aplikasi", style: "visual" },
      { text: "Dengerin arahan suara atau tanya langsung ke orang sekitar", style: "auditory" }
    ]
  },
  {
    question: "Pas lagi belajar mandiri, hal yang paling gampang bikin fokusmu buyar adalah...",
    options: [
      { text: "Suara berisik, obrolan orang lain, atau notifikasi yang bunyi terus", style: "auditory" },
      { text: "Meja berantakan atau tampilan buku yang penuh teks tanpa jeda visual", style: "visual" },
      { text: "Harus duduk diam terlalu lama tanpa aktivitas fisik atau jeda gerak", style: "kinesthetic" }
    ]
  },
  {
    question: "Kalau ada teman minta diajarin materi yang kamu kuasai, kamu bakal...",
    options: [
      { text: "Mengajak dia langsung coba ngerjain soal atau mempraktikkan bareng", style: "kinesthetic" },
      { text: "Menceritakan dan menjelaskan langkah-langkahnya dengan bahasa santai", style: "auditory" },
      { text: "Menggambarkan alur atau skemanya di kertas biar dia kebayang", style: "visual" }
    ]
  }
];

// Data deskripsi dan tips untuk setiap gaya belajar
const LEARNING_STYLES = {
  visual: {
    label: "Visual",
    tagline: "Si Paling Kebayang Lewat Gambar & Warna",
    description:
      "Kamu paling gampang menyerap informasi lewat apa yang kamu lihat—mulai dari gambar, diagram, warna, sampai tata letak catatan yang rapi. Otakmu cepat menangkap pola visual dan membayangkan konsep secara utuh.",
    tips: [
      "Pakai mind map, diagram alur, atau sketsa sederhana saat merangkum bab yang panjang.",
      "Gunakan stabilo atau pulpen warna-warni untuk membedakan definisi, rumus, dan contoh soal.",
      "Tonton video pembelajaran yang punya animasi atau ilustrasi biar konsep abstrak makin kebayang."
    ]
  },
  auditory: {
    label: "Auditori",
    tagline: "Si Paling Nangkep Lewat Suara & Diskusi",
    description:
      "Kamu belajar paling efektif dengan cara mendengar dan berbicara. Penjelasan lisan, diskusi bareng teman, atau membaca materi dengan suara pelan bikin informasi lebih cepat nempel di ingatanmu.",
    tips: [
      "Coba teknik Feynman: jelaskan ulang materi yang baru dipelajari dengan bahasamu sendiri seolah lagi ngajarin teman.",
      "Rekam ringkasan materi atau dengarkan podcast edukasi saat lagi santai atau di perjalanan.",
      "Ajak teman belajar bareng buat sesi tanya-jawab lisan atau diskusi kelompok kecil."
    ]
  },
  kinesthetic: {
    label: "Kinestetik",
    tagline: "Si Paling Paham Lewat Praktik & Gerak",
    description:
      "Kamu paling cepat paham kalau langsung terlibat aktif, mencoba sendiri, dan merasakan prosesnya secara nyata. Belajar sambil praktik atau bergerak bikin fokusmu jauh lebih terjaga daripada cuma membaca pasif.",
    tips: [
      "Langsung kerjakan latihan soal, simulasi, atau proyek kecil setelah membaca teori singkat.",
      "Pakai teknik Pomodoro (25 menit fokus, 5 menit stretching atau jalan sebentar) biar nggak gampang bosan.",
      "Tulis ulang poin penting dengan tangan atau gunakan flashcard fisik yang bisa kamu susun ulang."
    ]
  }
};

const STYLE_ORDER = ["visual", "auditory", "kinesthetic"];

// State aplikasi (disimpan di memori saja, tanpa localStorage/backend)
const state = {
  currentQuestionIndex: 0,
  answers: new Array(QUIZ_QUESTIONS.length).fill(null),
  userName: "",
  userEmail: ""
};

// Referensi elemen DOM
const screens = {
  intro: document.getElementById("screen-intro"),
  quiz: document.getElementById("screen-quiz"),
  form: document.getElementById("screen-form"),
  result: document.getElementById("screen-result")
};

const btnStart = document.getElementById("btn-start");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");
const btnBackToQuiz = document.getElementById("btn-back-to-quiz");
const btnRestart = document.getElementById("btn-restart");

const questionCounterEl = document.getElementById("question-counter");
const progressPercentEl = document.getElementById("progress-percent");
const progressBarTrackEl = document.getElementById("progress-bar-track");
const progressBarFillEl = document.getElementById("progress-bar-fill");
const questionTextEl = document.getElementById("question-text");
const optionsListEl = document.getElementById("options-list");

const leadFormEl = document.getElementById("lead-form");
const inputNameEl = document.getElementById("input-name");
const inputEmailEl = document.getElementById("input-email");
const errorNameEl = document.getElementById("error-name");
const errorEmailEl = document.getElementById("error-email");

const resultGreetingEl = document.getElementById("result-greeting");
const resultSummaryLabelEl = document.getElementById("result-summary-label");
const dominantStylesContainerEl = document.getElementById("dominant-styles-container");
const breakdownListEl = document.getElementById("breakdown-list");

function showScreen(targetKey) {
  Object.entries(screens).forEach(([key, section]) => {
    const isTarget = key === targetKey;
    section.hidden = !isTarget;
    section.classList.toggle("is-active", isTarget);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestion() {
  const total = QUIZ_QUESTIONS.length;
  const index = state.currentQuestionIndex;
  const currentQuestion = QUIZ_QUESTIONS[index];
  const currentStep = index + 1;
  const progressPct = Math.round((currentStep / total) * 100);

  questionCounterEl.textContent = `Soal ${currentStep} dari ${total}`;
  progressPercentEl.textContent = `${progressPct}%`;
  progressBarTrackEl.setAttribute("aria-valuenow", String(currentStep));
  progressBarTrackEl.setAttribute("aria-valuemax", String(total));
  progressBarFillEl.style.width = `${progressPct}%`;

  questionTextEl.textContent = currentQuestion.question;
  optionsListEl.innerHTML = "";

  const selectedStyle = state.answers[index];

  currentQuestion.options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-btn";
    button.setAttribute("role", "radio");
    const isSelected = selectedStyle === option.style;
    button.setAttribute("aria-checked", String(isSelected));

    if (isSelected) {
      button.classList.add("is-selected");
    }

    const indicator = document.createElement("span");
    indicator.className = "option-indicator";
    indicator.setAttribute("aria-hidden", "true");

    const label = document.createElement("span");
    label.textContent = option.text;

    button.append(indicator, label);

    button.addEventListener("click", () => {
      state.answers[index] = option.style;
      renderQuestion();
    });

    optionsListEl.appendChild(button);
  });

  btnPrev.disabled = index === 0;
  btnNext.disabled = state.answers[index] === null;
  btnNext.textContent = index === total - 1 ? "Lanjut ke Data Diri" : "Lanjut";
}

function calculateResults() {
  const counts = {
    visual: 0,
    auditory: 0,
    kinesthetic: 0
  };

  state.answers.forEach((style) => {
    if (style && Object.prototype.hasOwnProperty.call(counts, style)) {
      counts[style] += 1;
    }
  });

  const total = QUIZ_QUESTIONS.length;
  const percentages = calculateWholePercentages(counts, total);
  const maxScore = Math.max(...STYLE_ORDER.map((style) => counts[style]));
  const dominantStyles = STYLE_ORDER.filter((style) => counts[style] === maxScore);

  return { counts, percentages, dominantStyles };
}

// Pembulatan persentase dengan metode largest-remainder agar total selalu 100%
function calculateWholePercentages(counts, total) {
  if (total === 0) {
    return { visual: 0, auditory: 0, kinesthetic: 0 };
  }

  const raw = STYLE_ORDER.map((style) => {
    const exact = (counts[style] / total) * 100;
    const floored = Math.floor(exact);
    return {
      style,
      floored,
      remainder: exact - floored
    };
  });

  let remaining = 100 - raw.reduce((sum, item) => sum + item.floored, 0);
  const sortedByRemainder = [...raw].sort((a, b) => b.remainder - a.remainder);

  for (let i = 0; i < remaining; i += 1) {
    sortedByRemainder[i].floored += 1;
  }

  const result = {};
  raw.forEach((item) => {
    result[item.style] = item.floored;
  });

  return result;
}

function clearFormErrors() {
  errorNameEl.textContent = "";
  errorEmailEl.textContent = "";
  inputNameEl.classList.remove("has-error");
  inputEmailEl.classList.remove("has-error");
  inputNameEl.removeAttribute("aria-invalid");
  inputEmailEl.removeAttribute("aria-invalid");
}

function validateLeadForm() {
  clearFormErrors();

  const trimmedName = inputNameEl.value.trim();
  const trimmedEmail = inputEmailEl.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  let isValid = true;

  if (!trimmedName) {
    errorNameEl.textContent = "Nama nggak boleh kosong ya, isi dulu yuk!";
    inputNameEl.classList.add("has-error");
    inputNameEl.setAttribute("aria-invalid", "true");
    isValid = false;
  }

  if (!trimmedEmail) {
    errorEmailEl.textContent = "Email wajib diisi dulu ya!";
    inputEmailEl.classList.add("has-error");
    inputEmailEl.setAttribute("aria-invalid", "true");
    isValid = false;
  } else if (!emailPattern.test(trimmedEmail)) {
    errorEmailEl.textContent = "Format email belum pas nih. Contoh yang benar: nama@email.com";
    inputEmailEl.classList.add("has-error");
    inputEmailEl.setAttribute("aria-invalid", "true");
    isValid = false;
  }

  if (!isValid) {
    if (errorNameEl.textContent) {
      inputNameEl.focus();
    } else {
      inputEmailEl.focus();
    }
    return false;
  }

  state.userName = trimmedName;
  state.userEmail = trimmedEmail;
  return true;
}

function renderResults() {
  const { percentages, dominantStyles } = calculateResults();

  resultGreetingEl.textContent = `Hai, ${state.userName}! Ini hasil gaya belajarmu`;

  if (dominantStyles.length === 1) {
    const primaryLabel = LEARNING_STYLES[dominantStyles[0]].label;
    resultSummaryLabelEl.textContent = `Gaya belajar dominan kamu adalah ${primaryLabel}.`;
  } else {
    const joinedLabels = dominantStyles
      .map((styleKey) => LEARNING_STYLES[styleKey].label)
      .join(" & ");
    resultSummaryLabelEl.textContent = `Skor kamu seri! Kamu punya gaya belajar campuran: ${joinedLabels}.`;
  }

  dominantStylesContainerEl.innerHTML = "";
  dominantStyles.forEach((styleKey) => {
    const styleData = LEARNING_STYLES[styleKey];

    const card = document.createElement("article");
    card.className = `style-card style-card--${styleKey}`;

    const pill = document.createElement("span");
    pill.className = "style-pill";
    pill.textContent = `Gaya Belajar ${styleData.label}`;

    const title = document.createElement("h3");
    title.className = "style-title";
    title.textContent = `${styleData.label} — ${styleData.tagline}`;

    const desc = document.createElement("p");
    desc.className = "style-desc";
    desc.textContent = styleData.description;

    const tipsHeading = document.createElement("h4");
    tipsHeading.className = "tips-heading";
    tipsHeading.textContent = "3 Tips Belajar Praktis buat Kamu:";

    const tipsList = document.createElement("ul");
    tipsList.className = "tips-list";

    styleData.tips.forEach((tipText) => {
      const li = document.createElement("li");
      li.textContent = tipText;
      tipsList.appendChild(li);
    });

    card.append(pill, title, desc, tipsHeading, tipsList);
    dominantStylesContainerEl.appendChild(card);
  });

  breakdownListEl.innerHTML = "";
  STYLE_ORDER.forEach((styleKey) => {
    const styleData = LEARNING_STYLES[styleKey];
    const pct = percentages[styleKey];

    const item = document.createElement("div");
    item.className = "breakdown-item";

    const header = document.createElement("div");
    header.className = "breakdown-item-header";

    const nameSpan = document.createElement("span");
    nameSpan.textContent = styleData.label;

    const pctSpan = document.createElement("span");
    pctSpan.textContent = `${pct}%`;

    header.append(nameSpan, pctSpan);

    const track = document.createElement("div");
    track.className = "breakdown-track";

    const fill = document.createElement("div");
    fill.className = `breakdown-fill breakdown-fill--${styleKey}`;
    fill.style.width = `${pct}%`;

    track.appendChild(fill);
    item.append(header, track);
    breakdownListEl.appendChild(item);
  });

  showScreen("result");

  // TRACKING PLACEHOLDER: result shown
  // Contoh event masa depan: trackEvent("quiz_result_shown", { dominantStyles, percentages });
}

function resetQuiz() {
  state.currentQuestionIndex = 0;
  state.answers = new Array(QUIZ_QUESTIONS.length).fill(null);
  state.userName = "";
  state.userEmail = "";
  leadFormEl.reset();
  clearFormErrors();
  showScreen("intro");
}

// Event listeners
btnStart.addEventListener("click", () => {
  state.currentQuestionIndex = 0;
  renderQuestion();
  showScreen("quiz");

  // TRACKING PLACEHOLDER: quiz start
  // Contoh event masa depan: trackEvent("quiz_started");
});

btnPrev.addEventListener("click", () => {
  if (state.currentQuestionIndex > 0) {
    state.currentQuestionIndex -= 1;
    renderQuestion();
  }
});

btnNext.addEventListener("click", () => {
  if (state.answers[state.currentQuestionIndex] === null) {
    return;
  }

  if (state.currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
    state.currentQuestionIndex += 1;
    renderQuestion();
  } else {
    clearFormErrors();
    showScreen("form");
    inputNameEl.focus();
  }
});

btnBackToQuiz.addEventListener("click", () => {
  clearFormErrors();
  renderQuestion();
  showScreen("quiz");
});

inputNameEl.addEventListener("input", () => {
  if (errorNameEl.textContent) {
    errorNameEl.textContent = "";
    inputNameEl.classList.remove("has-error");
    inputNameEl.removeAttribute("aria-invalid");
  }
});

inputEmailEl.addEventListener("input", () => {
  if (errorEmailEl.textContent) {
    errorEmailEl.textContent = "";
    inputEmailEl.classList.remove("has-error");
    inputEmailEl.removeAttribute("aria-invalid");
  }
});

leadFormEl.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!validateLeadForm()) {
    return;
  }

  // TRACKING PLACEHOLDER: form submit
  // Contoh event masa depan: trackEvent("lead_form_submitted");

  renderResults();
});

btnRestart.addEventListener("click", () => {
  resetQuiz();
});
